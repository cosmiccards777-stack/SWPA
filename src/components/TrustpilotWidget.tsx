'use client';

import React, { useEffect, useRef } from 'react';

declare global {
  interface Window {
    Trustpilot?: {
      loadFromElement: (el: HTMLElement | null, forceReload?: boolean) => void;
    };
  }
}

export default function TrustpilotWidget() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const loadWidget = () => {
      if (typeof window !== 'undefined' && window.Trustpilot && ref.current) {
        window.Trustpilot.loadFromElement(ref.current, true);
      }
    };

    loadWidget();
    // Retry briefly if async Trustpilot bootstrap script finishes loading right after mount
    const timer = setTimeout(loadWidget, 1200);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div
      ref={ref}
      className="trustpilot-widget"
      data-locale="en-GB"
      data-template-id="56278e9abfbbba0bdcd568bc"
      data-businessunit-id="6b0cec2fe5a3fa106c06a35a"
      data-style-height="52px"
      data-style-width="100%"
      data-theme="dark"
    >
      <a
        href="https://uk.trustpilot.com/review/swpamerch.uk"
        target="_blank"
        rel="noopener noreferrer"
        className="text-xs text-[#c5c9cf] hover:text-white underline"
      >
        Review us on Trustpilot
      </a>
    </div>
  );
}
