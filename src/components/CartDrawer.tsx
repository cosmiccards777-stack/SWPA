'use client';

import React, { useMemo, useEffect } from 'react';
import Link from 'next/link';
import { X, Trash2, Plus, Minus, ShieldCheck, Truck, Sparkles } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { PRODUCTS } from '@/data/products';
import { calculateDiscounts } from '@/lib/promos';
import { isStorePaused, isHolidayScheduleActive, MAX_ORDER_TOTAL_GBP } from '@/lib/store-status';

const STICKER_HANDLES = [
  'swpa-weatherproof-car-sticker-3-4in',
  'swpa-stop-the-boats-rectangular-car-sticker',
  'swpa-whose-streets-our-streets-car-sticker',
  'swpa-stop-the-boats-round-car-sticker',
];

export default function CartDrawer() {
  const {
    items,
    isDrawerOpen,
    setIsDrawerOpen,
    addToCart,
    removeFromCart,
    updateQuantity,
    subtotal,
    freeShippingThreshold,
  } = useCart();

  const discounts = useMemo(
    () =>
      calculateDiscounts(
        items.map((it) => ({
          handle: it.handle,
          sku: it.sku,
          price: it.price,
          quantity: it.quantity,
        }))
      ),
    [items]
  );

  const netSubtotal = discounts.netGoodsSubtotal;
  const ukShippingFee = netSubtotal >= freeShippingThreshold || netSubtotal <= 0 ? 0 : 4.99;
  const amountNeededForFreeShipping = Math.max(0, freeShippingThreshold - netSubtotal);
  const progressPercent = Math.min(100, (netSubtotal / freeShippingThreshold) * 100);
  const drawerTotal = netSubtotal + ukShippingFee;

  const cartHandles = useMemo(() => new Set(items.map((i) => i.handle)), [items]);
  const upsellProducts = useMemo(() => {
    const candidates = ['swpa-snood', 'swpa-weatherproof-car-sticker-3-4in', 'swpa-bottle-opener-keyring'];
    return candidates
      .filter((h) => !cartHandles.has(h))
      .map((h) => PRODUCTS.find((p) => p.handle === h))
      .filter((p): p is (typeof PRODUCTS)[number] => Boolean(p))
      .slice(0, 2);
  }, [cartHandles]);

  const stickerCountInCart = items.reduce(
    (sum, it) => (it.handle.includes('sticker') ? sum + it.quantity : sum),
    0
  );

  const addQuickItem = (product: (typeof PRODUCTS)[number]) => {
    const v = product.variants[0];
    if (!v) return;
    addToCart(
      {
        productId: product.id,
        variantId: v.id,
        title: product.title,
        handle: product.handle,
        price: parseFloat(v.price),
        quantity: 1,
        sku: v.sku || 'SWPA-SKU',
        size: v.option2 || null,
        color: v.option1 === 'Default Title' ? null : v.option1,
        image: v.featured_image?.src || product.featuredImage,
      },
      false
    );
  };

  const addFourStickerPack = () => {
    for (const h of STICKER_HANDLES) {
      const p = PRODUCTS.find((prod) => prod.handle === h);
      if (p) addQuickItem(p);
    }
  };

  useEffect(() => {
    if (!isDrawerOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [isDrawerOpen]);

  if (!isDrawerOpen) return null;

  return (
    <div className="fixed inset-0 z-50 h-[100dvh] overflow-hidden">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/80 backdrop-blur-sm transition-opacity"
        onClick={() => setIsDrawerOpen(false)}
      />

      <div className="fixed inset-y-0 right-0 w-full sm:max-w-md h-[100dvh] flex">
        <div className="w-full h-full bg-[#111315] sm:border-l border-[#2b2e33] text-white flex flex-col shadow-2xl">
          {/* Top Patriot Ribbon Accent */}
          <div className="swpa-patriot-accent w-full shrink-0" />

          {/* Header */}
          <div className="shrink-0 p-3.5 sm:p-4 border-b border-[#23262a] flex items-center justify-between bg-[#181a1b]">
            <div className="flex items-center gap-2">
              <h2 className="text-base font-black uppercase tracking-wider font-display">Your Cart</h2>
              <span className="text-xs bg-white text-black font-extrabold px-2 py-0.5 rounded">
                {items.length}
              </span>
            </div>
            <button
              onClick={() => setIsDrawerOpen(false)}
              className="p-2 text-gray-300 hover:text-white rounded-lg hover:bg-[#202326] transition-colors"
              aria-label="Close cart"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Free shipping progress bar */}
          <div className="shrink-0 bg-[#141618] px-3.5 sm:px-4 py-2.5 sm:py-3 border-b border-[#23262a]">
            <div className="flex items-center justify-between text-xs mb-1.5 font-medium">
              <span className="flex items-center gap-1.5 text-gray-300">
                <Truck className="w-4 h-4 text-white" />
                {amountNeededForFreeShipping > 0 ? (
                  <span>
                    Add <strong className="text-white">£{amountNeededForFreeShipping.toFixed(2)}</strong> for{' '}
                    <strong className="text-white">Free Delivery</strong>{' '}
                    <span className="text-[10px] text-gray-400">(UK only)</span>
                  </span>
                ) : (
                  <span className="text-emerald-400 font-bold">
                    FREE UK Delivery unlocked! <span className="text-[10px] text-gray-400 font-normal">(UK orders only)</span>
                  </span>
                )}
              </span>
              <span className="text-gray-400">{Math.round(progressPercent)}%</span>
            </div>
            <div className="w-full bg-[#202326] h-1.5 rounded-full overflow-hidden">
              <div
                className="bg-white h-full transition-all duration-300 rounded-full"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>

          {/* Item List */}
          <div className="flex-1 min-h-0 overflow-y-auto overscroll-contain p-3.5 sm:p-4 space-y-3">
            {items.length === 0 ? (
              <div className="text-center py-16 space-y-3">
                <p className="text-sm font-bold text-gray-300 uppercase">Your cart is empty</p>
                <button
                  onClick={() => setIsDrawerOpen(false)}
                  className="mt-2 inline-block bg-white text-black text-xs font-black uppercase tracking-wider py-2.5 px-6 rounded hover:bg-gray-200 transition-colors"
                >
                  Continue shopping
                </button>
              </div>
            ) : (
              items.map((item) => {
                const isSnood =
                  item.handle === 'swpa-snood' ||
                  item.title.toLowerCase().includes('snood') ||
                  (item.sku || '').toUpperCase().startsWith('BB900');

                return (
                  <div key={item.id} className="space-y-1.5">
                    <div className="flex gap-3 p-3 rounded-lg bg-[#181a1b] border border-[#2b2e33] relative">
                      <div className="w-16 h-16 bg-[#08090a] rounded overflow-hidden flex-shrink-0">
                        <img
                          src={item.image}
                          alt={item.title}
                          className="w-full h-full object-contain"
                        />
                      </div>

                      <div className="flex-1 flex flex-col justify-between">
                        <div>
                          <h4 className="text-xs font-bold text-white line-clamp-1 pr-6">{item.title}</h4>
                          <div className="text-[11px] text-[#737981] mt-0.5 flex flex-wrap gap-2">
                            {item.size && <span>Size: <strong className="text-gray-300">{item.size}</strong></span>}
                            {item.color && <span>Colour: <strong className="text-gray-300">{item.color}</strong></span>}
                          </div>
                        </div>

                        <div className="flex items-center justify-between mt-2">
                          <div className="flex items-center border border-[#373b43] bg-[#0e1013] rounded">
                            <button
                              onClick={() => updateQuantity(item.id, -1)}
                              className="px-2 py-0.5 hover:text-white text-gray-400"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="text-xs font-bold px-2">{item.quantity}</span>
                            <button
                              onClick={() => updateQuantity(item.id, 1)}
                              className="px-2 py-0.5 hover:text-white text-gray-400"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>

                          <div className="text-right">
                            <span className="text-xs font-black text-white">
                              £{(item.price * item.quantity).toFixed(2)}
                            </span>
                          </div>
                        </div>
                      </div>

                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="absolute top-2.5 right-2.5 text-gray-500 hover:text-red-400 p-1"
                        aria-label="Remove item"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    {isSnood && (
                      <p className="rounded border border-amber-500/35 bg-amber-950/25 px-2.5 py-1.5 text-[11px] text-amber-200 leading-snug font-sans">
                        <strong className="text-amber-300">Separate postage (different day):</strong> 5-day dye-sublimation production from a second supplier — arrives separately from hoodies &amp; other items.
                      </p>
                    )}
                  </div>
                );
              })
            )}

            {/* 1-Click Impulse Add-Ons (Zero Extra Shipping!) */}
            {items.length > 0 && (upsellProducts.length > 0 || stickerCountInCart < 4) && (
              <div className="pt-3 mt-2 border-t border-[#23262a] space-y-2.5">
                <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#c5c9cf] font-sans">
                  <Sparkles className="w-3.5 h-3.5 text-[#ffc439]" />
                  <span>Complete Your Parcel (No Extra Postage)</span>
                </div>

                {stickerCountInCart < 4 && (
                  <div className="flex items-center justify-between gap-2 p-2.5 rounded-lg bg-[#14171d] border border-[#2d3440]">
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-white leading-tight">All 4 Car Stickers Pack</p>
                      <p className="text-[11px] text-emerald-400 font-semibold">£14.99 <span className="line-through text-gray-500 font-normal">£19.96</span> (Save £4.97)</p>
                    </div>
                    <button
                      type="button"
                      onClick={addFourStickerPack}
                      className="px-3 py-1.5 rounded bg-white hover:bg-gray-200 text-black text-[11px] font-black uppercase tracking-wider flex-shrink-0"
                    >
                      + Add Pack
                    </button>
                  </div>
                )}

                {upsellProducts.map((p) => (
                  <div key={p.id} className="flex items-center gap-2.5 p-2 rounded-lg bg-[#141618] border border-[#262a30]">
                    <div className="w-10 h-10 bg-[#08090a] rounded overflow-hidden flex-shrink-0">
                      <img src={p.featuredImage} alt={p.title} className="w-full h-full object-contain" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-bold text-white truncate">{p.title}</p>
                      <p className="text-[11px] text-[#c5c9cf] font-semibold">£{p.startingPrice}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => addQuickItem(p)}
                      className="px-2.5 py-1.5 rounded bg-[#23272f] hover:bg-white hover:text-black text-white text-[11px] font-bold uppercase tracking-wider border border-[#3a3f47] transition-colors flex-shrink-0"
                    >
                      + Add
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Footer & Checkout */}
          {items.length > 0 && (
            <div className="shrink-0 p-3.5 sm:p-4 pb-[max(1rem,env(safe-area-inset-bottom))] border-t border-[#23262a] bg-[#141618] space-y-2.5">
              <div className="space-y-1 text-xs">
                <div className="flex justify-between text-gray-400">
                  <span>Subtotal</span>
                  <span className="font-bold text-white">£{subtotal.toFixed(2)}</span>
                </div>
                {discounts.bundleDiscount > 0 && (
                  <div className="flex justify-between text-emerald-400 font-semibold">
                    <span>{discounts.bundleLabels.join(' + ')}</span>
                    <span>-£{discounts.bundleDiscount.toFixed(2)}</span>
                  </div>
                )}
                <div className="flex justify-between text-gray-400">
                  <span>UK Shipping <span className="text-[10px]">(USA at checkout)</span></span>
                  <span className="font-bold text-white">
                    {ukShippingFee === 0 ? <span className="text-emerald-400 uppercase">FREE</span> : `£${ukShippingFee.toFixed(2)}`}
                  </span>
                </div>
                <div className="border-t border-[#23262a] pt-2 flex justify-between text-sm font-black text-white">
                  <span>Estimated Total</span>
                  <span className="text-base">£{drawerTotal.toFixed(2)}</span>
                </div>
              </div>

              <div className="pt-2 space-y-2">
                {isStorePaused() ? (
                  <>
                    <button
                      type="button"
                      disabled
                      className="w-full h-[48px] px-6 bg-[#23262c] text-[#9ca3af] border border-[#373c44] rounded-full flex items-center justify-center font-sans font-extrabold text-xs sm:text-sm tracking-wide uppercase cursor-not-allowed"
                    >
                      Orders Paused — Reopens 4 Jan 2027
                    </button>
                    <p className="text-[10px] text-center text-[#fca5a5] font-sans">
                      Our UK printing suppliers are closed for the holiday break. Checkout reopens 4 Jan at 9am GMT.
                    </p>
                  </>
                ) : (
                  <>
                    {isHolidayScheduleActive() && (
                      <p className="rounded border border-amber-500/40 bg-amber-950/30 px-2.5 py-1.5 text-[10px] text-amber-200 leading-snug text-center font-sans">
                        <strong className="text-amber-300">Holiday Delivery Notice:</strong> Current delivery is{' '}
                        <strong className="text-white">1–2 weeks</strong> due to the busy holiday season &amp; supplier breaks (closed{' '}
                        <strong className="text-white">24–28 Dec &amp; 1 Jan</strong>, limited 29–31 Dec, normal dispatch resumes{' '}
                        <strong className="text-white">4 Jan</strong>).
                      </p>
                    )}
                    {drawerTotal > MAX_ORDER_TOTAL_GBP ? (
                      <>
                        <div className="rounded border border-[#7f1d1d] bg-[#2a090d]/80 px-3 py-2 text-[11px] text-[#fca5a5] leading-snug text-center font-sans">
                          <strong className="text-white">£{MAX_ORDER_TOTAL_GBP} Order Limit:</strong> Orders are currently capped at{' '}
                          <strong className="text-white">£{MAX_ORDER_TOTAL_GBP}</strong> per checkout. Please reduce your basket by{' '}
                          <strong className="text-white">£{(drawerTotal - MAX_ORDER_TOTAL_GBP).toFixed(2)}</strong> or split into two orders.
                        </div>
                        <button
                          type="button"
                          disabled
                          className="w-full h-[48px] px-6 bg-[#23262c] text-[#9ca3af] border border-[#373c44] rounded-full flex items-center justify-center font-sans font-extrabold text-xs sm:text-sm tracking-wide uppercase cursor-not-allowed"
                        >
                          Order Over £{MAX_ORDER_TOTAL_GBP} Limit
                        </button>
                      </>
                    ) : (
                      <Link
                        href="/checkout"
                        onClick={() => setIsDrawerOpen(false)}
                        className="w-full h-[48px] px-6 bg-white hover:bg-gray-200 text-black transition-all rounded-full flex items-center justify-center gap-2 shadow-[0_2px_4px_rgba(0,0,0,0.2)] font-sans font-extrabold text-sm tracking-wide uppercase"
                      >
                        <span>Proceed to Secure Checkout</span>
                      </Link>
                    )}
                    <p className="text-[10px] text-center text-[#aeb2b8] font-sans">
                      Pay by <strong className="text-white">Visa / Mastercard / Amex</strong> — or Apple Pay / Google Pay (no account needed)
                    </p>
                  </>
                )}
              </div>

              <div className="flex items-center justify-center gap-1.5 text-[11px] text-[#737981]">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                <span>Encrypted 256-Bit SSL & Secure Stripe Payments</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
