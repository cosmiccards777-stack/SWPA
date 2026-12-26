'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import {
  Sparkles,
  ChevronDown,
  Ruler,
  Share2,
  Check,
  Package,
  Truck,
  Tag,
  Clock,
} from 'lucide-react';
import { PRODUCT_SUMMARIES, ProductSummary } from '@/data/product-summaries';
import { HOME_FAQS } from '@/data/faqs';
import ProductCard from '@/components/ProductCard';
import SizeGuideModal from '@/components/SizeGuideModal';
import { useCart } from '@/context/CartContext';
import { isStorePaused } from '@/lib/store-status';

const DROP_CAPSULES: { id: string; label: string; subtitle: string; handles: string[] }[] = [
  {
    id: 'defund-bbc',
    label: 'Defund The BBC',
    subtitle: 'Our viral #2 UK non-branded slogan range — 6 UK-printed pieces.',
    handles: [
      'defund-bbc-hoodie',
      'defund-bbc-t-shirt',
      'defund-bbc-cap',
      'defund-bbc-mug',
      'defund-bbc-leg-joggers',
      'defund-bbc-cuffed-joggers',
    ],
  },
  {
    id: 'night-patrol',
    label: 'Night Patrol',
    subtitle: 'Signature dark heavyweight pullover & zip hoodies with full back crest.',
    handles: [
      'original-swpa-night-patrol-hoodie',
      'awdis-college-hoodie-black-night-patrol-hoodie-mens',
      'awdis-college-hoodie-swpa-womens-night-patrol-hoodie',
      'swpa-printed-zip-up-hoodie',
    ],
  },
  {
    id: 'lioness',
    label: "Women's Lioness",
    subtitle: "Women's-fit hoodies, fitted tees, stretch cargos & Lioness mugs.",
    handles: [
      'awdis-college-hoodie-7691-7691',
      'swpa-womens-heavyweight-440gsm-hoodie',
      'swpa-womens-lioness-t-shirt',
      'womens-plain-black-stretch-cargo-trousers',
    ],
  },
  {
    id: 'heavy-440',
    label: '440gsm Winter',
    subtitle: 'Ultra-heavyweight 440gsm hoodies — qualifies for FREE UK delivery on its own.',
    handles: [
      'swpa-heavyweight-440gsm-hoodie',
      'swpa-womens-heavyweight-440gsm-hoodie',
      'swpa-stainless-travel-mug',
      'swpa-snood',
    ],
  },
];

const STICKER_HANDLES = [
  'swpa-weatherproof-car-sticker-3-4in',
  'swpa-stop-the-boats-rectangular-car-sticker',
  'swpa-whose-streets-our-streets-car-sticker',
  'swpa-stop-the-boats-round-car-sticker',
];

