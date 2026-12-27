'use client';

import React, { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { ShoppingBag, ArrowUp } from 'lucide-react';
import { useCart } from '@/context/CartContext';

/**
 * Restrained storefront helpers only: sticky mobile bag button when items are in cart
 * and subtle back-to-top button. No intrusive pop-ups or floating badge bars.
 */
export default function StorefrontOverlays() {
  const pathname = usePathname();
  const { totalItems, subtotal, setIsDrawerOpen, isDrawerOpen } = useCart();
  const [showBackToTop, setShowBackToTop] = useState(false);

  const isHiddenRoute =
    pathname.startsWith('/admin') ||
    pathname.startsWith('/checkout') ||
    pathname.startsWith('/order-success');

  useEffect(() => {
    if (isHiddenRoute) return;
    const onScroll = () => setShowBackToTop(window.scrollY > 750);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [isHiddenRoute]);

  if (isHiddenRoute || isDrawerOpen) return null;

  return (
    <>
      {totalItems > 0 && (
        <div className="lg:hidden fixed bottom-3 left-3 right-3 z-30 pb-[env(safe-area-inset-bottom)]">
          <button
            type="button"
            onClick={() => setIsDrawerOpen(true)}
            className="w-full rounded-lg bg-white text-black shadow-2xl px-4 py-3 flex items-center justify-between text-xs font-bold uppercase tracking-wider font-sans"
          >
            <span className="flex items-center gap-2">
              <ShoppingBag className="w-4 h-4" />
              <span>Bag ({totalItems})</span>
            </span>
            <span>£{subtotal.toFixed(2)}</span>
          </button>
        </div>
      )}

      {showBackToTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Back to top"
          className={`fixed right-4 z-30 w-9 h-9 rounded-full bg-[#12141a]/90 hover:bg-white hover:text-black text-white border border-white/15 backdrop-blur-md flex items-center justify-center transition-colors ${
            totalItems > 0 ? 'bottom-[68px] lg:bottom-5' : 'bottom-5'
          }`}
        >
          <ArrowUp className="w-4 h-4" />
        </button>
      )}
    </>
  );
}
