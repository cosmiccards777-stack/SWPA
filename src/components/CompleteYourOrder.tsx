'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { Sparkles, Plus, Check, ArrowRight } from 'lucide-react';
import { PRODUCTS, Product } from '@/data/products';
import { useCart } from '@/context/CartContext';
import { isStorePaused } from '@/lib/store-status';

/**
 * The 9 zero-impression accessory & gift SKUs highlighted in the Dec 2026 GSC audit.
 * Surfaced inside the Cart Drawer and on every Product Page for mobile AOV + internal linking.
 */
export const COMPLETE_ORDER_HANDLES = [
  'swpa-weatherproof-car-sticker-3-4in',
  'swpa-bottle-opener-keyring',
  'swpa-snood',
  'swpa-classic-crest-mug',
  'swpa-womens-lioness-mug',
  'swpa-one-nation-mug',
  'defund-bbc-mug',
  'swpa-stainless-travel-mug',
  'swpa-baby-bodysuit',
] as const;

interface CompleteYourOrderProps {
  variant: 'cart' | 'product';
  excludeHandles?: string[];
  onNavigate?: () => void;
}

function resolveOptionValues(p: Product): { size: string | null; color: string | null } {
  const v = p.variants[0];
  if (!v) return { size: null, color: null };
  const opt1Name = (p.options?.[0]?.name || '').toLowerCase();
  const val1 = v.option1 && v.option1 !== 'Default Title' ? v.option1 : null;
  const val2 = v.option2 && v.option2 !== 'Default Title' ? v.option2 : null;

  if (opt1Name.includes('size')) return { size: val1, color: val2 };
  if (opt1Name.includes('col')) return { size: val2, color: val1 };
  return { size: val2 || val1, color: val2 ? val1 : null };
}

