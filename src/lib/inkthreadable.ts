/**
 * Inkthreadable Official API Client (POST /api/orders.php with SHA-1 Signature)
 * Edge-runtime compatible using Web Crypto API (crypto.subtle).
 * All 300 DPI print masters hosted permanently on https://assets.swpamerch.uk (Cloudflare R2).
 */

const R2_BASE = 'https://assets.swpamerch.uk';
const SITE_DESIGN_BASE = 'https://swpamerch.uk/images/designs';

export interface InkthreadableDesignEntry {
  title: string;
  src: string;
}

export type InkthreadableDesignSpec = InkthreadableDesignEntry[] | { front?: string; back?: string };

/**
 * Official Inkthreadable design array format confirmed directly by Inkthreadable Technical Support:
 * "designs": [{ "title": "<Decoration> <Exact Editor Position>", "src": "https://..." }]
 * "mockups" use the exact same titles.
 */
export const PRODUCT_DESIGN_MAP: Record<string, InkthreadableDesignSpec> = {
  // Hoodies (JH001 — Front + Back on 4 Night Patrol / Lioness designs; Front only on Classic Pullover)
  'original-swpa-night-patrol-hoodie': [
    { title: 'Printing Front', src: `${R2_BASE}/7033-7983-front.png` },
    { title: 'Printing Back', src: `${R2_BASE}/7033-7983-back.png` },
  ],
  'awdis-college-hoodie-7691-7691': [
    { title: 'Printing Front', src: `${R2_BASE}/7691-7691-front.png` },
    { title: 'Printing Back', src: `${R2_BASE}/7691-7691-back.png` },
  ],
  'swpa-womens-classic-crest-hoodie': [
    { title: 'Printing Front', src: `${R2_BASE}/7033-7039-front.png` },
    { title: 'Printing Back', src: `${R2_BASE}/7033-7033-back.png` },
  ],
  'awdis-college-hoodie-swpa-womens-night-patrol-hoodie': [
    { title: 'Printing Front', src: `${R2_BASE}/swpa-womens-night-patrol-hoodie-front.png` },
    { title: 'Printing Back', src: `${R2_BASE}/swpa-womens-night-patrol-hoodie-back.png` },
  ],
  'awdis-college-hoodie-black-night-patrol-hoodie-mens': [
    { title: 'Printing Front', src: `${R2_BASE}/black-night-patrol-hoodie-mens-front.png` },
    { title: 'Printing Back', src: `${R2_BASE}/black-night-patrol-hoodie-mens-back.png` },
  ],
  'swpa-classic-pullover-hoodie': [
    { title: 'Printing Front', src: `${R2_BASE}/7033-7039-front.png` },
    { title: 'Printing Back', src: `${R2_BASE}/7033-7033-back.png` },
  ],
  'swpa-heavyweight-440gsm-hoodie': [
    { title: 'Printing DTG - Front', src: `${R2_BASE}/7033-7039-front.png` },
    { title: 'Printing DTG - Back', src: `${R2_BASE}/7033-7033-back.png` },
  ],
  'swpa-womens-heavyweight-440gsm-hoodie': [
    { title: 'Printing DTG - Front', src: `${R2_BASE}/swpa-womens-night-patrol-hoodie-front.png` },
    { title: 'Printing DTG - Back', src: `${R2_BASE}/swpa-womens-night-patrol-hoodie-back.png` },
  ],
  'swpa-dover-400-exclusive-hoodie': [
    { title: 'Printing Front', src: `${R2_BASE}/dover-400-front.png` },
    { title: 'Printing Back', src: `${R2_BASE}/dover-400-back.png` },
  ],
  // Independent Defund The BBC Range (No SWPA branding, trademark-safe typography)
  'defund-bbc-hoodie': [
    { title: 'Printing Front', src: `${SITE_DESIGN_BASE}/defund-bbc-hoodie-front.png` },
    { title: 'Printing Back', src: `${SITE_DESIGN_BASE}/defund-bbc-hoodie-back.png` },
  ],
  'defund-bbc-t-shirt': [
    { title: 'Printing Front', src: `${SITE_DESIGN_BASE}/defund-bbc-tee-front.png` },
    { title: 'Printing Back', src: `${SITE_DESIGN_BASE}/defund-bbc-hoodie-back.png` },
  ],
  'defund-bbc-cap': [
    { title: 'Printing Front - DTF', src: `${SITE_DESIGN_BASE}/defund-bbc-cap-front.png` },
  ],
  'defund-bbc-mug': [
    { title: 'Printing Mug', src: `${SITE_DESIGN_BASE}/defund-bbc-mug-wrap.png` },
  ],
  'defund-bbc-leg-joggers': [
    { title: 'Printing DTF - Front Right Leg', src: `${SITE_DESIGN_BASE}/defund-bbc-joggers-leg.png` },
  ],
  'defund-bbc-cuffed-joggers': [
    { title: 'Printing Front Right Leg', src: `${SITE_DESIGN_BASE}/defund-bbc-joggers-leg.png` },
  ],
  // Independent Back English Farmers Range (Zero SWPA branding)
  'back-english-farmers-hoodie': [
    { title: 'Printing Front', src: `${SITE_DESIGN_BASE}/back-english-farmers-hoodie-front.png` },
    { title: 'Printing Back', src: `${SITE_DESIGN_BASE}/back-english-farmers-hoodie-back.png` },
  ],
  'back-english-farmers-t-shirt': [
    { title: 'Printing Front', src: `${SITE_DESIGN_BASE}/back-english-farmers-tee-front.png` },
    { title: 'Printing Back', src: `${SITE_DESIGN_BASE}/back-english-farmers-hoodie-back.png` },
  ],
  'back-english-farmers-cap': [
    { title: 'Printing Front - DTF', src: `${SITE_DESIGN_BASE}/back-english-farmers-cap-front.png` },
  ],
  'back-english-farmers-mug': [
    { title: 'Printing Mug', src: `${SITE_DESIGN_BASE}/back-english-farmers-mug-wrap.png` },
  ],
  'back-english-farmers-leg-joggers': [
    { title: 'Printing DTF - Front Right Leg', src: `${SITE_DESIGN_BASE}/back-english-farmers-joggers-leg.png` },
  ],
  'back-english-farmers-cuffed-joggers': [
    { title: 'Printing Front Right Leg', src: `${SITE_DESIGN_BASE}/back-english-farmers-joggers-leg.png` },
  ],
  // Independent Free Speech Is Not A Crime Range (Zero SWPA branding)
  'free-speech-hoodie': [
    { title: 'Printing Front', src: `${SITE_DESIGN_BASE}/free-speech-hoodie-front.png` },
    { title: 'Printing Back', src: `${SITE_DESIGN_BASE}/free-speech-hoodie-back.png` },
  ],
  'free-speech-t-shirt': [
    { title: 'Printing Front', src: `${SITE_DESIGN_BASE}/free-speech-tee-front.png` },
    { title: 'Printing Back', src: `${SITE_DESIGN_BASE}/free-speech-hoodie-back.png` },
  ],
  'free-speech-cap': [
    { title: 'Printing Front - DTF', src: `${SITE_DESIGN_BASE}/free-speech-cap-front.png` },
  ],
  'free-speech-mug': [
    { title: 'Printing Mug', src: `${SITE_DESIGN_BASE}/free-speech-mug-wrap.png` },
  ],
  'free-speech-leg-joggers': [
    { title: 'Printing DTF - Front Right Leg', src: `${SITE_DESIGN_BASE}/free-speech-joggers-leg.png` },
  ],
  'free-speech-cuffed-joggers': [
    { title: 'Printing Front Right Leg', src: `${SITE_DESIGN_BASE}/free-speech-joggers-leg.png` },
  ],
  'swpa-kids-classic-hoodie': [
    { title: 'Printing Front DTG', src: `${R2_BASE}/7033-7033-front.png` },
    { title: 'Printing Back DTG', src: `${R2_BASE}/7033-7033-back.png` },
  ],
  'swpa-kids-classic-sweatshirt': [
    { title: 'Printing Front - DTG', src: `${R2_BASE}/7033-7033-front.png` },
    { title: 'Printing Back - DTG', src: `${R2_BASE}/7033-7033-back.png` },
  ],
  'swpa-kids-classic-t-shirt': [
    { title: 'Printing Front - DTG', src: `${R2_BASE}/7033-7033-front.png` },
    { title: 'Printing Back - DTG', src: `${R2_BASE}/7033-7033-back.png` },
  ],
  'swpa-baby-bodysuit': [
    { title: 'Printing Front - DTF', src: `${R2_BASE}/7033-7033-front.png` },
  ],
  // STSU207-BLK-* (Connector 2.0 Zip-Up Hoodie — confirmed by Inkthreadable: "Printing Left Chest - DTF", no back print)
  'swpa-printed-zip-up-hoodie': [
    { title: 'Printing Left Chest - DTF', src: `${R2_BASE}/mens-cargo-crest-100x100mm.png` },
  ],

  // Tees & Polos (Double-Sided: Chest Crest + Oversized Back Crest)
  'swpa-classic-t-shirt': [
    { title: 'Printing Front', src: `${R2_BASE}/7033-7033-front.png` },
    { title: 'Printing Back', src: `${R2_BASE}/7033-7033-back.png` },
  ],
  'swpa-womens-fitted-t-shirt': [
    { title: 'Printing Front', src: `${R2_BASE}/7691-7691-front.png` },
    { title: 'Printing Back', src: `${R2_BASE}/7033-7033-back.png` },
  ],
  'swpa-womens-lioness-t-shirt': [
    { title: 'Printing Front', src: `${R2_BASE}/swpa-womens-night-patrol-hoodie-front.png` },
    { title: 'Printing Back', src: `${R2_BASE}/swpa-womens-night-patrol-hoodie-back.png` },
  ],
  // EMB-STPU222-BLK-* (Prepster Polo 2.0 — DTF Left Chest + DTF Back; note literal double space in Inkthreadable title)
  'swpa-classic-polo-shirt': [
    { title: 'Printing DTF - Left Chest', src: `${R2_BASE}/mens-cargo-crest-100x100mm.png` },
    { title: 'Printing DTF  Back', src: `${R2_BASE}/7033-7033-back.png` },
  ],

  // Joggers & Cargo (all 4 titles confirmed verbatim by Inkthreadable Support)
  'womens-plain-black-stretch-cargo-trousers': [
    { title: 'Printing Left Leg', src: `${R2_BASE}/womens-cargo-crest-100x100mm.png` },
  ],
  'mens-plain-black-stretch-cargo-trousers': [
    { title: 'Printing Left Leg', src: `${R2_BASE}/mens-cargo-crest-100x100mm.png` },
  ],
  'swpa-printed-cuffed-joggers': [
    { title: 'Printing Front Right Leg', src: `${R2_BASE}/swpa-printed-tracksuit-bottoms-front-right-leg.png` },
  ],
  'swpa-leg-joggers': [
    { title: 'Printing DTF - Front Right Leg', src: `${R2_BASE}/swpa-printed-tracksuit-bottoms-front-right-leg.png` },
  ],

  // Accessories & Stickers
  // BB900-WHI (Morf — confirmed by Inkthreadable: "Printing Front", 30x55cm @ 300ppi RGB PNG)
  'swpa-snood': [
    { title: 'Printing Front', src: `${R2_BASE}/swpa-snood-30x55cm-300dpi.png` },
  ],
  'swpa-bag-for-life-long-handles': [
    { title: 'Printing Front', src: `${R2_BASE}/embroidered-logo-tracksuit-bottoms-back.png` },
  ],
  'swpa-classic-crest-mug': [
    { title: 'Printing Mug', src: `${R2_BASE}/mug-classic-crest-200x90mm.png` },
  ],
  'swpa-womens-lioness-mug': [
    { title: 'Printing Mug', src: `${R2_BASE}/mug-womens-lioness-200x90mm.png` },
  ],
  'swpa-one-nation-mug': [
    { title: 'Printing Mug', src: `${R2_BASE}/mug-one-nation-200x90mm.png` },
  ],
  'swpa-stainless-travel-mug': [
    { title: 'Printing Front', src: `${R2_BASE}/travel-mug-classic-crest-220x80mm.png` },
  ],
  'swpa-classic-trucker-cap': [
    { title: 'Printing Front - DTF', src: `${R2_BASE}/mens-cargo-crest-100x100mm.png` },
  ],
  'swpa-womens-lioness-trucker-cap': [
    { title: 'Printing Front - DTF', src: `${R2_BASE}/womens-cargo-crest-100x100mm.png` },
  ],
  'swpa-bottle-opener-keyring': {
    front: `${R2_BASE}/swpa-printed-tracksuit-bottoms-front-right-leg.png`,
  },
  'swpa-weatherproof-car-sticker-3-4in': {
    front: `${R2_BASE}/sticker-classic-crest.png`,
  },
  'swpa-stop-the-boats-rectangular-car-sticker': {
    front: `${R2_BASE}/sticker-stop-the-boats-rect.png`,
  },
  'swpa-whose-streets-our-streets-car-sticker': {
    front: `${R2_BASE}/sticker-whose-streets-round.png`,
  },
  'swpa-stop-the-boats-round-car-sticker': {
    front: `${R2_BASE}/sticker-stop-the-boats-round.png`,
  },
};

