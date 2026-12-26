'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Plus, Check, RefreshCw, Truck } from 'lucide-react';
import type { Product } from '@/data/products';
import type { ProductSummary } from '@/data/product-summaries';
import { useCart } from '@/context/CartContext';
import { isStorePaused } from '@/lib/store-status';

type CardProduct = ProductSummary | Product;

interface ProductCardProps {
  product: CardProduct;
  priority?: boolean;
}

const COLOR_HEX_FALLBACK: Record<string, string> = {
  black: '#111317',
  'deep black': '#111317',
  charcoal: '#374151',
  white: '#f3f4f6',
  'candyfloss pink': '#f9a8d4',
  'calm pink': '#f472b6',
  pink: '#f472b6',
  'digital lavender': '#c4b5fd',
  lavender: '#c4b5fd',
  'ceil blue': '#60a5fa',
  blue: '#3b82f6',
};

function isSummary(p: CardProduct): p is ProductSummary {
  return 'variantCount' in p;
}

function normalizeCardData(product: CardProduct) {
  if (isSummary(product)) return product;

  const imgs = Array.from(
    new Set([product.featuredImage, ...(product.images || []).map((i) => i.src)].filter(Boolean))
  );
  const colorOpt = (product.options || []).find((o) => o.name.toLowerCase().includes('col'));
  const colors = (colorOpt?.values || []).map((name) => ({
    name,
    hex: COLOR_HEX_FALLBACK[name.toLowerCase()] || '#6b7280',
  }));
  const v0 = product.variants[0];
  const priceNum = parseFloat(product.startingPrice || v0?.price || '0') || 0;
  let badge: string | undefined;
  if (product.handle === 'swpa-dover-400-exclusive-hoodie') badge = 'Limited Drop';
  else if (product.handle.includes('440gsm')) badge = '440gsm Heavy';
  else if (product.handle.includes('kids') || product.handle.includes('baby')) badge = 'Zero-VAT Kids';
  else if (product.handle.startsWith('defund-bbc-')) badge = 'New Drop';

  return {
    id: product.id,
    handle: product.handle,
    title: product.title,
    vendor: product.vendor || 'SWPA Merch',
    product_type: product.product_type,
    startingPrice: product.startingPrice,
    featuredImage: product.featuredImage,
    hoverImage: imgs.length > 1 ? imgs[1] : undefined,
    colors,
    variantCount: product.variants.length,
    defaultVariant: v0
      ? {
          id: v0.id,
          price: v0.price,
          sku: v0.sku || 'SWPA-SKU',
          size: v0.option2 || (v0.option1 !== 'Default Title' ? v0.option1 : null),
          color: v0.option2 && v0.option1 !== 'Default Title' ? v0.option1 : null,
          image: v0.featured_image?.src || product.featuredImage,
        }
      : undefined,
    badge,
    freeUkDelivery: priceNum >= 60,
    isKids: product.handle.includes('kids') || product.handle.includes('baby'),
  };
}

function badgeStyle(badge: string): string {
  switch (badge) {
    case 'Best Seller':
      return 'bg-amber-400 text-black';
    case '440gsm Heavy':
      return 'bg-white text-black';
    case 'New Drop':
      return 'bg-[#c8102e] text-white';
    case 'Limited Drop':
      return 'bg-[#7f1d1d] text-[#fecaca] border border-[#dc2626]';
    case 'Zero-VAT Kids':
      return 'bg-sky-400 text-black';
    default:
      return 'bg-[#232730] text-white';
  }
}

