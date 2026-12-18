import { NextResponse } from 'next/server';
import { PRODUCTS } from '@/data/products';
import { calculateShipping, isSupportedCountry, normalizeCountry, ShippableItem } from '@/lib/shipping';
import { calculateDiscounts, DiscountableItem, sanitizeBoostAmount } from '@/lib/promos';
import { stripeRequest, StripeApiError, isStripeConfigured } from '@/lib/stripe';
import { encodeCartMetadata } from '@/lib/stripe-fulfilment';
import { isStorePaused, STORE_REOPEN_LABEL, MAX_ORDER_TOTAL_GBP } from '@/lib/store-status';

export const runtime = 'edge';

const toPence = (gbp: number) => Math.round(gbp * 100);
const clip = (v: unknown, n = 200) => String(v ?? '').trim().slice(0, n);

export async function POST(req: Request) {
  try {
    if (isStorePaused()) {
      return NextResponse.json(
        {
          error: `Our UK printing suppliers are currently closed for the Christmas & New Year holiday break. Orders reopen automatically on ${STORE_REOPEN_LABEL}.`,
        },
        { status: 503 }
      );
    }
    if (!isStripeConfigured()) {
      return NextResponse.json(
        { error: 'Card payments are being set up and will be live shortly. Please try again soon.' },
        { status: 503 }
      );
    }

    const body = await req.json();
    const { items, customer, countryCode: rawCountry, promoCode, supporterBoost: rawBoost, referralCode } = body;

    if (!items || !Array.isArray(items) || items.length === 0) {
      return NextResponse.json({ error: 'Cart is empty' }, { status: 400 });
    }
    if (rawCountry && !isSupportedCountry(rawCountry)) {
      return NextResponse.json(
        { error: 'We currently ship to the United Kingdom and United States only.' },
        { status: 400 }
      );
    }
    const countryCode = normalizeCountry(rawCountry);
    const supporterBoost = sanitizeBoostAmount(rawBoost);

    // Customer delivery details (required — these go straight to the print supplier)
    const c = {
      name: clip(customer?.fullName),
      email: clip(customer?.email, 254),
      phone: clip(customer?.phone, 40),
      a1: clip(customer?.address1),
      a2: clip(customer?.address2),
      city: clip(customer?.city),
      county: clip(customer?.county),
      pc: clip(customer?.postcode, 20),
    };
    if (!c.name || !c.a1 || !c.city || !c.pc || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(c.email)) {
      return NextResponse.json({ error: 'Please complete all required delivery details.' }, { status: 400 });
    }
    if (countryCode === 'US' && !c.county) {
      return NextResponse.json({ error: 'Please enter your US state.' }, { status: 400 });
    }

    // SERVER-SIDE PRICE VALIDATION (never trust browser prices)
    const lineItems: any[] = [];
    const cartMeta: { productId: number; variantId: number; quantity: number }[] = [];
    const shippable: ShippableItem[] = [];
    const discountable: DiscountableItem[] = [];

    for (const item of items) {
      const quantity = Math.floor(Number(item.quantity));
      if (!quantity || quantity < 1 || quantity > 50) {
        return NextResponse.json({ error: 'Invalid item quantity' }, { status: 400 });
      }
      const product = PRODUCTS.find((p) => p.id === Number(item.productId));
      const variant = product?.variants.find((v) => v.id === Number(item.variantId));
      if (!product || !variant) {
        return NextResponse.json(
          { error: `Item "${item.title || 'unknown'}" could not be verified in store catalog` },
          { status: 400 }
        );
      }
      const price = parseFloat(variant.price);
      if (isNaN(price) || price <= 0) {
        return NextResponse.json({ error: 'Invalid product pricing' }, { status: 500 });
      }

      const img = (variant.featured_image?.src || product.featuredImage || '').replace(/\.webp(\?.*)?$/i, '.png');
      const absImg = img.startsWith('/') ? `https://swpamerch.uk${img}` : img;

      lineItems.push({
        quantity,
        price_data: {
          currency: 'gbp',
          unit_amount: toPence(price),
          product_data: {
            name: `${product.title} - ${variant.title}`.slice(0, 250),
            ...(absImg.startsWith('http') ? { images: [absImg] } : {}),
          },
        },
      });
      cartMeta.push({ productId: product.id, variantId: variant.id, quantity });
      shippable.push({ sku: variant.sku, productType: product.product_type, handle: product.handle, quantity });
      discountable.push({
        handle: product.handle,
        productType: product.product_type,
        sku: variant.sku,
        price,
        quantity,
      });
    }

    const cartString = encodeCartMetadata(cartMeta);
    if (cartString.length > 480) {
      return NextResponse.json(
        { error: 'Your cart is very large — please split it into two orders.' },
        { status: 400 }
      );
    }

    const discounts = calculateDiscounts(discountable, promoCode);

    if (supporterBoost > 0) {
      lineItems.push({
        quantity: 1,
        price_data: {
          currency: 'gbp',
          unit_amount: toPence(supporterBoost),
          product_data: { name: 'SWPA Supporter Boost (100% to SWPA)' },
        },
      });
    }

    const shippingQuote = calculateShipping({
      countryCode,
      subtotal: discounts.netGoodsSubtotal,
      items: shippable,
    });

    const authoritativeOrderTotal = Number(
      (discounts.netGoodsSubtotal + supporterBoost + shippingQuote.cost).toFixed(2)
    );
    if (MAX_ORDER_TOTAL_GBP && authoritativeOrderTotal > MAX_ORDER_TOTAL_GBP) {
      return NextResponse.json(
        {
          error: `Orders are currently capped at £${MAX_ORDER_TOTAL_GBP.toFixed(2)} per checkout (your order total is £${authoritativeOrderTotal.toFixed(2)}). Please remove an item or split your order into separate checkouts.`,
        },
        { status: 400 }
      );
    }

    const host = req.headers.get('host') || 'swpamerch.uk';
    const proto = req.headers.get('x-forwarded-proto') || 'https';
    const origin = `${proto}://${host}`;

    // Bundle / promo discounts are applied as a single one-off Stripe coupon (merchandise only)
    let couponId: string | null = null;
    if (discounts.totalDiscount > 0) {
      const coupon = await stripeRequest<{ id: string }>('POST', '/coupons', {
        amount_off: toPence(discounts.totalDiscount),
        currency: 'gbp',
        duration: 'once',
        max_redemptions: 1,
        name: (discounts.promoCode ? `${discounts.promoCode} + ` : '') + 'SWPA bundle / promo discount',
      });
      couponId = coupon.id;
    }

    const metadata: Record<string, string> = {
      cart: cartString,
      name: c.name,
      email: c.email,
      a1: c.a1,
      city: c.city,
      pc: c.pc,
      cc: countryCode,
      boost: String(supporterBoost),
      disc: discounts.totalDiscount.toFixed(2),
      ship: shippingQuote.cost.toFixed(2),
      ...(c.phone ? { phone: c.phone } : {}),
      ...(c.a2 ? { a2: c.a2 } : {}),
      ...(c.county ? { county: c.county } : {}),
      ...(discounts.promoCode ? { promo: discounts.promoCode } : {}),
      ...(referralCode ? { ref: clip(referralCode, 60) } : {}),
    };

    const session = await stripeRequest<{ id: string; url: string }>('POST', '/checkout/sessions', {
      mode: 'payment',
      line_items: lineItems,
      ...(couponId ? { discounts: [{ coupon: couponId }] } : {}),
      shipping_options: [
        {
          shipping_rate_data: {
            type: 'fixed_amount',
            display_name: shippingQuote.label || 'Delivery',
            fixed_amount: { amount: toPence(shippingQuote.cost), currency: 'gbp' },
          },
        },
      ],
      customer_email: c.email,
      billing_address_collection: 'auto',
      metadata,
      payment_intent_data: {
        description: 'SWPA Merch order',
        metadata,
      },
      success_url: `${origin}/order-success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${origin}/checkout?canceled=true`,
    });

    return NextResponse.json({ url: session.url, sessionId: session.id });
  } catch (err: any) {
    console.error('Stripe create-session error:', err);
    const message =
      err instanceof StripeApiError ? `Payment provider error: ${err.message}` : err?.message || 'Server error';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
