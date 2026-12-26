'use client';

import { useEffect } from 'react';
import { lookupPromoCode } from '@/lib/promos';

const LEGACY_HASH_MAP: Record<string, string> = {
  mens: '/collections/mens',
  "men's": '/collections/mens',
  womens: '/collections/womens',
  "women's": '/collections/womens',
  hoodies: '/collections/hoodies',
  hoodie: '/collections/hoodies',
  tees: '/collections/tees',
  't-shirts': '/collections/tees',
  't-shirt': '/collections/tees',
  sweatshirts: '/collections/hoodies',
  sweatshirt: '/collections/hoodies',
  joggers: '/collections/bottoms',
  jogger: '/collections/bottoms',
  cargo: '/collections/bottoms',
  'cargo-trousers': '/collections/bottoms',
  'cargo-joggers': '/collections/bottoms',
  bottoms: '/collections/bottoms',
  accessories: '/collections/accessories',
  all: '/collections/all',
};

/**
 * Captures ?ref=NAME and ?code=VIPDROP14 from ambassador / email links,
 * stores them safely in localStorage so they auto-apply at /checkout,
 * and handles legacy homepage hash bookmarks without a render-blocking inline script.
 */
export default function ReferralCapture() {
  useEffect(() => {
    try {
      if (window.location.pathname === '/' && window.location.hash) {
        const h = window.location.hash.toLowerCase().replace('#', '');
        if (LEGACY_HASH_MAP[h]) {
          window.location.replace(LEGACY_HASH_MAP[h]);
          return;
        }
      }

      const params = new URLSearchParams(window.location.search);
      const ref = params.get('ref');
      const code = params.get('code') || params.get('promo');
      let changed = false;

      if (ref && ref.trim()) {
        const cleanRef = ref.trim().slice(0, 40);
        localStorage.setItem('swpa_ref', cleanRef);
        changed = true;
        if (lookupPromoCode(cleanRef)) {
          localStorage.setItem('swpa_promo_code', cleanRef.toUpperCase());
        }
      }

      if (code && lookupPromoCode(code)) {
        localStorage.setItem('swpa_promo_code', code.trim().toUpperCase());
        changed = true;
      }

      if (changed) {
        window.dispatchEvent(new Event('swpa:promo-updated'));
      }
    } catch {}
  }, []);

  return null;
}
