/**
 * Single source of truth for UK & USA shipping calculations across Client, PayPal API, and Inkthreadable Fulfillment.
 *
 * CRITICAL BUSINESS RULE:
 * - Free shipping over £60 applies strictly to UNITED KINGDOM ('GB') orders ONLY.
 * - UNITED STATES ('US') orders NEVER qualify for free shipping — weight-based tracked UK→US rates apply
 *   matching Inkthreadable's live USPS Tracked (<=699g) and DPD Courier (700g+, repeat per 6kg) brackets + PayPal fee buffer.
 */

export type SupportedCountry = 'GB' | 'US';

export const UK_FREE_SHIPPING_THRESHOLD = 60.0;
export const UK_STANDARD_SHIPPING_FEE = 4.99;

export interface ShippableItem {
  sku?: string | null;
  productType?: string | null;
  handle?: string | null;
  quantity: number;
}

export interface ShippingQuote {
  countryCode: SupportedCountry;
  cost: number;
  isFree: boolean;
  totalGrams: number;
  label: string;
  eta: string;
  inkthreadableMethod: 'recorded' | 'courier';
}

export function normalizeCountry(raw?: string | null): SupportedCountry {
  const up = String(raw || 'GB').trim().toUpperCase();
  if (up === 'US' || up === 'USA' || up === 'UNITED STATES' || up === 'UNITED STATES OF AMERICA') {
    return 'US';
  }
  return 'GB';
}

export function isSupportedCountry(raw?: string | null): boolean {
  const up = String(raw || '').trim().toUpperCase();
  return ['GB', 'UK', 'UNITED KINGDOM', 'US', 'USA', 'UNITED STATES', 'UNITED STATES OF AMERICA'].includes(up);
}

/**
 * Conservative real garment + packaging weight in grams (matches Inkthreadable UK→US postal brackets safely).
 */
export function estimateItemWeightGrams(item: ShippableItem): number {
  const sku = String(item.sku || '').toUpperCase();
  const handle = String(item.handle || '').toLowerCase();
  const type = String(item.productType || '').toLowerCase();

  if (sku.startsWith('STICKER') || handle.includes('sticker')) return 20;
  if (sku.startsWith('BOTTLE') || handle.includes('keyring')) return 50;
  if (sku.startsWith('BB900') || handle.includes('snood')) return 60;
  if (sku.startsWith('AS-1114') || sku.startsWith('AS-1161') || handle.includes('cap')) return 110;
  if (sku.startsWith('W101') || handle.includes('bag-for-life')) return 180;
  if (sku.startsWith('MUG') || sku.startsWith('TRA-STL') || handle.includes('mug')) return 380;
  if (sku.startsWith('STTU964') || sku.startsWith('GD72') || type.includes('t-shirt') || handle.includes('t-shirt')) return 240;
  if (sku.startsWith('EMB-STPU222') || sku.startsWith('STPU222') || type.includes('polo') || handle.includes('polo')) return 320;
  if (sku.startsWith('JH030B') || handle.includes('kids-classic-sweatshirt')) return 360;
  if (sku.startsWith('JH001B') || handle.includes('kids-classic-hoodie')) return 420;
  if (sku.startsWith('JH120') || handle.includes('440gsm')) return 820;
  if (sku.startsWith('NN500') || sku.startsWith('NN600') || sku.startsWith('JH128') || sku.startsWith('STBU185') || type.includes('jogger') || type.includes('cargo')) return 550;
  if (sku.startsWith('JH001') || sku.startsWith('STSU207') || type.includes('hoodie') || handle.includes('hoodie')) return 580;

  // Conservative fallback for any unknown apparel item
  return 450;
}

export function calculateShipping(params: {
  countryCode: SupportedCountry;
  subtotal: number;
  items: ShippableItem[];
}): ShippingQuote {
  const { countryCode, subtotal, items } = params;

  const itemsGrams = items.reduce((sum, it) => {
    const qty = Math.max(0, Math.floor(Number(it.quantity) || 0));
    return sum + estimateItemWeightGrams(it) * qty;
  }, 0);
  const totalGrams = itemsGrams > 0 ? itemsGrams + 25 : 0; // +25g mailer bag buffer

  if (countryCode === 'GB') {
    const isInternalReplacementOnly =
      items.length > 0 && items.every((it) => it.handle === 'swpa-dover-400-replacement');
    const isFree = isInternalReplacementOnly || subtotal >= UK_FREE_SHIPPING_THRESHOLD || subtotal <= 0;
    return {
      countryCode: 'GB',
      cost: isFree ? 0.0 : UK_STANDARD_SHIPPING_FEE,
      isFree,
      totalGrams,
      label: 'Tracked UK Shipping (Royal Mail 24)',
      eta: '3–7 working days (UK tracked)',
      inkthreadableMethod: 'recorded',
    };
  }

  // UNITED STATES — NEVER FREE! Weight-matched to Inkthreadable live USPS Tracked / DPD Courier tiers (+ PayPal fee cushion)
  if (totalGrams <= 0) {
    return {
      countryCode: 'US',
      cost: 11.99,
      isFree: false,
      totalGrams: 0,
      label: 'Tracked USA Shipping (USPS Tracked)',
      eta: '3–5 working days after dispatch',
      inkthreadableMethod: 'recorded',
    };
  }

  if (totalGrams <= 150) {
    return {
      countryCode: 'US',
      cost: 11.99, // Inkthreadable USPS 0–149g: £10.38–£11.64
      isFree: false,
      totalGrams,
      label: 'Tracked USA Shipping (USPS Tracked)',
      eta: '3–5 working days after dispatch',
      inkthreadableMethod: 'recorded',
    };
  }

  if (totalGrams <= 399) {
    return {
      countryCode: 'US',
      cost: 16.99, // Inkthreadable USPS 200–399g: £16.14
      isFree: false,
      totalGrams,
      label: 'Tracked USA Shipping (USPS Tracked)',
      eta: '3–5 working days after dispatch',
      inkthreadableMethod: 'recorded',
    };
  }

  if (totalGrams <= 699) {
    return {
      countryCode: 'US',
      cost: 24.99, // Inkthreadable USPS 400–699g: £18.97–£23.94
      isFree: false,
      totalGrams,
      label: 'Tracked USA Shipping (USPS Tracked)',
      eta: '3–5 working days after dispatch',
      inkthreadableMethod: 'recorded',
    };
  }

  // 700g+ MUST go DPD Courier (Inkthreadable charges £37.80 per 6kg box)
  const boxes = Math.ceil(totalGrams / 6000);
  const courierCost = Number((boxes * 39.99).toFixed(2));
  return {
    countryCode: 'US',
    cost: courierCost,
    isFree: false,
    totalGrams,
    label: 'Tracked USA Courier (DPD International)',
    eta: '5–7 working days after dispatch',
    inkthreadableMethod: 'courier',
  };
}
