'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import GoogleReviewsBadge from '@/components/GoogleReviewsBadge';
import SizeGuideModal from '@/components/SizeGuideModal';

export default function Footer() {
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false);

  return (
    <footer className="bg-[#07080a] border-t border-white/10 text-[#c5c9cf] mt-14 text-xs font-sans">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
          <div className="space-y-2.5">
            <div className="flex items-center gap-2.5">
              <img
                src="/images/products/swpa-crest.webp"
                alt="SWPA Crest"
                width={28}
                height={28}
                loading="lazy"
                decoding="async"
                className="w-7 h-7 rounded-sm object-cover bg-black"
              />
              <span className="text-xl font-normal text-white uppercase font-bebas tracking-wider">
                SWPA Merch
              </span>
            </div>
            <p className="text-xs text-[#9ca3af] leading-relaxed max-w-xs">
              Official UK-printed apparel. Tracked UK &amp; USA delivery.
            </p>
            <a
              href="mailto:sales@swpamerch.uk"
              className="inline-block text-[11px] text-[#9ca3af] hover:text-white transition-colors"
            >
              sales@swpamerch.uk
            </a>
          </div>

          <div className="grid grid-cols-2 gap-x-4 gap-y-2 text-[11px] font-medium uppercase tracking-wider">
            <Link href="/collections/all" className="hover:text-white transition-colors">Shop All</Link>
            <Link href="/collections/mens" className="hover:text-white transition-colors">Men&apos;s</Link>
            <Link href="/collections/womens" className="hover:text-white transition-colors">Women&apos;s</Link>
            <Link href="/collections/kids" className="hover:text-white transition-colors">Kids &amp; Baby</Link>
            <Link href="/collections/hoodies" className="hover:text-white transition-colors">Hoodies</Link>
            <Link href="/collections/tees" className="hover:text-white transition-colors">Tees</Link>
            <Link href="/collections/bottoms" className="hover:text-white transition-colors">Bottoms</Link>
            <Link href="/collections/accessories" className="hover:text-white transition-colors">Accessories</Link>
          </div>

          <div className="space-y-2.5 text-[11px] font-medium uppercase tracking-wider">
            <div className="flex flex-col items-start gap-2">
              <button
                type="button"
                onClick={() => setSizeGuideOpen(true)}
                className="hover:text-white transition-colors uppercase"
              >
                Size Guide
              </button>
              <Link href="/return-policy" className="hover:text-white transition-colors">
                Returns Policy
              </Link>
              <Link href="/bulk-orders" className="hover:text-white transition-colors">
                Bulk Orders (10+)
              </Link>
              <Link href="/ambassadors" className="hover:text-white transition-colors">
                Ambassadors
              </Link>
            </div>
            <div className="pt-2">
              <GoogleReviewsBadge />
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-5 flex flex-col sm:flex-row items-center justify-between text-[11px] text-[#8f959d] gap-2">
          <p>© {new Date().getFullYear()} SWPA Merch</p>
          <p>
            Built by Jack at{' '}
            <a
              href="https://winclicks.uk"
              target="_blank"
              rel="noopener"
              className="text-[#c5c9cf] hover:text-white transition-colors"
            >
              Winclicks.uk
            </a>
          </p>
          <p className="uppercase tracking-[0.16em] text-[#c5c9cf]">Stand With Steel</p>
        </div>
      </div>

      <SizeGuideModal isOpen={sizeGuideOpen} onClose={() => setSizeGuideOpen(false)} />
    </footer>
  );
}
