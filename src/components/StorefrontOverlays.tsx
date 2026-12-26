'use client';

import React, { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { ShoppingBag, ArrowUp, X, Sparkles, Tag, CheckCircle2, Loader2 } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { lookupPromoCode } from '@/lib/promos';

const VIP_DISMISS_KEY = 'swpa_vip_bar_dismissed_at';
const DISMISS_COOLDOWN_MS = 14 * 24 * 60 * 60 * 1000; // 14 days

export default function StorefrontOverlays() {
  const pathname = usePathname();
  const { totalItems, subtotal, freeShippingThreshold, setIsDrawerOpen, isDrawerOpen } = useCart();

  const [showBackToTop, setShowBackToTop] = useState(false);
  const [activePromo, setActivePromo] = useState<{ code: string; percentOff: number } | null>(null);
  const [activeRef, setActiveRef] = useState<string | null>(null);
  const [promoBannerClosed, setPromoBannerClosed] = useState(false);

  const [vipOpen, setVipOpen] = useState(false);
  const [vipEmail, setVipEmail] = useState('');
  const [vipStatus, setVipStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [vipMsg, setVipMsg] = useState('');

  const isHiddenRoute =
    pathname.startsWith('/admin') ||
    pathname.startsWith('/checkout') ||
    pathname.startsWith('/order-success');

  // Sync saved promo code & ambassador referral greeting
  useEffect(() => {
    const syncStorage = () => {
      try {
        const savedCode = localStorage.getItem('swpa_promo_code');
        const def = savedCode ? lookupPromoCode(savedCode) : null;
        setActivePromo(def ? { code: def.code, percentOff: def.percentOff } : null);
        const savedRef = localStorage.getItem('swpa_ref');
        setActiveRef(savedRef ? savedRef.trim() : null);
      } catch {}
    };
    syncStorage();
    window.addEventListener('swpa:promo-updated', syncStorage);
    return () => window.removeEventListener('swpa:promo-updated', syncStorage);
  }, [pathname]);

  // Back-to-top + polite VIP Drop slide-up trigger (25s or 50% scroll, 14-day cooldown)
  useEffect(() => {
    if (isHiddenRoute) return;
    let vipTriggered = false;

    const shouldOfferVip = () => {
      try {
        if (localStorage.getItem('swpa_vip_signed_up') === '1') return false;
        if (localStorage.getItem('swpa_promo_code')) return false;
        const dismissedAt = Number(localStorage.getItem(VIP_DISMISS_KEY) || '0');
        if (dismissedAt && Date.now() - dismissedAt < DISMISS_COOLDOWN_MS) return false;
        return true;
      } catch {
        return false;
      }
    };

    const onScroll = () => {
      setShowBackToTop(window.scrollY > 650);
      if (!vipTriggered && shouldOfferVip()) {
        const docH = document.documentElement.scrollHeight - window.innerHeight;
        if (docH > 400 && window.scrollY / docH >= 0.52) {
          vipTriggered = true;
          setVipOpen(true);
        }
      }
    };

    const timer = setTimeout(() => {
      if (!vipTriggered && shouldOfferVip()) {
        vipTriggered = true;
        setVipOpen(true);
      }
    }, 26000);

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      clearTimeout(timer);
      window.removeEventListener('scroll', onScroll);
    };
  }, [isHiddenRoute]);

  const dismissVip = () => {
    setVipOpen(false);
    try {
      localStorage.setItem(VIP_DISMISS_KEY, String(Date.now()));
    } catch {}
  };

  const handleVipSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!vipEmail.trim() || vipStatus === 'loading') return;
    setVipStatus('loading');
    setVipMsg('');
    try {
      const res = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: vipEmail.trim() }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) throw new Error(data.error || 'Could not subscribe');
      try {
        localStorage.setItem('swpa_promo_code', 'WELCOME10');
        localStorage.setItem('swpa_vip_signed_up', '1');
        window.dispatchEvent(new Event('swpa:promo-updated'));
      } catch {}
      setVipStatus('success');
      setVipMsg('WELCOME10 (10% off) is now auto-applied for checkout!');
      setVipEmail('');
      setTimeout(() => setVipOpen(false), 3200);
    } catch (err: any) {
      setVipStatus('error');
      setVipMsg(err?.message || 'Try again in a moment.');
    }
  };

  if (isHiddenRoute || isDrawerOpen) return null;

  const remaining = Math.max(0, freeShippingThreshold - subtotal);

  return (
    <>
      {/* Active Promo / Ambassador Personalised Bar */}
      {!promoBannerClosed && (activePromo || activeRef) && (
        <div className="fixed top-[104px] sm:top-[116px] left-1/2 -translate-x-1/2 z-30 w-[calc(100%-1.5rem)] max-w-md pointer-events-none">
          <div className="pointer-events-auto rounded-full bg-[#0e1b16]/95 border border-emerald-500/50 backdrop-blur-md px-3.5 py-1.5 shadow-xl flex items-center justify-between gap-2 text-[11px] font-sans">
            <div className="flex items-center gap-1.5 text-emerald-200 truncate">
              <Tag className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
              <span className="truncate">
                {activePromo ? (
                  <>
                    <strong className="text-white">{activePromo.code}</strong> active —{' '}
                    <strong className="text-emerald-300">{activePromo.percentOff}% off</strong> auto-applied at checkout
                  </>
                ) : (
                  <>
                    Supporting SWPA via <strong className="text-white">@{activeRef}</strong>
                  </>
                )}
              </span>
            </div>
            <button
              type="button"
              onClick={() => setPromoBannerClosed(true)}
              aria-label="Dismiss promo pill"
              className="text-emerald-300/70 hover:text-white p-0.5 shrink-0"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}

      {/* Polite Mobile-Friendly VIP Drop Slide-Up Bar */}
      {vipOpen && (
        <div
          className={`fixed left-3 right-3 sm:left-auto sm:right-5 sm:w-[390px] z-40 transition-all ${
            totalItems > 0 ? 'bottom-[72px] lg:bottom-5' : 'bottom-4 sm:bottom-5'
          }`}
        >
          <div className="relative rounded-2xl bg-[#11141c] border border-white/20 shadow-2xl overflow-hidden p-4 sm:p-5 font-sans">
            <div className="swpa-patriot-accent absolute top-0 left-0 right-0" style={{ height: '3px' }} />
            <button
              type="button"
              onClick={dismissVip}
              aria-label="Close VIP drop alert"
              className="absolute top-3 right-3 p-1.5 rounded-lg text-gray-400 hover:text-white hover:bg-white/10"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="pr-6 space-y-1.5">
              <div className="inline-flex items-center gap-1.5 text-[10px] font-extrabold uppercase tracking-widest text-amber-300">
                <Sparkles className="w-3.5 h-3.5" />
                <span>VIP Early-Access Drops</span>
              </div>
              <p className="text-xl font-normal font-bebas uppercase tracking-wider text-white leading-none">
                Unlock 10% Off + Limited Drop Alerts
              </p>
              <p className="text-xs text-[#c5c9cf] leading-relaxed">
                Get instant <strong className="text-emerald-400">10% off (WELCOME10)</strong> plus first notice before exclusive drops like Dover 400 sell out.
              </p>
            </div>

            {vipStatus === 'success' ? (
              <div className="mt-3 rounded-lg bg-emerald-950/60 border border-emerald-500/40 p-2.5 flex items-center gap-2 text-xs text-emerald-200">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>{vipMsg}</span>
              </div>
            ) : (
              <form onSubmit={handleVipSubmit} className="mt-3 flex gap-2">
                <input
                  type="email"
                  required
                  value={vipEmail}
                  onChange={(e) => setVipEmail(e.target.value)}
                  placeholder="Your email address"
                  className="flex-1 min-w-0 bg-[#080a0d] border border-[#3d434f] focus:border-white rounded-lg px-3 py-2 text-base sm:text-xs text-white placeholder-gray-400 outline-none"
                />
                <button
                  type="submit"
                  disabled={vipStatus === 'loading'}
                  className="px-4 py-2 rounded-lg bg-[#c8102e] hover:bg-[#a60d26] text-white text-xs font-extrabold uppercase tracking-wider shrink-0 flex items-center gap-1 disabled:opacity-60"
                >
                  {vipStatus === 'loading' ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : 'Unlock'}
                </button>
              </form>
            )}
            {vipStatus === 'error' && <p className="text-[11px] text-red-400 mt-1.5">{vipMsg}</p>}
          </div>
        </div>
      )}

      {/* Sticky Mobile Cart & Free Delivery Bar */}
      {totalItems > 0 && (
        <div className="lg:hidden fixed bottom-3 left-3 right-3 z-30 pb-[env(safe-area-inset-bottom)]">
          <button
            type="button"
            onClick={() => setIsDrawerOpen(true)}
            className="w-full rounded-full bg-white text-black shadow-2xl border border-black/15 px-4 py-3 flex items-center justify-between gap-2 font-sans"
          >
            <span className="flex items-center gap-2 text-xs font-black uppercase tracking-wider">
              <ShoppingBag className="w-4 h-4 text-[#c8102e]" />
              <span>
                View Cart ({totalItems}) · £{subtotal.toFixed(2)}
              </span>
            </span>
            <span className="text-[11px] font-extrabold text-emerald-700 truncate">
              {remaining > 0 ? `+£${remaining.toFixed(2)} Free UK` : 'Free UK Unlocked ✓'}
            </span>
          </button>
        </div>
      )}

      {/* Back-to-Top Floating Button */}
      {showBackToTop && !vipOpen && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Back to top"
          className={`fixed right-3 sm:right-5 z-30 w-10 h-10 rounded-full bg-[#151820]/90 hover:bg-white hover:text-black text-white border border-white/20 backdrop-blur-md shadow-xl flex items-center justify-center transition-colors ${
            totalItems > 0 ? 'bottom-[68px] lg:bottom-5' : 'bottom-4 sm:bottom-5'
          }`}
        >
          <ArrowUp className="w-4 h-4" />
        </button>
      )}
    </>
  );
}
