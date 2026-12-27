'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ShoppingBag, Menu, X, Search, ArrowRight } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { NAV_SLUGS, getCollection } from '@/data/collections';
import { PRODUCT_SUMMARIES } from '@/data/product-summaries';
import { isHolidayScheduleActive } from '@/lib/store-status';
import HolidayCountdownBanner from '@/components/HolidayCountdownBanner';

const NAV_ITEMS = [
  { label: 'Home', href: '/' },
  ...NAV_SLUGS.map((slug) => ({ label: getCollection(slug)!.navLabel, href: `/collections/${slug}` })),
];

export default function Header() {
  const { totalItems, setIsDrawerOpen } = useCart();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState('');
  const searchInputRef = useRef<HTMLInputElement>(null);
  const pathname = usePathname();
  const holidayActive = isHolidayScheduleActive();

  useEffect(() => {
    setMobileMenuOpen(false);
    setSearchOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!searchOpen) return;
    setTimeout(() => searchInputRef.current?.focus(), 40);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSearchOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [searchOpen]);

  useEffect(() => {
    try {
      const q = new URLSearchParams(window.location.search).get('q');
      if (q && q.trim()) {
        setQuery(q.trim());
        setSearchOpen(true);
      }
    } catch {}
  }, []);

  const searchResults = useMemo(() => {
    const clean = query.trim().toLowerCase();
    if (!clean) return PRODUCT_SUMMARIES.slice(0, 6);
    return PRODUCT_SUMMARIES.filter(
      (p) =>
        p.title.toLowerCase().includes(clean) ||
        p.product_type.toLowerCase().includes(clean) ||
        p.handle.toLowerCase().includes(clean)
    ).slice(0, 8);
  }, [query]);

  const isActive = (href: string) => (href === '/' ? pathname === '/' : pathname.startsWith(href));

  return (
    <>
      <header className="sticky top-0 z-40 w-full bg-[#07080a]/95 backdrop-blur-md border-b border-white/10">
        {/* Only ONE slim announcement bar ever shows at a time */}
        {holidayActive ? (
          <HolidayCountdownBanner />
        ) : (
          <div className="bg-[#0e1014] border-b border-white/5 px-3 py-1.5 text-center">
            <p className="text-[10px] font-medium tracking-[0.14em] uppercase text-[#c5c9cf] font-sans">
              Free UK Delivery Over £60 · Tracked UK &amp; USA Shipping
            </p>
          </div>
        )}

        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-14 sm:h-16">
            <div className="flex items-center gap-3 sm:gap-8">
              <button
                type="button"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="lg:hidden text-white hover:text-gray-300 min-w-[44px] min-h-[44px] -ml-2 flex items-center justify-center rounded-lg"
                aria-label="Toggle menu"
                aria-expanded={mobileMenuOpen}
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>

              <Link href="/" className="flex items-center gap-2.5 py-1">
                <img
                  src="/images/products/swpa-crest.webp"
                  alt="SWPA Merch"
                  width={26}
                  height={26}
                  className="w-6 h-6 rounded-sm object-cover bg-black shrink-0"
                />
                <span className="text-xl sm:text-2xl font-normal tracking-[0.1em] text-white uppercase font-bebas leading-none">
                  SWPA MERCH
                </span>
              </Link>

              <nav className="hidden lg:flex items-center gap-6 text-[11px] font-medium tracking-[0.12em] font-sans uppercase">
                {NAV_ITEMS.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`py-1 transition-colors whitespace-nowrap ${
                      isActive(item.href) ? 'text-white' : 'text-[#9ca3af] hover:text-white'
                    }`}
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>
            </div>

            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => setSearchOpen(true)}
                className="min-w-[44px] min-h-[44px] rounded-lg text-[#d1d5db] hover:text-white transition-colors flex items-center justify-center"
                aria-label="Search store"
              >
                <Search className="w-[18px] h-[18px]" />
              </button>

              <button
                type="button"
                onClick={() => setIsDrawerOpen(true)}
                className="relative min-w-[44px] min-h-[44px] -mr-2 rounded-lg text-white hover:text-gray-300 transition-colors flex items-center justify-center"
                aria-label="View cart"
              >
                <ShoppingBag className="w-[18px] h-[18px]" />
                {totalItems > 0 && (
                  <span className="absolute top-2 right-1.5 bg-white text-black font-sans font-bold text-[10px] min-w-[16px] h-[16px] px-1 rounded-full flex items-center justify-center">
                    {totalItems}
                  </span>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu Drawer */}
        {mobileMenuOpen && (
          <nav className="lg:hidden border-t border-white/10 bg-[#0a0b0e] px-4 py-3 space-y-1 text-xs font-medium font-sans uppercase tracking-[0.12em]">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center min-h-[44px] px-3 rounded-lg ${
                  isActive(item.href) ? 'text-white bg-white/5' : 'text-[#c5c9cf] hover:text-white'
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        )}
      </header>

      {/* Minimalist Slide-Over Search */}
      {searchOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-start justify-center p-4 pt-16 sm:pt-24"
          onClick={() => setSearchOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Search SWPA Merch"
        >
          <div
            className="w-full max-w-xl rounded-xl bg-[#0e1014] border border-white/15 shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 px-4 py-3 border-b border-white/10">
              <Search className="w-4 h-4 text-[#9ca3af] shrink-0" />
              <input
                ref={searchInputRef}
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search hoodies, tees, mugs, snoods..."
                className="flex-1 bg-transparent text-base sm:text-sm text-white placeholder-[#7c838d] outline-none font-sans"
              />
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                aria-label="Close search"
                className="p-1.5 text-gray-400 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-3 max-h-[60vh] overflow-y-auto space-y-2">
              {searchResults.length === 0 ? (
                <p className="py-8 text-center text-xs text-[#9ca3af] font-sans">No results for &ldquo;{query}&rdquo;.</p>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {searchResults.map((p) => (
                    <Link
                      key={p.id}
                      href={`/products/${p.handle}`}
                      onClick={() => setSearchOpen(false)}
                      className="flex items-center gap-3 p-2 rounded-lg hover:bg-white/5 transition-colors"
                    >
                      <div className="w-11 h-11 rounded bg-white p-1 shrink-0 overflow-hidden">
                        <img
                          src={p.featuredImage}
                          alt={p.title}
                          width={44}
                          height={44}
                          className="w-full h-full object-contain"
                        />
                      </div>
                      <div className="min-w-0 flex-1 font-sans">
                        <p className="text-xs font-medium text-white truncate">{p.title}</p>
                        <p className="text-[11px] text-[#9ca3af]">£{p.startingPrice}</p>
                      </div>
                    </Link>
                  ))}
                </div>
              )}

              <div className="pt-2 border-t border-white/10 flex justify-end">
                <Link
                  href="/collections/all"
                  onClick={() => setSearchOpen(false)}
                  className="inline-flex items-center gap-1 text-[11px] font-medium uppercase tracking-wider text-[#d1d5db] hover:text-white font-sans"
                >
                  <span>View All</span>
                  <ArrowRight className="w-3 h-3" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