export function DropCapsulesSection() {
  const [activeId, setActiveId] = useState(DROP_CAPSULES[0].id);
  const current = DROP_CAPSULES.find((c) => c.id === activeId) || DROP_CAPSULES[0];

  const items = useMemo(
    () =>
      current.handles
        .map((h) => PRODUCT_SUMMARIES.find((p) => p.handle === h))
        .filter((p): p is ProductSummary => Boolean(p)),
    [current]
  );

  return (
    <section className="bg-[#0a0c10] border-y border-white/10 py-10 sm:py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <p className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#ff6b81] font-sans mb-1">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Shop The Drop</span>
            </p>
            <h2 className="text-3xl sm:text-4xl font-normal text-white uppercase font-bebas tracking-wider leading-none">
              Featured Capsules &amp; Limited Ranges
            </h2>
            <p className="text-xs sm:text-sm text-[#c5c9cf] font-sans mt-1.5">{current.subtitle}</p>
          </div>

          <div className="flex gap-2 overflow-x-auto pb-1 -mx-4 px-4 sm:mx-0 sm:px-0">
            {DROP_CAPSULES.map((cap) => (
              <button
                key={cap.id}
                type="button"
                onClick={() => setActiveId(cap.id)}
                className={`min-h-[40px] px-4 py-2 rounded-full text-xs font-extrabold uppercase tracking-wider whitespace-nowrap border transition-colors font-sans ${
                  cap.id === activeId
                    ? 'bg-[#c8102e] border-[#c8102e] text-white'
                    : 'bg-[#12151c] border-white/15 text-[#d1d5db] hover:border-white hover:text-white'
                }`}
              >
                {cap.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
          {items.slice(0, 4).map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}

export function BundlesStrip() {
  const { addToCart } = useCart();
  const [packAdded, setPackAdded] = useState(false);
  const paused = isStorePaused();

  const handleAddStickerPack = () => {
    if (paused) return;
    for (const h of STICKER_HANDLES) {
      const p = PRODUCT_SUMMARIES.find((item) => item.handle === h);
      const v = p?.defaultVariant;
      if (!p || !v) continue;
      addToCart(
        {
          productId: p.id,
          variantId: v.id,
          title: p.title,
          handle: p.handle,
          price: parseFloat(v.price),
          quantity: 1,
          sku: v.sku,
          size: v.size,
          color: v.color,
          image: v.image,
        },
        false
      );
    }
    setPackAdded(true);
    setTimeout(() => setPackAdded(false), 2000);
  };

  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex items-end justify-between gap-2 mb-4">
        <div>
          <p className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-emerald-400 font-sans">
            Automatic Multi-Buy Savings
          </p>
          <h2 className="text-3xl sm:text-4xl font-normal text-white uppercase font-bebas tracking-wider leading-none mt-1">
            Bundles &amp; Deals (Auto-Applied In Cart)
          </h2>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs font-sans">
        <Link
          href="/collections/hoodies"
          className="rounded-xl bg-[#111318] border border-white/15 hover:border-emerald-400/60 p-4 flex flex-col justify-between gap-2 transition-colors"
        >
          <div className="space-y-1">
            <span className="inline-flex items-center gap-1 text-[10px] font-black uppercase tracking-wider text-emerald-400">
              <Tag className="w-3 h-3" />
              <span>Save £5.00 Automatically</span>
            </span>
            <h3 className="text-xl font-bebas uppercase text-white tracking-wider">2+ Hoodies Multi-Buy</h3>
            <p className="text-[#c5c9cf] leading-snug">
              Mix any 2 SWPA hoodies &amp; save £5 automatically — plus unlock FREE UK delivery!
            </p>
          </div>
          <span className="text-[11px] font-extrabold uppercase tracking-wider text-white">Shop Hoodies →</span>
        </Link>

        <Link
          href="/collections/hoodies"
          className="rounded-xl bg-[#111318] border border-white/15 hover:border-emerald-400/60 p-4 flex flex-col justify-between gap-2 transition-colors"
        >
          <div className="space-y-1">
            <span className="inline-flex items-center gap-1 text-[10px] font-black uppercase tracking-wider text-amber-300">
              <Package className="w-3 h-3" />
              <span>Save £5.00 Automatically</span>
            </span>
            <h3 className="text-xl font-bebas uppercase text-white tracking-wider">Winter Patrol Bundle</h3>
            <p className="text-[#c5c9cf] leading-snug">
              Pair any hoodie with a Snood, Cap, or Travel Mug and save £5 at checkout.
            </p>
          </div>
          <span className="text-[11px] font-extrabold uppercase tracking-wider text-white">Build Bundle →</span>
        </Link>

        <div className="rounded-xl bg-[#14171f] border border-emerald-500/35 p-4 flex flex-col justify-between gap-3">
          <div className="space-y-1">
            <span className="inline-flex items-center gap-1 text-[10px] font-black uppercase tracking-wider text-emerald-400">
              <Sparkles className="w-3 h-3" />
              <span>Save £4.97 Instantly</span>
            </span>
            <h3 className="text-xl font-bebas uppercase text-white tracking-wider">All 4 Car Stickers — £14.99</h3>
            <p className="text-[#c5c9cf] leading-snug">
              All 4 weatherproof vinyl stickers for £14.99 (normally £19.96).
            </p>
          </div>
          <button
            type="button"
            disabled={paused}
            onClick={handleAddStickerPack}
            className="w-full py-2 rounded-lg bg-white hover:bg-gray-200 text-black text-[11px] font-black uppercase tracking-wider transition-colors disabled:opacity-50"
          >
            {packAdded ? 'Added 4-Pack to Cart ✓' : '+ Add All 4 Stickers'}
          </button>
        </div>

        <Link
          href="/collections/all"
          className="rounded-xl bg-[#111318] border border-white/15 hover:border-white/50 p-4 flex flex-col justify-between gap-2 transition-colors"
        >
          <div className="space-y-1">
            <span className="inline-flex items-center gap-1 text-[10px] font-black uppercase tracking-wider text-sky-300">
              <Truck className="w-3 h-3" />
              <span>UK Orders £60+</span>
            </span>
            <h3 className="text-xl font-bebas uppercase text-white tracking-wider">Free Royal Mail Tracked</h3>
            <p className="text-[#c5c9cf] leading-snug">
              Every 440gsm Winter Hoodie (£62.99) or 2-item order ships tracked UK FREE.
            </p>
          </div>
          <span className="text-[11px] font-extrabold uppercase tracking-wider text-white">Shop Store →</span>
        </Link>
      </div>
    </section>
  );
}

export function RecentlyViewedStrip() {
  const [recent, setRecent] = useState<ProductSummary[]>([]);

  useEffect(() => {
    try {
      const raw = localStorage.getItem('swpa_recently_viewed');
      if (!raw) return;
      const handles: string[] = JSON.parse(raw);
      if (!Array.isArray(handles)) return;
      const found = handles
        .map((h) => PRODUCT_SUMMARIES.find((p) => p.handle === h))
        .filter((p): p is ProductSummary => Boolean(p))
        .slice(0, 4);
      setRecent(found);
    } catch {}
  }, []);

  if (recent.length === 0) return null;

  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex items-center gap-2 mb-4">
        <Clock className="w-4 h-4 text-[#c5c9cf]" />
        <h2 className="text-2xl sm:text-3xl font-normal text-white uppercase font-bebas tracking-wider leading-none">
          Pick Up Where You Left Off
        </h2>
      </div>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
        {recent.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </section>
  );
}

export function HomeQuickActionsRow() {
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false);
  const [shared, setShared] = useState(false);

  const handleShare = async () => {
    const shareData = {
      title: 'Official SWPA Merch — South West Patriots Alliance UK Store',
      text: 'Check out official heavyweight UK-printed SWPA hoodies, tees & supporter gear:',
      url: 'https://swpamerch.uk',
    };
    try {
      if (navigator.share) {
        await navigator.share(shareData);
      } else {
        await navigator.clipboard.writeText('https://swpamerch.uk');
        setShared(true);
        setTimeout(() => setShared(false), 2200);
      }
    } catch {}
  };

  return (
    <>
      <div className="flex flex-wrap items-center justify-center gap-2.5 pt-3">
        <button
          type="button"
          onClick={() => setSizeGuideOpen(true)}
          className="inline-flex items-center gap-1.5 min-h-[40px] px-4 py-2 rounded-full bg-[#151820] hover:bg-white hover:text-black border border-white/20 text-xs font-bold uppercase tracking-wider text-white transition-colors font-sans"
        >
          <Ruler className="w-3.5 h-3.5" />
          <span>UK Size Guide (XS–5XL)</span>
        </button>

        <Link
          href="/return-policy"
          className="inline-flex items-center gap-1.5 min-h-[40px] px-4 py-2 rounded-full bg-[#151820] hover:bg-white hover:text-black border border-white/20 text-xs font-bold uppercase tracking-wider text-white transition-colors font-sans"
        >
          <span>30-Day Returns Policy</span>
        </Link>

        <button
          type="button"
          onClick={handleShare}
          className="inline-flex items-center gap-1.5 min-h-[40px] px-4 py-2 rounded-full bg-[#151820] hover:bg-emerald-500 hover:text-black border border-white/20 text-xs font-bold uppercase tracking-wider text-emerald-300 transition-colors font-sans"
        >
          {shared ? <Check className="w-3.5 h-3.5" /> : <Share2 className="w-3.5 h-3.5" />}
          <span>{shared ? 'Link Copied!' : 'Share Store'}</span>
        </button>
      </div>

      <SizeGuideModal isOpen={sizeGuideOpen} onClose={() => setSizeGuideOpen(false)} />
    </>
  );
}

export function HomeFaqAccordion() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-6">
        <p className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#aeb5bf] font-sans">
          Common Questions
        </p>
        <h2 className="text-3xl sm:text-4xl font-normal text-white uppercase font-bebas tracking-wider mt-1">
          Sizing, Delivery &amp; Returns FAQ
        </h2>
      </div>

      <div className="space-y-2.5">
        {HOME_FAQS.map((item, idx) => {
          const open = openIdx === idx;
          return (
            <div
              key={item.q}
              className="rounded-xl bg-[#111318] border border-white/15 overflow-hidden font-sans"
            >
              <button
                type="button"
                onClick={() => setOpenIdx(open ? null : idx)}
                aria-expanded={open}
                className="w-full px-4 sm:px-5 py-4 text-left flex items-center justify-between gap-3 hover:bg-white/[0.03] transition-colors"
              >
                <span className="text-xs sm:text-sm font-bold text-white leading-snug">{item.q}</span>
                <ChevronDown
                  className={`w-4 h-4 text-[#c5c9cf] shrink-0 transition-transform duration-200 ${
                    open ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {open && (
                <div className="px-4 sm:px-5 pb-4 text-xs sm:text-[13px] text-[#d1d5db] leading-relaxed border-t border-white/10 pt-3">
                  {item.a}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
