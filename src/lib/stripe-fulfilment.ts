import { findPurchasableProductById } from '@/data/products';
import { submitOrderToInkthreadable } from '@/lib/inkthreadable';
import {
  sendOrderConfirmationEmail,
  sendAdminOrderAlertEmail,
  schedulePostPurchaseReviewEmail,
} from '@/lib/email';
import { calculateShipping, isSupportedCountry, normalizeCountry, ShippableItem } from '@/lib/shipping';
import { calculateDiscounts, DiscountableItem, sanitizeBoostAmount } from '@/lib/promos';
import { claimFulfilment, isStripeLive } from '@/lib/stripe';

/** Compact cart encoding stored in Stripe metadata: "productId.variantId.qty,productId.variantId.qty" */
export function encodeCartMetadata(items: { productId: number; variantId: number; quantity: number }[]): string {
  return items.map((i) => `${i.productId}.${i.variantId}.${i.quantity}`).join(',');
}

function decodeCartMetadata(raw: string) {
  return (raw || '')
    .split(',')
    .map((chunk) => chunk.split('.').map((n) => Number(n)))
    .filter((p) => p.length === 3 && p.every((n) => Number.isFinite(n)))
    .map(([productId, variantId, quantity]) => ({ productId, variantId, quantity }));
}

export interface StripeOrderSummary {
  orderNumber: string;
  externalId: string;
  total: number;
  expectedTotal: number;
  totalMatches: boolean;
  shipping: {
    fullName: string;
    address1: string;
    address2: string;
    city: string;
    county: string;
    postcode: string;
    countryCode: 'GB' | 'US';
    phone: string;
    email: string;
  };
  items: {
    handle: string;
    sku: string;
    quantity: number;
    title: string;
    size: string | null;
    color: string | null;
    price: number;
    mockup?: string;
    backMockup?: string;
  }[];
  shippingMethod: ReturnType<typeof calculateShipping>['inkthreadableMethod'];
  discounts: ReturnType<typeof calculateDiscounts>;
  supporterBoost: number;
  referralCode: string | null;
}

/**
 * Rebuilds the verified order from a paid Stripe Checkout Session using ONLY the server catalog
 * (prices are never trusted from the browser or metadata) and checks the paid total matches.
 */
export function buildOrderFromSession(session: any): StripeOrderSummary {
  const md = session?.metadata || {};
  const paymentIntentId =
    typeof session?.payment_intent === 'string' ? session.payment_intent : session?.payment_intent?.id || session?.id;

  const rawCountry = md.cc || 'GB';
  const countryCode = isSupportedCountry(rawCountry) ? normalizeCountry(rawCountry) : 'GB';
  const supporterBoost = sanitizeBoostAmount(Number(md.boost || 0));

  const cart = decodeCartMetadata(md.cart);
  const items: StripeOrderSummary['items'] = [];
  const shippable: ShippableItem[] = [];
  const discountable: DiscountableItem[] = [];

  for (const line of cart) {
    const product = findPurchasableProductById(line.productId);
    const variant = product?.variants.find((v) => v.id === line.variantId);
    if (!product || !variant) continue;
    const quantity = Math.min(50, Math.max(1, Math.floor(line.quantity)));
    const price = parseFloat(variant.price);

    // Print supplier needs PNG/absolute mockup URLs (front + back when available)
    const toSupplierUrl = (src: string | undefined) => {
      if (!src) return undefined;
      const cleaned = src.replace(/\.webp(\?.*)?$/i, '.png');
      return cleaned.startsWith('/') ? `https://swpamerch.uk${cleaned}` : cleaned;
    };
    const mockup = toSupplierUrl(variant.featured_image?.src || product.featuredImage);
    const secondImg = product.images && product.images.length > 1 ? toSupplierUrl(product.images[1]?.src) : undefined;
    const backMockup = secondImg && secondImg !== mockup ? secondImg : undefined;

    items.push({
      handle: product.handle,
      sku: variant.sku || 'SWPA-ITEM',
      quantity,
      title: product.title,
      size: variant.option2 || variant.option1 || null,
      color: variant.option1 || null,
      price,
      mockup,
      ...(backMockup ? { backMockup } : {}),
    });
    shippable.push({ sku: variant.sku, productType: product.product_type, handle: product.handle, quantity });
    discountable.push({
      handle: product.handle,
      productType: product.product_type,
      sku: variant.sku,
      price,
      quantity,
    });
  }

  const discounts = calculateDiscounts(discountable, md.promo || null);
  const shippingQuote = calculateShipping({
    countryCode,
    subtotal: discounts.netGoodsSubtotal,
    items: shippable,
  });
  const expectedTotal = Number((discounts.netGoodsSubtotal + supporterBoost + shippingQuote.cost).toFixed(2));
  const total = Number(((session?.amount_total ?? 0) / 100).toFixed(2));

  return {
    orderNumber: `SWPA-${String(paymentIntentId).slice(-8).toUpperCase()}`,
    externalId: `SWPA-${paymentIntentId}`,
    total,
    expectedTotal,
    totalMatches: Math.abs(total - expectedTotal) <= 0.02 && items.length > 0,
    shipping: {
      fullName: (md.name || session?.customer_details?.name || 'Valued Customer').trim(),
      address1: (md.a1 || '').trim(),
      address2: (md.a2 || '').trim(),
      city: (md.city || '').trim(),
      county: (md.county || '').trim(),
      postcode: (md.pc || '').trim(),
      countryCode,
      phone: (md.phone || '').trim(),
      email: (md.email || session?.customer_details?.email || session?.customer_email || '').trim(),
    },
    items,
    shippingMethod: shippingQuote.inkthreadableMethod,
    discounts,
    supporterBoost,
    referralCode: md.ref || null,
  };
}

