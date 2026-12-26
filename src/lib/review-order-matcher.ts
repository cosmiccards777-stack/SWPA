import { PRODUCTS, Product } from '@/data/products';
import { PRODUCT_DESIGN_MAP } from '@/lib/inkthreadable';
import type { GoogleReviewItem, MatchedReviewProduct } from '@/data/reviews';

async function sha1Hex(input: string): Promise<string> {
  const data = new TextEncoder().encode(input);
  const hashBuffer = await crypto.subtle.digest('SHA-1', data);
  return Array.from(new Uint8Array(hashBuffer))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

function cleanTokens(raw: string): string[] {
  return String(raw || '')
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .split(/\s+/)
    .filter(Boolean);
}

/**
 * Matches a public Google reviewer name (e.g. "Deano Burgess", "Kev stroud", "Jason Reynolds")
 * against an Inkthreadable shipping name + optional city/county ("Kevin ... in Stroud").
 */
function firstNamesMatch(rFirst: string, bFirst: string): boolean {
  if (!rFirst || !bFirst) return false;
  if (rFirst === bFirst) return true;
  if (rFirst.length >= 3 && bFirst.length >= 3) {
    if (rFirst.startsWith(bFirst) || bFirst.startsWith(rFirst)) return true;
    if (rFirst.slice(0, 3) === bFirst.slice(0, 3)) return true;
  }
  return false;
}

function namesMatch(reviewerName: string, buyerName: string, buyerLocation = ''): boolean {
  const r = cleanTokens(reviewerName);
  const b = cleanTokens(buyerName);
  if (r.length < 2 || b.length < 1) return false;

  const rFirst = r[0];
  const rLast = r[r.length - 1];
  const bFirst = b[0];
  const bLast = b.length >= 2 ? b[b.length - 1] : '';

  if (bLast && rLast === bLast && firstNamesMatch(rFirst, bFirst)) {
    return true;
  }

  // Fallback for Google handles like "Kev stroud" (first name + UK town/county)
  const locTokens = cleanTokens(buyerLocation);
  if (rLast.length >= 4 && locTokens.includes(rLast) && firstNamesMatch(rFirst, bFirst)) {
    return true;
  }

  return false;
}

function extractUrlStrings(val: unknown): string[] {
  const urls: string[] = [];
  if (!val) return urls;
  if (typeof val === 'string') {
    if (val.includes('http') || val.includes('/')) urls.push(val);
    return urls;
  }
  if (Array.isArray(val)) {
    for (const entry of val) {
      if (typeof entry === 'string') urls.push(entry);
      else if (entry && typeof entry === 'object') {
        const src = (entry as any).src || (entry as any).url || (entry as any).file;
        if (typeof src === 'string') urls.push(src);
      }
    }
    return urls;
  }
  if (typeof val === 'object') {
    for (const v of Object.values(val as Record<string, unknown>)) {
      if (typeof v === 'string') urls.push(v);
    }
  }
  return urls;
}

function basename(url: string): string {
  const clean = url.split('?')[0].split('#')[0];
  const parts = clean.split('/');
  return (parts[parts.length - 1] || '').toLowerCase();
}

// Build reverse lookup maps once per isolate
const DESIGN_FILE_TO_HANDLES = new Map<string, string[]>();
for (const [handle, spec] of Object.entries(PRODUCT_DESIGN_MAP)) {
  const urls = extractUrlStrings(spec);
  for (const u of urls) {
    const file = basename(u);
    if (!file) continue;
    const list = DESIGN_FILE_TO_HANDLES.get(file) || [];
    if (!list.includes(handle)) list.push(handle);
    DESIGN_FILE_TO_HANDLES.set(file, list);
  }
}

function resolveProductFromInkItem(item: any): Product | null {
  const pn = String(item?.pn || item?.sku || '').trim().toUpperCase();
  const designUrls = [
    ...extractUrlStrings(item?.designs),
    ...extractUrlStrings(item?.mockups),
    ...extractUrlStrings(item?.design),
    ...extractUrlStrings(item?.mockup),
  ];
  const designFiles = designUrls.map(basename).filter(Boolean);

  // 1. Direct exact mockup filename match against live PRODUCTS images (most specific)
  for (const f of designFiles) {
    const stem = f.replace(/\.(png|webp|jpg|jpeg)$/i, '');
    if (stem.length < 5) continue;
    const hit = PRODUCTS.find((p) => {
      const allImgs = [p.featuredImage, ...(p.images || []).map((i) => i.src)].filter(Boolean);
      return allImgs.some((src) => basename(src).replace(/\.(png|webp|jpg|jpeg)$/i, '') === stem);
    });
    if (hit) return hit;
  }

  // 2. Match Inkthreadable print design filename against PRODUCT_DESIGN_MAP + optional SKU filter
  const candidateHandles: string[] = [];
  for (const f of designFiles) {
    const handles = DESIGN_FILE_TO_HANDLES.get(f);
    if (handles) {
      for (const h of handles) {
        if (!candidateHandles.includes(h)) candidateHandles.push(h);
      }
    }
  }
  if (candidateHandles.length > 0) {
    const candidateProducts = candidateHandles
      .map((h) => PRODUCTS.find((p) => p.handle === h))
      .filter((p): p is Product => Boolean(p));

    if (candidateProducts.length === 1) return candidateProducts[0];
    if (pn && candidateProducts.length > 1) {
      const skuMatched = candidateProducts.find((p) =>
        p.variants.some((v) => String(v.sku || '').toUpperCase() === pn)
      );
      if (skuMatched) return skuMatched;
      const prefix = pn.split('-')[0];
      const prefixMatched = candidateProducts.find((p) =>
        p.variants.some((v) => String(v.sku || '').toUpperCase().startsWith(prefix))
      );
      if (prefixMatched) return prefixMatched;
    }
    if (candidateProducts[0]) return candidateProducts[0];
  }

  // 3. Exact variant SKU match (returns unambiguous match if only 1 product uses that exact SKU)
  if (pn) {
    const exactSkuProducts = PRODUCTS.filter((p) =>
      p.variants.some((v) => String(v.sku || '').toUpperCase() === pn)
    );
    if (exactSkuProducts.length === 1) return exactSkuProducts[0];

    // If multiple products share blank SKU (e.g. JH001), try matching item title/description hints
    const desc = String(item?.description || item?.name || '').toLowerCase();
    if (exactSkuProducts.length > 1 && desc) {
      const descHit = exactSkuProducts.find(
        (p) =>
          desc.includes(p.handle.replace(/-/g, ' ')) ||
          (desc.includes('defund') && p.handle.includes('defund')) ||
          (desc.includes('dover') && p.handle.includes('dover')) ||
          (desc.includes('lioness') && p.handle.includes('lioness')) ||
          (desc.includes('night patrol') && p.handle.includes('night-patrol'))
      );
      if (descHit) return descHit;
    }
    if (exactSkuProducts[0]) return exactSkuProducts[0];
  }

  return null;
}

/**
 * Scrubs live Inkthreadable orders server-side (read-only) and pairs each public Google
 * reviewer with the exact SWPA product(s) they purchased. Never exposes any PII.
 */
export async function enrichReviewsWithOrderedProducts(
  reviews: GoogleReviewItem[]
): Promise<GoogleReviewItem[]> {
  const appId = (process.env.INKTHREADABLE_APP_ID || '').trim();
  const apiKey = (process.env.INKTHREADABLE_API_KEY || '').trim();

  if (!appId || !apiKey || appId === 'test_inkthreadable_app_id' || reviews.length === 0) {
    return reviews;
  }

  try {
    const queryStr = `AppId=${encodeURIComponent(appId)}&limit=100&format=json`;
    const signature = await sha1Hex(queryStr + apiKey);
    const url = `https://www.inkthreadable.co.uk/api/orders.php?${queryStr}&Signature=${signature}`;

    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 5000);
    let res: Response;
    try {
      res = await fetch(url, {
        method: 'GET',
        cache: 'no-store',
        headers: {
          Accept: 'application/json',
          'User-Agent': 'SWPAMerch-Reviews/1.0 (+https://swpamerch.uk)',
        },
        signal: controller.signal,
      });
    } finally {
      clearTimeout(timer);
    }

    if (!res.ok) return reviews;
    const data: any = await res.json();
    const rawOrders: any[] = Array.isArray(data?.orders) ? data.orders : [];

    // Pre-extract buyer name + city/county + resolved products per non-test SWPA order
    const orderRecords: { buyerName: string; buyerLocation: string; products: MatchedReviewProduct[] }[] = [];
    for (const entry of rawOrders) {
      const o = entry?.order || entry;
      if (!o || String(o?.deleted).toLowerCase() === 'true') continue;
      const ext = String(o?.external_id || o?.externalId || '').trim().toUpperCase();
      if (ext.includes('DRYRUN') || ext.includes('-TEST-')) continue;

      const addr = o?.shipping_address || o?.shippingAddress || {};
      const buyerName =
        [addr?.firstName || addr?.first_name, addr?.lastName || addr?.last_name]
          .filter(Boolean)
          .join(' ') ||
        String(addr?.name || '').trim();
      const buyerLocation = [addr?.city, addr?.county].filter(Boolean).join(' ');
      if (!buyerName) continue;

      const items = Array.isArray(o?.items) ? o.items.map((it: any) => it?.item || it) : [];
      const products: MatchedReviewProduct[] = [];
      for (const it of items) {
        const prod = resolveProductFromInkItem(it);
        if (prod && !products.some((p) => p.handle === prod.handle)) {
          products.push({
            handle: prod.handle,
            title: prod.title,
            image: prod.featuredImage,
            price: prod.startingPrice,
          });
        }
      }
      if (products.length > 0) {
        orderRecords.push({ buyerName, buyerLocation, products });
      }
    }

    return reviews.map((rev) => {
      const matchedMap = new Map<string, MatchedReviewProduct>();
      for (const p of rev.matchedProducts || []) {
        matchedMap.set(p.handle, p);
      }
      for (const rec of orderRecords) {
        if (namesMatch(rev.authorName, rec.buyerName, rec.buyerLocation)) {
          for (const p of rec.products) {
            if (!matchedMap.has(p.handle)) matchedMap.set(p.handle, p);
          }
        }
      }
      const matchedProducts = Array.from(matchedMap.values());
      if (matchedProducts.length === 0) return rev;

      const primary = matchedProducts[0];
      return {
        ...rev,
        productHandle: rev.productHandle || primary.handle,
        productTitle: rev.productTitle || primary.title,
        productImage: rev.productImage || primary.image,
        matchedProducts,
      };
    });
  } catch (err) {
    console.warn('[Review Order Matcher Skipped]', err);
    return reviews;
  }
}