export default function CompleteYourOrder({
  variant,
  excludeHandles = [],
  onNavigate,
}: CompleteYourOrderProps) {
  const { addToCart } = useCart();
  const [addedHandle, setAddedHandle] = useState<string | null>(null);
  const paused = isStorePaused();

  const products = useMemo(() => {
    const exclude = new Set(excludeHandles);
    return COMPLETE_ORDER_HANDLES.filter((h) => !exclude.has(h))
      .map((h) => PRODUCTS.find((p) => p.handle === h))
      .filter((p): p is Product => Boolean(p));
  }, [excludeHandles]);

  if (products.length === 0) return null;

  const handleQuickAdd = (p: Product) => {
    const v = p.variants[0];
    if (!v || paused) return;
    const { size, color } = resolveOptionValues(p);
    addToCart(
      {
        productId: p.id,
        variantId: v.id,
        title: p.title,
        handle: p.handle,
        price: parseFloat(v.price),
        quantity: 1,
        sku: v.sku || 'SWPA-SKU',
        size,
        color,
        image: v.featured_image?.src || p.featuredImage,
      },
      variant === 'product'
    );
    setAddedHandle(p.handle);
    setTimeout(() => {
      setAddedHandle((curr) => (curr === p.handle ? null : curr));
    }, 1500);
  };

  if (variant === 'cart') {
    return (
      <div className="flex gap-2 overflow-x-auto pb-1.5 -mx-1 px-1 snap-x snap-mandatory">
        {products.map((p) => {
          const isMulti = p.variants.length > 1;
          const justAdded = addedHandle === p.handle;
          return (
            <div
              key={p.id}
              className="snap-start shrink-0 w-[132px] rounded-lg bg-[#141618] border border-[#2a2f37] p-2 flex flex-col justify-between gap-2"
            >
              <Link
                href={`/products/${p.handle}`}
                onClick={onNavigate}
                className="block group"
              >
                <div className="w-full aspect-square rounded bg-[#08090a] overflow-hidden p-1.5 mb-1.5">
                  <img
                    src={p.featuredImage}
                    alt={p.title}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-contain group-hover:scale-105 transition-transform"
                  />
                </div>
                <p className="text-[11px] font-bold text-white leading-tight line-clamp-2 group-hover:underline">
                  {p.title}
                </p>
                <p className="text-[11px] font-semibold text-emerald-400 mt-0.5">
                  £{p.startingPrice}
                </p>
              </Link>

              {isMulti ? (
                <Link
                  href={`/products/${p.handle}`}
                  onClick={onNavigate}
                  className="w-full py-1.5 rounded bg-[#23272f] hover:bg-white hover:text-black text-white text-[10px] font-extrabold uppercase tracking-wider border border-[#3a3f47] text-center transition-colors flex items-center justify-center gap-1"
                >
                  <span>Pick Size</span>
                  <ArrowRight className="w-3 h-3" />
                </Link>
              ) : (
                <button
                  type="button"
                  disabled={paused}
                  onClick={() => handleQuickAdd(p)}
                  className="w-full py-1.5 rounded bg-[#23272f] hover:bg-white hover:text-black text-white text-[10px] font-extrabold uppercase tracking-wider border border-[#3a3f47] transition-colors flex items-center justify-center gap-1 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {justAdded ? (
                    <>
                      <Check className="w-3 h-3 text-emerald-400" />
                      <span>Added</span>
                    </>
                  ) : (
                    <>
                      <Plus className="w-3 h-3" />
                      <span>Add</span>
                    </>
                  )}
                </button>
              )}
            </div>
          );
        })}
      </div>
    );
  }

  return (
    <section className="mt-12 pt-8 border-t border-[#23262a]">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-5">
        <div>
          <p className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-widest text-[#ffc439] font-sans mb-1">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Add Without Extra Postage</span>
          </p>
          <h2 className="text-3xl sm:text-4xl font-normal text-white uppercase font-bebas tracking-wider leading-none">
            Complete Your Order
          </h2>
        </div>
        <Link
          href="/collections/accessories"
          className="text-xs font-extrabold uppercase tracking-wider text-[#c5c9cf] hover:text-white font-sans"
        >
          View all accessories →
        </Link>
      </div>

      {/* Horizontal swipe carousel on mobile (92% of traffic), tidy grid on desktop */}
      <div className="flex sm:grid sm:grid-cols-3 lg:grid-cols-5 gap-3 overflow-x-auto sm:overflow-visible pb-2 sm:pb-0 -mx-4 px-4 sm:mx-0 sm:px-0 snap-x snap-mandatory">
        {products.map((p) => {
          const isMulti = p.variants.length > 1;
          const justAdded = addedHandle === p.handle;
          return (
            <div
              key={p.id}
              className="snap-start shrink-0 w-[160px] sm:w-auto rounded-xl bg-[#101215] border border-[#2b2f36] hover:border-[#5b626d] transition-colors p-3 flex flex-col justify-between gap-2.5"
            >
              <Link href={`/products/${p.handle}`} className="block group">
                <div className="aspect-square w-full rounded-lg bg-[#08090a] overflow-hidden p-2 mb-2.5">
                  <img
                    src={p.featuredImage}
                    alt={p.title}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-200"
                  />
                </div>
                <p className="text-xs font-bold text-white leading-snug line-clamp-2 font-sans group-hover:underline">
                  {p.title}
                </p>
                <p className="text-xs font-extrabold text-emerald-400 mt-1 font-sans">
                  £{p.startingPrice}
                </p>
              </Link>

              {isMulti ? (
                <Link
                  href={`/products/${p.handle}`}
                  className="w-full py-2 rounded-lg bg-[#1d2026] hover:bg-white hover:text-black text-white text-[11px] font-extrabold uppercase tracking-wider border border-[#3a3f47] transition-colors flex items-center justify-center gap-1 font-sans"
                >
                  <span>Choose Size</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              ) : (
                <button
                  type="button"
                  disabled={paused}
                  onClick={() => handleQuickAdd(p)}
                  className="w-full py-2 rounded-lg bg-[#1d2026] hover:bg-white hover:text-black text-white text-[11px] font-extrabold uppercase tracking-wider border border-[#3a3f47] transition-colors flex items-center justify-center gap-1 font-sans disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {justAdded ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                      <span>Added</span>
                    </>
                  ) : (
                    <>
                      <Plus className="w-3.5 h-3.5" />
                      <span>Quick Add</span>
                    </>
                  )}
                </button>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
