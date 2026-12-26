'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ShoppingBag, Menu, X, ShieldCheck, Search, Lock, Truck, ArrowRight } from 'lucide-react';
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
  const { totalItems, subtotal, freeShippingThreshold, setIsDrawerOpen } = useCart();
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

  // Support /?q=... links (e.g. Google Sitelinks SearchBox SearchAction)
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
    if (!clean) {
      return PRODUCT_SUMMARIES.slice(0, 6);
    }
    return PRODUCT_SUMMARIES.filter(
      (p) =>
        p.title.toLowerCase().includes(clean) ||
        p.product_type.toLowerCase().includes(clean) ||
        p.handle.toLowerCase().includes(clean)
    ).slice(0, 8);
  }, [query]);

  const remainingForFreeUk = Math.max(0, freeShippingThreshold - subtotal);
  const isActive = (href: string) => (href === '/' ? pathname === '/' : pathname.startsWith(href));

  return (
    <>
      <header className="sticky top-0 z-40 w-full bg-[#08090a]/95 backdrop-blur-md border-b border-white/10 shadow-sm">
        <div className="swpa-patriot-accent w-full" style={{ height: '3px' }} />

        {/* Single consolidated promo strip on mobile (prevents double-bar crowding above the fold) */}
        <div
          className={`bg-[#111318] border-b border-white/10 px-3 py-1.5 text-center ${
            holidayActive ? 'hidden sm:block' : 'block'
          }`}
        >
          <p className="text-[10px] sm:text-[11px] font-bold tracking-[0.11em] uppercase text-[#e5e7eb] font-sans">
            Free UK Delivery Over <span className="text-white font-black">£60</span> • Tracked UK &amp; USA Shipping
            {holidayActive && (
              <span className="text-amber-300"> &nbsp;•&nbsp; Holiday Delivery: 1–2 Weeks</span>
            )}
          </p>
        </div>

        {/* Live holiday countdown (auto-hides on 4 Jan 2027) */}
        <HolidayCountdownBanner />

        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-14 sm:h-16">
            <div className="flex items-center gap-2 sm:gap-6 xl:gap-8">
              <button
                type="button"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="lg:hidden text-white hover:text-gray-300 min-w-[44px] min-h-[44px] -ml-2 flex items-center justify-center rounded-lg"
                aria-label="Toggle menu"
                aria-expanded={mobileMenuOpen}
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>

              <Link href="/" className="flex items-center gap-2 py-1">
                <img
                  src="/images/products/swpa-crest.webp"
                  alt="SWPA Merch crest"
                  width={28}
                  height={28}
                  className="w-7 h-7 rounded border border-white/25 bg-black object-cover shrink-0"
                />
                <span className="text-xl sm:text-2xl font-normal tracking-wider text-white uppercase font-bebas leading-none">
                  SWPA <span className="text-[#c5c9cf]">MERCH</span>
                </span>
              </Link>

              <nav className="hidden lg:flex items-center gap-5 xl:gap-6 text-[11px] xl:text-xs font-bold tracking-wider font-sans uppercase">
                {NAV_ITEMS.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`relative py-1 transition-colors whitespace-nowrap ${
                      isActive(item.href) ? 'text-white' : 'text-[#b8bec8] hover:text-white'
                    }`}
                  >
                    {item.label}
                    {isActive(item.href) && (
                      <span className="absolute -bottom-[3px] left-0 right-0 h-[2px] bg-[#c8102e]" />
                    )}
                  </Link>
                ))}
              </nav>
            </div>

            <div className="flex items-center gap-1 sm:gap-2.5">
              {/* Live Free UK Delivery progress indicator in header when basket active */}
              {totalItems > 0 && (
                <button
                  type="button"
                  onClick={() => setIsDrawerOpen(true)}
                  className="hidden md:inline-flex items-center gap-1.5 text-[11px] font-bold px-2.5 py-1.5 rounded-full border border-emerald-500/35 bg-emerald-950/35 text-emerald-300 hover:bg-emerald-950/60 transition-colors font-sans"
                >
                  <Truck className="w-3.5 h-3.5" />
                  <span>
                    {remainingForFreeUk > 0
                      ? `£${remainingForFreeUk.toFixed(2)} to Free UK Delivery`
                      : 'Free UK Delivery Unlocked!'}
                  </span>
                </button>
              )}

              {/* Search Trigger (44x44 tap target) */}
              <button
                type="button"
                onClick={() => setSearchOpen(true)}
                className="min-w-[44px] min-h-[44px] rounded-lg text-white hover:bg-white/10 transition-colors flex items-center justify-center"
                aria-label="Search store"
              >
                <Search className="w-5 h-5" />
              </button>

              <div className="hidden xl:flex items-center gap-1.5 text-[11px] font-semibold text-[#c5c9cf] border border-white/15 bg-[#101215] px-2.5 py-1 rounded">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                <span>Secure Checkout</span>
              </div>

              {/* Cart Trigger (44x44 tap target) */}
              <button
                type="button"
                onClick={() => setIsDrawerOpen(true)}
                className="relative min-w-[44px] min-h-[44px] -mr-1 rounded-lg text-white hover:bg-white/10 transition-colors flex items-center justify-center gap-1"
                aria-label="View cart"
              >
                <ShoppingBag className="w-5 h-5 text-white" />
                {totalItems > 0 && (
                  <span className="absolute top-1.5 right-1 bg-[#c8102e] text-white font-sans font-black text-[10px] min-w-[18px] h-[18px] px-1 rounded-full flex items-center justify-center shadow">
                    {totalItems}
                  </span>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu Drawer */}
        {mobileMenuOpen && (
          <nav className="lg:hidden border-t border-white/10 bg-[#0c0d10] px-4 py-3 space-y-1 text-xs font-bold font-sans uppercase tracking-wider">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center min-h-[44px] px-3 rounded-lg hover:bg-[#181a1d] ${
                  isActive(item.href) ? 'text-white bg-[#181a1d] border-l-2 border-[#c8102e]' : 'text-[#d1d5db]'
                }`}
              >
                {item.label}
              </Link>
            ))}
            <div className="pt-2 mt-2 border-t border-white/10 flex flex-wrap gap-2">
              <Link
                href="/bulk-orders"
                className="flex-1 text-center py-2.5 px-3 rounded-lg bg-[#14171e] border border-white/15 text-emerald-400 text-[11px]"
              >
                Bulk Orders (10+)
              </Link>
              <Link
                href="/ambassadors"
                className="flex-1 text-center py-2.5 px-3 rounded-lg bg-[#14171e] border border-white/15 text-amber-300 text-[11px]"
              >
                Earn 10%
              </Link>
            </div>
            <div className="pt-2 flex items-center justify-center gap-2 text-[10px] text-[#aeb5bf] normal-case tracking-normal">
              <Lock className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
              <span>256-Bit Encrypted Stripe Checkout • Apple Pay, Google Pay &amp; UK Cards</span>
            </div>
          </nav>
        )}
      </header>

      {/* Instant Slide-Over Search Modal */}
      {searchOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-start justify-center p-3 sm:p-6 pt-14 sm:pt-20"
          onClick={() => setSearchOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Search SWPA Merch"
        >
          <div
            className="w-full max-w-2xl rounded-2xl bg-[#101217] border border-white/20 shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-2.5 px-4 py-3 border-b border-white/10">
              <Search className="w-5 h-5 text-[#aeb5bf] shrink-0" />
              <input
                ref={searchInputRef}
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search hoodies, Defund BBC, Lioness, snood, mugs..."
                className="flex-1 bg-transparent text-base sm:text-sm text-white placeholder-[#8f959d] outline-none font-sans"
              />
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                aria-label="Close search"
                className="min-w-[36px] min-h-[36px] rounded-lg hover:bg-white/10 text-gray-300 hover:text-white flex items-center justify-center"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-3 sm:p-4 max-h-[65vh] overflow-y-auto space-y-2.5">
              <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-[#aeb5bf] font-sans px-1">
                <span>{query.trim() ? `Matches (${searchResults.length})` : 'Popular Gear'}</span>
                <Link
                  href="/collections/all"
                  onClick={() => setSearchOpen(false)}
                  className="text-white hover:underline inline-flex items-center gap-1"
                >
                  <span>Browse All {PRODUCT_SUMMARIES.length}</span>
                  <ArrowRight className="w-3 h-3" />
                </Link>
              </div>

              {searchResults.length === 0 ? (
                <p className="py-8 text-center text-xs text-[#aeb5bf] font-sans">
                  No products found for &ldquo;{query}&rdquo;. Try &ldquo;hoodie&rdquo;, &ldquo;defund&rdquo;, &ldquo;snood&rdquo;, or &ldquo;mug&rdquo;.
                </p>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {searchResults.map((p) => (
                    <Link
                      key={p.id}
                      href={`/products/${p.handle}`}
                      onClick={() => setSearchOpen(false)}
                      className="flex items-center gap-3 p-2.5 rounded-xl bg-[#161920] hover:bg-[#1e232d] border border-white/10 hover:border-white/30 transition-colors"
                    >
                      <div className="w-12 h-12 rounded-lg bg-[#08090a] p-1 shrink-0 overflow-hidden">
                        <img
                          src={p.featuredImage}
                          alt={p.title}
                          width={48}
                          height={48}
                          className="w-full h-full object-contain"
                        />
                      </div>
                      <div className="min-w-0 flex-1 font-sans">
                        <p className="text-xs font-bold text-white line-clamp-1">{p.title}</p>
                        <p className="text-[11px] text-emerald-400 font-bold mt-0.5">£{p.startingPrice}</p>
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