/**
 * Fulfils a PAID Stripe session exactly once (webhook + success page can both call this safely):
 * Inkthreadable submission, customer confirmation email, owner alert, 14-day review email.
 */
export async function fulfilStripeSession(session: any): Promise<{
  status: 'fulfilled' | 'already_processed' | 'flagged' | 'not_paid';
  order: StripeOrderSummary;
  fulfillment?: any;
}> {
  const order = buildOrderFromSession(session);

  if (session?.payment_status !== 'paid') {
    return { status: 'not_paid', order };
  }

  // Claim the order — only ONE caller (webhook OR success page) ever gets past this point.
  const won = await claimFulfilment(session.id);
  if (!won) return { status: 'already_processed', order };

  const { shipping } = order;
  const live = isStripeLive();

  // Safety: paid amount must match the server-calculated total, and delivery details must be complete.
  const incomplete = !shipping.address1 || !shipping.city || !shipping.postcode || !shipping.email;
  if (!order.totalMatches || incomplete) {
    console.error(
      `[Stripe FLAGGED] ${order.orderNumber}: paid £${order.total} vs expected £${order.expectedTotal}, incomplete=${incomplete}`
    );
    try {
      await sendAdminOrderAlertEmail({
        orderNumber: order.orderNumber,
        total: order.total.toFixed(2),
        customerName: shipping.fullName,
        customerEmail: shipping.email,
        customerPhone: shipping.phone,
        shippingAddress: {
          address1: shipping.address1,
          address2: shipping.address2,
          city: shipping.city,
          county: shipping.county,
          postcode: shipping.postcode,
        },
        items: order.items.map((i) => ({
          title: i.title,
          sku: i.sku,
          size: i.size,
          color: i.color,
          quantity: i.quantity,
          price: i.price,
        })),
        fulfillmentStatus: `⚠️ FLAGGED — NOT sent to supplier. Paid £${order.total.toFixed(2)} but expected £${order.expectedTotal.toFixed(2)}${incomplete ? ' / delivery details incomplete' : ''}. Check Stripe payment ${session.payment_intent}.`,
        promoCode: order.discounts.promoCode,
        referralCode: order.referralCode || order.discounts.promoAffiliate || null,
        discountAmount: order.discounts.totalDiscount,
        supporterBoost: order.supporterBoost,
      });
    } catch (e) {
      console.error('[Admin Alert Email Error]', e);
    }
    return { status: 'flagged', order };
  }

  let fulfillment: any = null;
  if (live) {
    try {
      fulfillment = await submitOrderToInkthreadable({
        orderId: order.externalId,
        shipping,
        shippingMethod: order.shippingMethod,
        items: order.items,
      });
      console.log('[Stripe Auto-Fulfillment]', fulfillment);
    } catch (e) {
      console.error('[Stripe Auto-Fulfillment Error]', e);
      fulfillment = { success: false, error: String(e) };
    }
  } else {
    fulfillment = {
      success: true,
      mode: 'sandbox_simulation',
      message: 'Stripe TEST key detected — supplier order skipped safely.',
    };
  }

  try {
    await sendOrderConfirmationEmail({
      to: shipping.email,
      customerName: shipping.fullName,
      orderNumber: order.orderNumber,
      total: order.total.toFixed(2),
      shippingAddress: { address1: shipping.address1, city: shipping.city, postcode: shipping.postcode },
      items: order.items.map((i) => ({
        title: i.title,
        size: i.size,
        color: i.color,
        quantity: i.quantity,
        price: i.price,
      })),
    });
  } catch (e) {
    console.error('[Confirmation Email Error]', e);
  }

  try {
    const statusSummary =
      fulfillment?.mode === 'live'
        ? `Submitted to Inkthreadable (Order ID: ${fulfillment.inkthreadableOrderId || 'Accepted'})${fulfillment.manualItemsCount ? ` + ${fulfillment.manualItemsCount} manual item(s) to post` : ''}`
        : fulfillment?.mode === 'manual_only'
          ? 'Manual fulfillment required (badges/stickers/patches — not sent to Inkthreadable)'
          : fulfillment?.mode === 'sandbox_simulation'
            ? 'Stripe TEST order (Inkthreadable skipped safely)'
            : `Attention needed: ${fulfillment?.error || fulfillment?.message || 'Check Inkthreadable'}`;

    await sendAdminOrderAlertEmail({
      orderNumber: order.orderNumber,
      total: order.total.toFixed(2),
      customerName: shipping.fullName,
      customerEmail: shipping.email,
      customerPhone: shipping.phone,
      shippingAddress: {
        address1: shipping.address1,
        address2: shipping.address2,
        city: shipping.city,
        county: shipping.county,
        postcode: shipping.postcode,
      },
      items: order.items.map((i) => ({
        title: i.title,
        sku: i.sku,
        size: i.size,
        color: i.color,
        quantity: i.quantity,
        price: i.price,
      })),
      fulfillmentStatus: statusSummary,
      promoCode: order.discounts.promoCode,
      referralCode: order.referralCode || order.discounts.promoAffiliate || null,
      discountAmount: order.discounts.totalDiscount,
      supporterBoost: order.supporterBoost,
    });
  } catch (e) {
    console.error('[Admin Alert Email Error]', e);
  }

  if (live && shipping.email) {
    try {
      await schedulePostPurchaseReviewEmail({
        to: shipping.email,
        customerName: shipping.fullName.split(/\s+/)[0] || 'Supporter',
        orderNumber: order.orderNumber,
        daysDelay: 14,
      });
    } catch (e) {
      console.error('[Scheduled Post-Purchase Email Error]', e);
    }
  }

  return { status: 'fulfilled', order, fulfillment };
}
