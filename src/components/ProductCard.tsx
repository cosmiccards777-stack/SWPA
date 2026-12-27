'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { RefreshCw } from 'lucide-react';
import type { Product } from '@/data/products';
import type { ProductSummary } from '@/data/product-summaries';

type CardProduct = ProductSummary | Product;

interface ProductCardProps {
  product: CardProduct;
  priority?: boolean;
}

const COLOR_HEX_FALLBACK: Record<string, string> = {
  black: '#111317',
  'deep black': '#111317',
  charcoal: '#374151',
  white: '#e5e7eb',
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

  return {
    id: product.id,
    handle: product.handle,
    title: product.title,
    product_type: product.product_type,
    startingPrice: product.startingPrice,
    featuredImage: product.featuredImage,
    hoverImage: imgs.length > 1 ? imgs[1] : undefined,
    colors,
  };
}

export default function ProductCard({ product, priority = false }: ProductCardProps) {
  const item = normalizeCardData(product);
  const [showBack, setShowBack] = useState(false);

  const activeSrc = showBack && item.hoverImage ? item.hoverImage : item.featuredImage;

  return (
    <Link
      href={`/products/${item.handle}`}
      className="group flex flex-col rounded-lg bg-[#121419] border border-white/15 hover:border-white/40 transition-colors overflow-hidden"
      onMouseEnter={() => {
        if (item.hoverImage) setShowBack(true);
      }}
      onMouseLeave={() => setShowBack(false)}
    >
      {/* Unified soft-stone studio stage with multiply blend so every white backdrop melts seamlessly */}
      <div className="aspect-[4/5] w-full bg-[#f1f2f4] p-2 sm:p-3 flex items-center justify-center relative overflow-hidden">
        <img
          src={activeSrc}
          alt={item.title}
          width={500}
          height={625}
          className="w-full h-full object-contain mix-blend-multiply group-hover:scale-[1.03] transition-transform duration-300"
          loading={priority ? 'eager' : 'lazy'}
          fetchPriority={priority ? 'high' : undefined}
          decoding="async"
        />

        {item.hoverImage && (
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              setShowBack((prev) => !prev);
            }}
            aria-label={showBack ? `Show front of ${item.title}` : `Show back of ${item.title}`}
            className="absolute bottom-2.5 right-2.5 z-10 w-8 h-8 rounded-full bg-black/80 hover:bg-black text-white flex items-center justify-center opacity-80 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity"
          >
            <RefreshCw className="w-3.5 h-3.5" />
          </button>
        )}
      </div>

      {/* Clear, high-contrast meta footer — 2-line readable title + dedicated price row */}
      <div className="px-3.5 py-3.5 sm:px-4 sm:py-4 border-t border-white/10 flex-1 flex flex-col justify-between gap-2.5 min-w-0">
        <p className="text-[13px] sm:text-[15px] font-semibold text-white leading-snug line-clamp-2 font-sans">
          {item.title}
        </p>

        <div className="flex items-center justify-between gap-2">
          <span className="text-[15px] sm:text-[17px] font-bold text-white tracking-tight font-sans">
            £{item.startingPrice}
          </span>

          {item.colors.length > 1 && (
            <div className="flex items-center gap-1.5" aria-label={`${item.colors.length} colours`}>
              {item.colors.slice(0, 4).map((c) => (
                <span
                  key={c.name}
                  title={c.name}
                  className="w-3 h-3 rounded-full border border-white/35"
                  style={{ backgroundColor: c.hex }}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </Link>
  );
}