// Explicit print-only instructions so Inkthreadable NEVER defaults multi-method SKUs to embroidery
export const PRINT_INSTRUCTIONS_MAP: Record<string, string> = {
  'swpa-classic-polo-shirt': 'DECORATION: PRINTING / DTF ONLY (DO NOT EMBROIDER). Placement: DTF - Left Chest (100x100mm) + DTF Back (300x400mm).',
  'womens-plain-black-stretch-cargo-trousers': 'DECORATION: PRINTING ONLY (DO NOT EMBROIDER). Placement: Left Leg (100x100mm).',
  'mens-plain-black-stretch-cargo-trousers': 'DECORATION: PRINTING ONLY (DO NOT EMBROIDER). Placement: Left Leg (100x100mm).',
  'swpa-printed-cuffed-joggers': 'DECORATION: PRINTING / DTF ONLY (DO NOT EMBROIDER). Placement: Front Right Leg (100x390mm).',
  'swpa-leg-joggers': 'DECORATION: PRINTING / DTF ONLY (DO NOT EMBROIDER). Placement: DTF - Front Right Leg (100x390mm).',
  'defund-bbc-leg-joggers': 'DECORATION: PRINTING / DTF ONLY (DO NOT EMBROIDER). Placement: DTF - Front Right Leg (100x390mm).',
  'defund-bbc-cuffed-joggers': 'DECORATION: PRINTING / DTF ONLY (DO NOT EMBROIDER). Placement: Front Right Leg (100x390mm).',
  'back-english-farmers-leg-joggers': 'DECORATION: PRINTING / DTF ONLY (DO NOT EMBROIDER). Placement: DTF - Front Right Leg (100x390mm).',
  'back-english-farmers-cuffed-joggers': 'DECORATION: PRINTING / DTF ONLY (DO NOT EMBROIDER). Placement: Front Right Leg (100x390mm).',
  'free-speech-leg-joggers': 'DECORATION: PRINTING / DTF ONLY (DO NOT EMBROIDER). Placement: DTF - Front Right Leg (100x390mm).',
  'free-speech-cuffed-joggers': 'DECORATION: PRINTING / DTF ONLY (DO NOT EMBROIDER). Placement: Front Right Leg (100x390mm).',
  'swpa-snood': 'DECORATION: FULL-BLEED DYE SUBLIMATION (300x550mm). Pitch-black wrap with centered SWPA crest.',
};

