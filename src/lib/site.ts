export const SITE_URL = 'https://swpamerch.uk';
export const SITE_NAME = 'SWPA Merch';
export const OG_IMAGE =
  'https://cdn.shopify.com/s/files/1/1020/0249/1776/files/swpa-crest.jpg?v=1789637394&width=1200';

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
