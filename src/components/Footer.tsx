'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ShieldCheck, Truck, Lock, Mail, Ruler } from 'lucide-react';
import GoogleReviewsBadge from '@/components/GoogleReviewsBadge';
import SizeGuideModal from '@/components/SizeGuideModal';

export default function Footer() {
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false);

  return (
    <footer className="bg-[#0b0c0e] border-t border-white/10 text-[#ffffff] mt-16 text-xs">
      {/* Top trust strip */}
      <div className="border-b border-white/10 py-6 px-4">
        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-6 text-center sm:text-left">
          <div className="flex items-center justify-center sm:justify-start gap-3">
            <Truck className="w-6 h-6 text-white flex-shrink-0" />
            <div>
              <div className="text-white font-bold uppercase text-xs font-sans">Free Delivery Over £60 (UK Only)</div>
              <div className="text-[11px] text-[#c5c9cf]">
                £4.99 UK under £60 • Tracked Royal Mail UK &amp; USA delivery
              </div>
            </div>
          </div>
          <div className="flex items-center justify-center sm:justify-start gap-3">
            <ShieldCheck className="w-6 h-6 text-emerald-400 flex-shrink-0" />
            <div>
              <div className="text-white font-bold uppercase text-xs font-sans">30-Day Returns &amp; Stripe Security</div>
              <div className="text-[11px] text-[#c5c9cf]">
                Apple Pay, Google Pay &amp; all UK cards — £0 restocking fees
              </div>
            </div>
          </div>
          <div className="flex items-center justify-center sm:justify-start gap-3">
            <Lock className="w-6 h-6 text-white flex-shrink-0" />
            <div>
              <div className="text-white font-bold uppercase text-xs font-sans">Official SWPA Merchandise</div>
              <div className="text-[11px] text-[#c5c9cf]">Authentic South West Patriots Alliance UK apparel</div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 mb-8">
          {/* Col 1 */}
          <div className="space-y-3">
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded border-2 border-[#555b64] overflow-hidden bg-black p-0.5">
                <img
                  src="/images/products/swpa-crest.webp"
                  alt="SWPA Crest"
                  width={40}
                  height={40}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover"
                />
              </div>
              <span className="text-2xl font-normal text-white uppercase font-bebas tracking-wider">
                SWPA Merch
              </span>
            </div>
            <p className="text-[#d1d5db] text-xs leading-relaxed max-w-xs font-medium">
              Heavyweight UK-printed apparel and supporters gear featuring the official SWPA crest. Stand with steel.
            </p>
            <div className="flex items-center gap-2 text-[11px] text-[#c5c9cf] pt-1">
              <Mail className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
              <a href="mailto:sales@swpamerch.uk" className="hover:text-white underline underline-offset-2">
                sales@swpamerch.uk
              </a>
              <span className="text-[#a3aab4]">· 24-hr UK reply</span>
            </div>
          </div>

          {/* Col 2 */}
          <div>
            <h4 className="text-white font-normal uppercase tracking-wider mb-3 text-2xl font-bebas">
              COLLECTIONS &amp; GUIDES
            </h4>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2 text-xs font-semibold uppercase font-sans">
              <li>
                <Link href="/collections/all" className="hover:text-[#d71920] transition-colors">
                  Shop All
                </Link>
              </li>
              <li>
                <Link href="/collections/mens" className="hover:text-[#d71920] transition-colors">
                  Men&apos;s
                </Link>
              </li>
              <li>
                <Link href="/collections/womens" className="hover:text-[#d71920] transition-colors">
                  Women&apos;s
                </Link>
              </li>
              <li>
                <Link href="/collections/kids" className="hover:text-[#d71920] transition-colors text-sky-300">
                  Kids &amp; Baby
                </Link>
              </li>
              <li>
                <Link href="/collections/tees" className="hover:text-[#d71920] transition-colors">
                  Tees &amp; Polos
                </Link>
              </li>
              <li>
                <Link href="/collections/hoodies" className="hover:text-[#d71920] transition-colors">
                  Hoodies
                </Link>
              </li>
              <li>
                <Link href="/collections/bottoms" className="hover:text-[#d71920] transition-colors">
                  Joggers &amp; Cargo
                </Link>
              </li>
              <li>
                <Link href="/collections/accessories" className="hover:text-[#d71920] transition-colors">
                  Accessories
                </Link>
              </li>
              <li className="col-span-2 pt-1">
                <button
                  type="button"
                  onClick={() => setSizeGuideOpen(true)}
                  className="inline-flex items-center gap-1.5 hover:text-amber-300 transition-colors text-[#d1d5db] uppercase"
                >
                  <Ruler className="w-3.5 h-3.5" />
                  <span>UK Size Guide (XS–5XL)</span>
                </button>
              </li>
              <li className="col-span-2">
                <Link href="/bulk-orders" className="hover:text-[#d71920] transition-colors text-emerald-400">
                  Group &amp; Bulk Orders (10+)
                </Link>
              </li>
              <li className="col-span-2">
                <Link href="/ambassadors" className="hover:text-[#d71920] transition-colors text-[#ffc439]">
                  Become an Ambassador (Earn 10%)
                </Link>
              </li>
              <li className="col-span-2">
                <Link href="/return-policy" className="hover:text-[#d71920] transition-colors text-[#d1d5db]">
                  30-Day Returns &amp; Refund Policy
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3 */}
          <div>
            <h4 className="text-white font-normal uppercase tracking-wider mb-3 text-2xl font-bebas">
              PAYMENT &amp; FULFILLMENT
            </h4>
            <p className="text-xs text-[#d1d5db] font-medium mb-3 leading-relaxed font-sans">
              Payments are processed securely via Stripe (Visa, Mastercard, Amex, Apple Pay &amp; Google Pay — no account required). Every order is UK-printed on heavyweight garments with tracked UK &amp; USA delivery. Dye-sublimation snoods take 5 working days and dispatch separately at no extra postage cost.
            </p>
            <div className="inline-flex flex-wrap items-center gap-1.5 bg-[#181a1b] border border-white/15 px-3 py-2 rounded text-[11px] text-white font-bold">
              <span className="text-emerald-400 font-black tracking-wide">Stripe</span>
              <span className="px-1.5 py-0.5 rounded bg-white text-[#1a1f71] text-[9px] font-black">VISA</span>
              <span className="px-1.5 py-0.5 rounded bg-white text-[#eb001b] text-[9px] font-black">MC</span>
              <span className="px-1.5 py-0.5 rounded bg-white text-[#016fd0] text-[9px] font-black">AMEX</span>
              <span className="px-1.5 py-0.5 rounded bg-white text-black text-[9px] font-black">Apple Pay</span>
              <span className="px-1.5 py-0.5 rounded bg-white text-black text-[9px] font-black">G Pay</span>
            </div>
            <div className="mt-4 pt-3 border-t border-white/10">
              <GoogleReviewsBadge />
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-[#c5c9cf] font-semibold gap-2 font-sans">
          <p>© {new Date().getFullYear()} SWPA Merch. All Rights Reserved.</p>
          <p className="text-[11px] font-medium text-[#a3aab4]">
            Built by Jack at{' '}
            <a
              href="https://winclicks.uk"
              target="_blank"
              rel="noopener"
              className="text-[#c5c9cf] hover:text-white transition-colors underline decoration-[#4b5563] underline-offset-2"
            >
              Winclicks.uk
            </a>
          </p>
          <p className="uppercase tracking-widest text-white font-bold">Stand with steel.</p>
        </div>
      </div>

      <SizeGuideModal isOpen={sizeGuideOpen} onClose={() => setSizeGuideOpen(false)} />
    </footer>
  );
}
