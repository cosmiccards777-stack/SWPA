'use client';

import { useEffect, useRef, useState } from 'react';
import { GOOGLE_MERCHANT_ID } from './GoogleReviewsOptIn';

/**
 * Lazy-loads the Google Customer Reviews rating badge only once scrolled near the viewport
 * so third-party platform.js never competes with initial mobile page load / LCP.
 */
export default function GoogleReviewsBadge() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const renderedRef = useRef(false);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = wrapperRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setInView(true);
      return;
    }
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setInView(true);
          obs.disconnect();
        }
      },
      { rootMargin: '250px' }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    if (!inView || renderedRef.current) return;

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
  }, [inView]);

  return (
    <div ref={wrapperRef} className="inline-flex flex-col items-start gap-1 min-h-[44px]">
      <div ref={containerRef} className="min-h-[40px]" />
    </div>
  );
}