export interface InkthreadableCustomerShipping {
  fullName: string;
  address1: string;
  address2?: string;
  city: string;
  county?: string;
  postcode: string;
  countryCode: string;
  phone?: string;
  email: string;
}

export interface InkthreadableOrderItem {
  handle?: string;
  sku: string;
  quantity: number;
  title?: string;
  size?: string | null;
  color?: string | null;
  price?: number | string;
  mockup?: string;
  backMockup?: string;
  designs?: InkthreadableDesignSpec;
}

export interface SubmitOrderParams {
  orderId: string;
  shipping: InkthreadableCustomerShipping;
  shippingMethod?: 'regular' | 'recorded' | 'courier';
  disableAutoPay?: boolean;
  items: InkthreadableOrderItem[];
}

// Known Inkthreadable blank garment / accessory SKU prefixes
const INKTHREADABLE_SKU_PREFIXES = [
  'JH001',       // AWDis College Hoodie & Kids Hoodie (JH001B)
  'JH030',       // AWDis Kids Sweatshirt (JH030B)
  'JH120',       // AWDis 440gsm Heavyweight Hoodie
  'JH128',       // AWDis Heavyweight Joggers
  'AS-1114',     // AS Colour Surf Cap (DTF)
  'AS-1161',     // AS Colour Frame Foam Trucker Cap (DTF)
  'AT002J',      // AWDis Kids 180 T-Shirt (Zero VAT)
  'STUB103',     // Stanley/Stella Organic Baby Bodysuit (Zero VAT, Front DTF only)
  'TRA-STL',     // 14oz Stainless Steel Travel Mug (Dye Sublimation)
  'STSU207',     // Stanley/Stella Connector 2.0 Zip-Up Hoodie
  'STTU964',     // Stanley/Stella Breezer Classic T-Shirt
  'GD72',        // Gildan SoftStyle Ladies Fitted T-Shirt
  'EMB-STPU222', // Stanley/Stella Prepster Polo 2.0 (DTF - Left Chest Printing)
  'STPU222',     // Stanley/Stella Prepster Polo 2.0 fallback prefix
  'STBU185',     // Stanley/Stella Mover 2.0 Cuffed Joggers
  'W101',        // Westford Mill Bag for Life
  'MUG',         // Inkthreadable 11oz Ceramic Mug (MUG-CER-WHI)
  'BOTTLE',      // Bottle Opener Keyring
  'BB900',       // Beechfield Morf Snood
  'NN500',       // Onna Men's Relentless Stretch Cargo Pants
  'NN600',       // Onna Women's Relentless Stretch Cargo Pants
  'ONNA',        // Onna Stretch Cargo Pants
  'STICKER',     // Inkthreadable Core Vinyl Stickers
];

