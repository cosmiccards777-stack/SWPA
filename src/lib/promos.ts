/**
 * Single source of truth for SWPA Merch promo codes, ambassador referrals,
 * automatic multi-buy bundles, and optional Supporter Boosts.
 *
 * SAFETY RULES:
 * - Promo codes & bundle savings discount ITEM SUBTOTAL ONLY — NEVER USA shipping.
 * - Free UK delivery threshold (UK_FREE_SHIPPING_THRESHOLD, currently £60) is checked on post-discount merchandise subtotal.
 * - Supporter Boost is strictly whitelisted to £0 / £3 / £5 / £10 and NEVER sent to Inkthreadable.
 */

export interface PromoDefinition {
  code: string;
  percentOff: number;
  label: string;
  affiliate?: string; // Optional supporter/ambassador name for commission tracking
  singleUse?: boolean;
  expiresAt?: string; // ISO UTC timestamp after which code is automatically disabled
}

export const PROMO_CODES: Record<string, PromoDefinition> = {
  STEEL10: {
    code: 'STEEL10',
    percentOff: 10,
    label: '10% Off (Supporter Referral)',
  },
  WELCOME10: {
    code: 'WELCOME10',
    percentOff: 10,
    label: '10% Off (VIP First Order)',
  },
  VIPDROP14: {
    code: 'VIPDROP14',
    percentOff: 14,
    label: '14% Off (VIP New Product Drop)',
  },
  FIRST20: {
    code: 'FIRST20',
    percentOff: 20,
    label: '20% Off (Customer #1 One-Time Thank You)',
    singleUse: true,
    expiresAt: '2027-01-03T23:59:59Z',
  },
};

export const ALLOWED_BOOST_AMOUNTS = [0, 3, 5, 10] as const;

export function sanitizeBoostAmount(raw: unknown): number {
  const num = Number(raw);
  if (num === 3 || num === 5 || num === 10) return num;
  return 0;
}

export function lookupPromoCode(raw?: string | null): PromoDefinition | null {
  if (!raw) return null;
  const clean = String(raw).trim().toUpperCase().replace(/[^A-Z0-9_-]/g, '');
  const def = PROMO_CODES[clean] || null;
  if (!def) return null;
  if (def.expiresAt && Date.now() > Date.parse(def.expiresAt)) return null;
  return def;
}

export interface DiscountableItem {
  handle?: string | null;
  productType?: string | null;
  sku?: string | null;
  price: number;
  quantity: number;
}

export interface DiscountBreakdown {
  goodsSubtotal: number;
  bundleDiscount: number;
  bundleLabels: string[];
  promoCode: string | null;
  promoLabel: string | null;
  promoAffiliate: string | null;
  promoDiscount: number;
  totalDiscount: number;
  netGoodsSubtotal: number;
}

export function calculateDiscounts(
  items: DiscountableItem[],
  rawPromoCode?: string | null
): DiscountBreakdown {
  const goodsSubtotal = Number(
    items.reduce((sum, it) => sum + Number(it.price) * Math.max(0, Math.floor(Number(it.quantity) || 0)), 0).toFixed(2)
  );

  let hoodieQty = 0;
  let stickerQty = 0;
  let winterAccessoryQty = 0; // Cap, Snood, or Travel Mug
  let mugQty = 0;
  let keyringQty = 0;

  for (const it of items) {
    const qty = Math.max(0, Math.floor(Number(it.quantity) || 0));
    const h = String(it.handle || '').toLowerCase();
    const t = String(it.productType || '').toLowerCase();
    const s = String(it.sku || '').toUpperCase();
    if (h.includes('hoodie') || t.includes('hoodie') || s.startsWith('JH001') || s.startsWith('JH120') || s.startsWith('STSU207')) {
      hoodieQty += qty;
    }
    if (h.includes('sticker') || s.startsWith('STICKER')) {
      stickerQty += qty;
    }
    if (h.includes('cap') || h.includes('snood') || h.includes('travel-mug') || s.startsWith('AS-1114') || s.startsWith('AS-1161') || s.startsWith('BB900') || s.startsWith('TRA-STL')) {
      winterAccessoryQty += qty;
    }
    if (h.includes('mug') || s.startsWith('MUG') || s.startsWith('TRA-STL')) {
      mugQty += qty;
    }
    if (h.includes('keyring') || s.startsWith('BOTTLE')) {
      keyringQty += qty;
    }
  }

  let bundleDiscount = 0;
  const bundleLabels: string[] = [];

  // 2+ Hoodies Deal: Save £5.00 automatically
  if (hoodieQty >= 2) {
    bundleDiscount += 5.0;
    bundleLabels.push('2+ Hoodies Multi-Buy (-£5.00)');
  }

  // Winter Patrol Bundle: Any Hoodie + Cap/Snood/Travel Mug saves £5.00 automatically
  if (hoodieQty >= 1 && winterAccessoryQty >= 1) {
    bundleDiscount += 5.0;
    bundleLabels.push('Winter Patrol Bundle: Hoodie + Accessory (-£5.00)');
  }

  // Supporter Gift Bundle: Any Mug/Travel Mug + Keyring + Sticker saves £3.00 automatically
  if (mugQty >= 1 && keyringQty >= 1 && stickerQty >= 1) {
    bundleDiscount += 3.0;
    bundleLabels.push('Supporter Gift Bundle (-£3.00)');
  }

  // 4-Sticker Supporter Pack: 4 stickers for £14.99 (save £4.97 per pack of 4)
  if (stickerQty >= 4) {
    const packs = Math.floor(stickerQty / 4);
    const stickerSave = Number((packs * 4.97).toFixed(2));
    bundleDiscount += stickerSave;
    bundleLabels.push(packs > 1 ? `4-Sticker Pack ×${packs} (-£${stickerSave.toFixed(2)})` : '4-Sticker Pack (-£4.97)');
  }

  bundleDiscount = Number(Math.min(bundleDiscount, Math.max(0, goodsSubtotal - 0.5)).toFixed(2));
  const afterBundles = Number((goodsSubtotal - bundleDiscount).toFixed(2));

  const promo = lookupPromoCode(rawPromoCode);
  let promoDiscount = 0;
  if (promo && afterBundles > 0) {
    promoDiscount = Number(((afterBundles * promo.percentOff) / 100).toFixed(2));
  }

  const totalDiscount = Number(Math.min(bundleDiscount + promoDiscount, Math.max(0, goodsSubtotal - 0.5)).toFixed(2));
  const netGoodsSubtotal = Number((goodsSubtotal - totalDiscount).toFixed(2));

  return {
    goodsSubtotal,
    bundleDiscount,
    bundleLabels,
    promoCode: promo ? promo.code : null,
    promoLabel: promo ? promo.label : null,
    promoAffiliate: promo?.affiliate || null,
    promoDiscount,
    totalDiscount,
    netGoodsSubtotal,
  };
}
