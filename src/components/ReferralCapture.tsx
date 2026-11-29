'use client';

import { useEffect } from 'react';
import { lookupPromoCode } from '@/lib/promos';

/**
 * Captures ?ref=NAME and ?code=STEEL10 from shared ambassador / email links
 * and stores them safely in localStorage so they auto-apply at /checkout.
 */
export default function ReferralCapture() {
  useEffect(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const ref = params.get('ref');
      const code = params.get('code') || params.get('promo');

      if (ref && ref.trim()) {
        const cleanRef = ref.trim().slice(0, 40);
        localStorage.setItem('swpa_ref', cleanRef);
        // If the ref itself is also a registered promo code (e.g. ?ref=MIKE10), auto-apply it too!
        if (lookupPromoCode(cleanRef)) {
          localStorage.setItem('swpa_promo_code', cleanRef.toUpperCase());
        }
      }

      if (code && lookupPromoCode(code)) {
        localStorage.setItem('swpa_promo_code', code.trim().toUpperCase());
      }
    } catch {}
  }, []);

  return null;
}