export function isInkthreadableSku(sku: string | null | undefined): boolean {
  if (!sku) return false;
  const upper = sku.toUpperCase().trim();
  return INKTHREADABLE_SKU_PREFIXES.some((prefix) => upper.startsWith(prefix));
}

async function sha1Hex(input: string): Promise<string> {
  const data = new TextEncoder().encode(input);
  const hashBuffer = await crypto.subtle.digest('SHA-1', data);
  return Array.from(new Uint8Array(hashBuffer))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

export async function submitOrderToInkthreadable(params: SubmitOrderParams) {
  const appId = (process.env.INKTHREADABLE_APP_ID || '').trim();
  const apiKey = (process.env.INKTHREADABLE_API_KEY || '').trim();

  console.log(`[Inkthreadable] Preparing Order ${params.orderId}...`);

  // Split items into Inkthreadable-compatible vs manual fulfillment
  const inkItems = params.items.filter((item) => isInkthreadableSku(item.sku));
  const manualItems = params.items.filter((item) => !isInkthreadableSku(item.sku));

  if (inkItems.length === 0) {
    console.log(`[Inkthreadable] Order ${params.orderId} contains only manual fulfillment items. Skipping Inkthreadable API.`);
    return {
      success: true,
      mode: 'manual_only',
      inkthreadableOrderId: null,
      manualItemsCount: manualItems.length,
      message: 'All items require manual fulfillment (notified via sales@swpamerch.uk).',
    };
  }

  // Handle mock mode if credentials are not yet set
  if (!appId || !apiKey || appId === 'test_inkthreadable_app_id') {
    console.log('[Inkthreadable DEV MODE] Order simulated successfully:', {
      orderId: params.orderId,
      items: inkItems.length,
      destination: `${params.shipping.city}, ${params.shipping.postcode}`,
    });
    return {
      success: true,
      mode: 'mock',
      inkthreadableOrderId: `INK-MOCK-${Date.now()}`,
      manualItemsCount: manualItems.length,
      message: 'Dev simulated Inkthreadable submission',
    };
  }

  const nameParts = params.shipping.fullName.trim().split(/\s+/);
  const firstName = nameParts[0] || 'Customer';
  const lastName = nameParts.slice(1).join(' ') || '-';

  // Map ISO country code cleanly for Inkthreadable
  const upperCountry = (params.shipping.countryCode || 'GB').trim().toUpperCase();
  const inkCountry =
    upperCountry === 'GB' || upperCountry === 'UK'
      ? 'United Kingdom'
      : upperCountry === 'US' || upperCountry === 'USA'
        ? 'United States'
        : params.shipping.countryCode;

  // Official Inkthreadable POST /api/orders.php JSON payload
  const payload = {
    brandName: 'SWPA Merch',
    external_id: params.orderId,
    ...(params.disableAutoPay ? { disableAutoPay: true } : {}),
    shipping_address: {
      firstName,
      lastName,
      address1: params.shipping.address1,
      address2: params.shipping.address2 || '',
      city: params.shipping.city,
      county: params.shipping.county || '',
      country: inkCountry,
      postcode: params.shipping.postcode,
      phone1: params.shipping.phone || '',
      email: params.shipping.email,
    },
    shipping: {
      shippingMethod: params.shippingMethod || 'recorded',
    },
    items: inkItems.map((item) => {
      const resolvedDesigns = item.designs || (item.handle ? PRODUCT_DESIGN_MAP[item.handle] : undefined);
      const printInstructions = item.handle ? PRINT_INSTRUCTIONS_MAP[item.handle] : undefined;
      // Match mockups structure to designs structure (include both front & back mockups when available!)
      let resolvedMockups: InkthreadableDesignEntry[] | { front?: string; back?: string } | undefined;
      if (Array.isArray(resolvedDesigns) && resolvedDesigns.length > 0) {
        const mockupList: InkthreadableDesignEntry[] = [];
        if (item.mockup) {
          mockupList.push({ title: resolvedDesigns[0].title, src: item.mockup });
        }
        if (item.backMockup && resolvedDesigns.length > 1) {
          mockupList.push({ title: resolvedDesigns[1].title, src: item.backMockup });
        }
        if (mockupList.length > 0) resolvedMockups = mockupList;
      } else if (item.mockup || item.backMockup) {
        resolvedMockups = {
          ...(item.mockup ? { front: item.mockup } : {}),
          ...(item.backMockup ? { back: item.backMockup } : {}),
        };
      }

      const defaultDescription =
        Array.isArray(resolvedDesigns) && resolvedDesigns.length > 1
          ? 'DECORATION: DOUBLE-SIDED PRINTING (FRONT + BACK, DTG/DTF — DO NOT EMBROIDER).'
          : 'DECORATION: PRINTING ONLY (DTG/DTF — DO NOT EMBROIDER).';

      return {
        pn: item.sku,
        quantity: item.quantity,
        ...(item.price ? { retailPrice: Number(item.price).toFixed(2) } : {}),
        description: printInstructions || defaultDescription,
        ...(resolvedDesigns ? { designs: resolvedDesigns } : {}),
        ...(resolvedMockups ? { mockups: resolvedMockups } : {}),
      };
    }),
  };

  const bodyString = JSON.stringify(payload);
  const signature = await sha1Hex(bodyString + apiKey);
  const url = `https://www.inkthreadable.co.uk/api/orders.php?AppId=${encodeURIComponent(appId)}&Signature=${signature}`;

  try {
    const res = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: bodyString,
    });

    const responseText = await res.text();
    let data: any;
    try {
      data = JSON.parse(responseText);
    } catch {
      data = { raw: responseText };
    }

    if (!res.ok || data?.error) {
      console.error('[Inkthreadable Error Response]', res.status, data);
      throw new Error(data?.error || data?.message || `Inkthreadable returned HTTP ${res.status}`);
    }

    return {
      success: true,
      mode: 'live',
      inkthreadableOrderId: data?.order?.id || data?.id || null,
      manualItemsCount: manualItems.length,
      data,
    };
  } catch (error: any) {
    console.error('[Inkthreadable API Exception]', error);
    return {
      success: false,
      mode: 'error',
      manualItemsCount: manualItems.length,
      error: error.message || 'Unknown network error connecting to Inkthreadable API',
    };
  }
}
