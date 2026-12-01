'use client';

import { useEffect, useRef } from 'react';
import { GOOGLE_MERCHANT_ID } from './GoogleReviewsOptIn';

export default function GoogleReviewsBadge() {
  const containerRef = useRef<HTMLDivElement>(null);
  const renderedRef = useRef(false);

  useEffect(() => {
    if (renderedRef.current) return;

    const renderBadge = () => {
      if (renderedRef.current || !containerRef.current || !window.gapi) return;
      renderedRef.current = true;
      window.gapi.load('ratingbadge', () => {
        if (!containerRef.current) return;
        window.gapi?.ratingbadge?.render(containerRef.current, {
          merchant_id: GOOGLE_MERCHANT_ID,
          position: 'INLINE',
        });
      });
    };

    if (window.gapi) {
      renderBadge();
      return;
    }

    const existing = document.querySelector<HTMLScriptElement>(
      'script[src*="apis.google.com/js/platform.js"]'
    );
    if (existing) {
      existing.addEventListener('load', renderBadge, { once: true });
      return;
    }

    const script = document.createElement('script');
    script.src = 'https://apis.google.com/js/platform.js';
    script.async = true;
    script.defer = true;
    script.addEventListener('load', renderBadge, { once: true });
    document.head.appendChild(script);
  }, []);

  return (
    <div className="inline-flex flex-col items-start gap-1">
      <div ref={containerRef} className="min-h-[40px]" />
    </div>
  );
}