export default function ProductCard({ product, priority = false }: ProductCardProps) {
  const item = normalizeCardData(product);
  const { addToCart } = useCart();
  const [showBack, setShowBack] = useState(false);
  const [justAdded, setJustAdded] = useState(false);
  const paused = isStorePaused();

  const canQuickAdd = item.variantCount === 1 && Boolean(item.defaultVariant) && !paused;
  const activeSrc = showBack && item.hoverImage ? item.hoverImage : item.featuredImage;

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (!item.defaultVariant || paused) return;
    addToCart(
      {
        productId: item.id,
        variantId: item.defaultVariant.id,
        title: item.title,
        handle: item.handle,
        price: parseFloat(item.defaultVariant.price),
        quantity: 1,
        sku: item.defaultVariant.sku,
        size: item.defaultVariant.size,
        color: item.defaultVariant.color,
        image: item.defaultVariant.image,
      },
      true
    );
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1600);
  };

  return (
    <div className="group relative flex flex-col rounded-xl bg-[#111318] border border-white/15 hover:border-white/55 transition-all duration-200 overflow-hidden shadow-md">
      {/* Studio Image Frame */}
      <Link
        href={`/products/${item.handle}`}
        className="aspect-square w-full bg-[#0a0c10] p-2.5 sm:p-4 flex items-center justify-center relative overflow-hidden"
        onMouseEnter={() => {
          if (item.hoverImage) setShowBack(true);
        }}
        onMouseLeave={() => setShowBack(false)}
      >
        {/* Top Badges */}
        <div className="absolute top-2 left-2 right-2 z-10 flex items-start justify-between gap-1 pointer-events-none">
          <div className="flex flex-col items-start gap-1">
            {item.badge && (
              <span
                className={`px-2 py-0.5 rounded text-[9px] sm:text-[10px] font-black uppercase tracking-wider font-sans shadow ${badgeStyle(item.badge)}`}
              >
                {item.badge}
              </span>
            )}
            {item.freeUkDelivery && (
              <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-emerald-950/90 border border-emerald-500/40 text-emerald-300 text-[9px] font-extrabold uppercase tracking-wider font-sans">
                <Truck className="w-2.5 h-2.5" />
                <span>Free UK Delivery</span>
              </span>
            )}
          </div>
        </div>

        <img
          src={activeSrc}
          alt={`${item.title} — Official SWPA Merch ${item.product_type}`}
          width={400}
          height={400}
          className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
          loading={priority ? 'eager' : 'lazy'}
          fetchPriority={priority ? 'high' : undefined}
          decoding="async"
        />

        {/* Mobile/Touch Front-Back Flip Toggle */}
        {item.hoverImage && (
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              setShowBack((prev) => !prev);
            }}
            aria-label={showBack ? `Show front of ${item.title}` : `Show back print of ${item.title}`}
            className="absolute bottom-2 right-2 z-10 inline-flex items-center gap-1 px-2 py-1 rounded-full bg-black/75 hover:bg-white hover:text-black text-[9px] font-extrabold uppercase tracking-wider text-white border border-white/20 backdrop-blur-sm transition-colors font-sans"
          >
            <RefreshCw className="w-2.5 h-2.5" />
            <span>{showBack ? 'Front' : 'Back'}</span>
          </button>
        )}
      </Link>

      {/* Details */}
      <div className="p-2.5 sm:p-4 flex-1 flex flex-col justify-between gap-2 sm:gap-2.5 min-w-0">
        <Link href={`/products/${item.handle}`} className="min-w-0 block">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[10px] sm:text-[11px] font-bold text-[#aeb5bf] uppercase tracking-wider block font-sans truncate">
              {item.vendor}
            </span>
            {item.colors.length > 1 && (
              <div className="flex items-center gap-1 shrink-0" aria-label={`Available in ${item.colors.length} colours`}>
                {item.colors.slice(0, 4).map((c) => (
                  <span
                    key={c.name}
                    title={c.name}
                    className="w-2.5 h-2.5 rounded-full border border-white/40"
                    style={{ backgroundColor: c.hex }}
                  />
                ))}
              </div>
            )}
          </div>
          <p className="text-xs sm:text-sm font-bold text-white group-hover:text-gray-200 line-clamp-2 leading-snug mt-1 font-sans break-words">
            {item.title}
          </p>
        </Link>

        <div className="pt-2 border-t border-white/10 flex items-center justify-between gap-2">
          <div className="flex items-baseline gap-1.5">
            <span className="text-xl sm:text-2xl font-normal text-white font-bebas tracking-wide leading-none">
              £{item.startingPrice}
            </span>
          </div>

          {canQuickAdd ? (
            <button
              type="button"
              onClick={handleQuickAdd}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md bg-white hover:bg-gray-200 text-black text-[10px] sm:text-[11px] font-black uppercase tracking-wider transition-colors font-sans shrink-0"
            >
              {justAdded ? (
                <>
                  <Check className="w-3 h-3 text-emerald-700" />
                  <span>Added</span>
                </>
              ) : (
                <>
                  <Plus className="w-3 h-3" />
                  <span>Add</span>
                </>
              )}
            </button>
          ) : (
            <Link
              href={`/products/${item.handle}`}
              className="text-[10px] sm:text-xs text-[#d1d5db] hover:text-white font-semibold font-sans whitespace-nowrap"
            >
              {item.variantCount > 1 ? `${item.variantCount} Options` : 'View'}
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
