import { NextResponse, type NextRequest } from 'next/server';

const CANONICAL_ORIGIN = 'https://swpamerch.uk';
const WWW_HOST = 'www.swpamerch.uk';

/**
 * Permanent 301 redirects for retired/deleted product & collection URLs reported in GSC
 * and removed from the live catalogue (plus legacy Shopify/feed aliases).
 */
const REDIRECT_MAP: Record<string, string> = {
  // Retired products from original Shopify catalogue
  '/products/swpa-logo-joggers': '/collections/bottoms',
  '/products/swpa-embroidered-cuffed-joggers': '/collections/bottoms',
  '/products/swpa-womens-embroidered-polo-shirt-black-pink': '/collections/womens',
  '/products/swpa-womens-embroidered-polo-shirt': '/collections/womens',
  '/products/swpa-mini-patriot-sew-on-patch-8cm': '/collections/accessories',
  '/products/swpa-mini-patriot-pin-badge-32mm': '/collections/accessories',
  '/products/swpa-pin-badge-30mm': '/collections/accessories',
  '/products/sw-patriots-women-sew-on-patch-8cm': '/collections/womens',
  '/products/sw-patriots-women-pin-badge-32mm': '/collections/accessories',
  '/products/stop-the-boats-pin-badge-32mm': '/collections/accessories',
  '/products/stop-the-boats-sew-on-patch-8cm': '/collections/accessories',
  '/products/swpa-classic-crest-sew-on-patch-8cm': '/collections/accessories',
  '/products/awdis-sweatshirt-7033-7186': '/collections/hoodies',
  '/products/awdis-sweatshirt-7033-7185': '/collections/hoodies',

  // Removed historical / test / bundle SKUs
  '/products/swpa-dover-400-replacement': '/products/swpa-dover-400-exclusive-hoodie',
  '/products/swpa-test-mug': '/collections/accessories',
  '/products/2xl-bundle': '/collections/all',
  '/products/3xl-bundle': '/collections/all',
  '/products/large-bundle': '/collections/all',
  '/products/medium-bundle': '/collections/all',

  // Retired / alternate collection slugs & index roots
  '/collections/sweatshirts': '/collections/hoodies',
  '/collections/sweatshirt': '/collections/hoodies',
  '/collections/patches': '/collections/accessories',
  '/collections/badges': '/collections/accessories',
  '/collections/pin-badges': '/collections/accessories',
  '/collections/stickers': '/collections/accessories',
  '/collections/mugs': '/collections/accessories',
  '/collections/snoods': '/collections/accessories',
  '/collections/caps': '/collections/accessories',
  '/collections/polo-shirts': '/collections/tees',
  '/collections/polos': '/collections/tees',
  '/collections/frontpage': '/collections/all',
  '/collections': '/collections/all',
  '/products': '/collections/all',
  '/mens': '/collections/mens',
  '/womens': '/collections/womens',
  '/hoodies': '/collections/hoodies',

  // Alternate Merchant Center feed path
  '/feeds/google-merchant.xml': '/google-merchant-feed.xml',
};

function isNoindexPath(pathname: string): boolean {
  const lower = pathname.toLowerCase();
  return (
    lower === '/checkout' ||
    lower.startsWith('/checkout/') ||
    lower === '/cart' ||
    lower.startsWith('/cart/') ||
    lower === '/api' ||
    lower.startsWith('/api/') ||
    lower === '/admin' ||
    lower.startsWith('/admin/') ||
    lower === '/order-success' ||
    lower.startsWith('/order-success/')
  );
}

export function middleware(req: NextRequest) {
  const { pathname, search } = req.nextUrl;
  const hostHeader = (req.headers.get('host') || req.nextUrl.hostname || '')
    .toLowerCase()
    .split(':')[0];
  const isWww = hostHeader === WWW_HOST;

  const normalizedPath = pathname.length > 1 ? pathname.toLowerCase().replace(/\/+$/, '') : '/';
  const isApiPath = normalizedPath === '/api' || normalizedPath.startsWith('/api/');
  const redirectTarget = REDIRECT_MAP[normalizedPath];

  // Collapse www -> apex AND any retired slug redirect into a single 301 hop,
  // while skipping /api/ paths so payment & fulfilment webhooks are never redirected.
  if ((isWww && !isApiPath) || redirectTarget) {
    const base = isWww ? CANONICAL_ORIGIN : req.nextUrl.origin;
    const destination = new URL(`${redirectTarget || pathname}${search}`, base);
    const res = NextResponse.redirect(destination, 301);
    if (isNoindexPath(destination.pathname)) {
      res.headers.set('X-Robots-Tag', 'noindex, nofollow');
    }
    return res;
  }

  const res = NextResponse.next();
  if (isNoindexPath(pathname)) {
    res.headers.set('X-Robots-Tag', 'noindex, nofollow');
  }
  return res;
}

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|images/|favicon\\.ico$|icon\\.png$|icon\\.jpg$|apple-icon\\.png$).*)',
  ],
};
