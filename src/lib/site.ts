export const SITE_URL = 'https://swpamerch.uk';
export const SITE_NAME = 'SWPA Merch';
export const OG_IMAGE = `${SITE_URL}/images/og-store-banner.jpg`;
export const CREST_IMAGE = '/images/products/swpa-crest.webp';

const JPG_FALLBACK_STEMS = new Set([
  'mens-cargo-black',
  'mug-classic-crest',
  'mug-one-nation',
  'mug-womens-lioness',
  'swpa-snood-black',
  'womens-cargo-black',
  'womens-cargo-calm-pink',
  'womens-cargo-ceil-blue',
  'swpa-crest',
]);

/** Convert local `.webp` path to email/Stripe-safe `.jpg` or `.png` raster fallback URL. */
export function rasterFallbackUrl(src?: string | null): string {
  if (!src) return OG_IMAGE;
  let cleaned = src;
  if (/\.webp(\?.*)?$/i.test(cleaned)) {
    const base = cleaned.split('?')[0].split('/').pop() || '';
    const stem = base.replace(/\.webp$/i, '');
    const ext = JPG_FALLBACK_STEMS.has(stem) ? '.jpg' : '.png';
    cleaned = cleaned.replace(/\.webp(\?.*)?$/i, ext);
  }
  if (cleaned.startsWith('http://') || cleaned.startsWith('https://')) return cleaned;
  return `${SITE_URL}${cleaned.startsWith('/') ? '' : '/'}${cleaned}`;
}

/** Turn a site-relative image path into an absolute URL (needed for OG tags & JSON-LD). */
export function absoluteUrl(src?: string | null): string {
  if (!src) return OG_IMAGE;
  if (src.startsWith('http')) return src;
  return `${SITE_URL}${src.startsWith('/') ? '' : '/'}${src}`;
}

/** Safely serialise JSON-LD for a <script> tag (prevents `</script>` injection). */
export function jsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}
