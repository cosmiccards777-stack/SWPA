'use client';

import { useEffect, useRef } from 'react';

export const GOOGLE_MERCHANT_ID = 5922583850;

declare global {
  interface Window {
    gapi?: {
      load: (module: string, callback: () => void) => void;
      surveyoptin?: {
        render: (config: {
          merchant_id: number;
          order_id: string;
          email: string;
          delivery_country: string;
          estimated_delivery_date: string;
          products?: Array<{ gtin: string }>;
        }) => void;
      };
      ratingbadge?: {
        render: (
          container: HTMLElement,
          config: { merchant_id: number; position?: 'BOTTOM_RIGHT' | 'BOTTOM_LEFT' | 'INLINE' }
        ) => void;
      };
    };
    renderOptIn?: () => void;
  }
}

interface GoogleReviewsOptInProps {
  orderId: string;
  email: string;
  deliveryCountry?: string;
}

function getEstimatedDeliveryDate(countryCode: string): string {
  // UK: ~5 calendar days (print + Royal Mail 24); US: ~10 calendar days (print + international tracked)
  const days = countryCode === 'US' ? 10 : 5;
  const target = new Date(Date.now() + days * 24 * 60 * 60 * 1000);
  return target.toISOString().slice(0, 10); // YYYY-MM-DD
}

export default function GoogleReviewsOptIn({
  orderId,
  email,
  deliveryCountry = 'GB',
}: GoogleReviewsOptInProps) {
  const renderedRef = useRef(false);

  useEffect(() => {
    if (renderedRef.current || !orderId || !email) return;
    renderedRef.current = true;

    const country = deliveryCountry.toUpperCase() === 'US' ? 'US' : 'GB';
    const estimatedDeliveryDate = getEstimatedDeliveryDate(country);

    const triggerOptIn = () => {
      if (!window.gapi) return;
      window.gapi.load('surveyoptin', () => {
        window.gapi?.surveyoptin?.render({
          merchant_id: GOOGLE_MERCHANT_ID,
          order_id: orderId,
          email,
          delivery_country: country,
          estimated_delivery_date: estimatedDeliveryDate,
        });
      });
    };

    window.renderOptIn = triggerOptIn;

    if (window.gapi) {
      triggerOptIn();
      return;
    }

    const existing = document.querySelector<HTMLScriptElement>(
      'script[src*="apis.google.com/js/platform.js"]'
    );
    if (existing) {
      existing.addEventListener('load', triggerOptIn, { once: true });
      return;
    }

    const script = document.createElement('script');
    script.src = 'https://apis.google.com/js/platform.js?onload=renderOptIn';
    script.async = true;
    script.defer = true;
    document.head.appendChild(script);
  }, [orderId, email, deliveryCountry]);

  return null;
}
