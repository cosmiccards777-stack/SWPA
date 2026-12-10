import { NextResponse } from 'next/server';
import { createPayPalOrder } from '@/lib/paypal';
import { PRODUCTS } from '@/data/products';
import { calculateShipping, isSupportedCountry, normalizeCountry, ShippableItem } from '@/lib/shipping';
import { calculateDiscounts, DiscountableItem, sanitizeBoostAmount } from '@/lib/promos';
import { isStorePaused, STORE_REOPEN_LABEL } from '@/lib/store-status';

export const runtime = 'edge';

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
    const body = await req.json();
    const { items, countryCode: rawCountry, promoCode, supporterBoost: rawBoost, preferCard } = body;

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

    // SERVER-SIDE PRICE VALIDATION (prevents price tampering exploits)
    const validatedItems = [];
    const shippableItems: ShippableItem[] = [];
    const discountableItems: DiscountableItem[] = [];

    for (const item of items) {
      const quantity = Math.floor(Number(item.quantity));
      if (!quantity || quantity < 1 || quantity > 50) {
        return NextResponse.json({ error: 'Invalid item quantity' }, { status: 400 });
      }

      // Look up genuine product and variant in server catalog
      const product = PRODUCTS.find((p) => p.id === Number(item.productId));
      const variant = product?.variants.find((v) => v.id === Number(item.variantId));

      if (!product || !variant) {
        return NextResponse.json(
          { error: `Item "${item.title || 'unknown'}" could not be verified in store catalog` },
          { status: 400 }
        );
      }

      const canonicalPrice = parseFloat(variant.price);
      if (isNaN(canonicalPrice) || canonicalPrice <= 0) {
        return NextResponse.json({ error: 'Invalid product pricing' }, { status: 500 });
      }

      validatedItems.push({
        name: `${product.title} - ${variant.title}`.substring(0, 127),
        unit_amount: canonicalPrice,
        quantity: quantity,
        sku: variant.sku || 'SWPA-ITEM',
      });

      shippableItems.push({
        sku: variant.sku,
        productType: product.product_type,
        handle: product.handle,
        quantity,
      });

      discountableItems.push({
        handle: product.handle,
        productType: product.product_type,
        sku: variant.sku,
        price: canonicalPrice,
        quantity,
      });
    }

    // Server-enforced bundles & promo discounts (discount merchandise ONLY, never shipping or supporter boost)
    const discounts = calculateDiscounts(discountableItems, promoCode);

    // Optional Supporter Boost (£3 / £5 / £10) added as separate PayPal item (never sent to Inkthreadable)
    if (supporterBoost > 0) {
      validatedItems.push({
        name: 'SWPA Supporter Boost (100% to SWPA)',
        unit_amount: supporterBoost,
        quantity: 1,
        sku: 'SWPA-BOOST',
      });
    }

    const rawPayPalItemTotal = Number((discounts.goodsSubtotal + supporterBoost).toFixed(2));

    // Server-enforced UK vs USA shipping logic (Free shipping >= UK_FREE_SHIPPING_THRESHOLD (£60) checks post-discount goods subtotal and is strictly UK-only!)
    const shippingQuote = calculateShipping({
      countryCode,
      subtotal: discounts.netGoodsSubtotal,
      items: shippableItems,
    });
    const shipping = shippingQuote.cost;

    // Detect site origin dynamically
    const host = req.headers.get('host') || 'swpamerch.uk';
    const proto = req.headers.get('x-forwarded-proto') || 'https';
    const origin = `${proto}://${host}`;

    const order = await createPayPalOrder({
      amount: rawPayPalItemTotal,
      discount: discounts.totalDiscount,
      currency: 'GBP',
      items: validatedItems,
      shipping: shipping,
      origin: origin,
      preferCard: Boolean(preferCard),
    });

    return NextResponse.json(order);
  } catch (err: any) {
    console.error('PayPal create-order API error:', err);
    return NextResponse.json({ error: err.message || 'Server error' }, { status: 500 });
  }
}
