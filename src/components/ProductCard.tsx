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
      className="group flex flex-col rounded-lg bg-[#0d0e11] border border-white/10 hover:border-white/30 transition-colors overflow-hidden"
      onMouseEnter={() => {
        if (item.hoverImage) setShowBack(true);
      }}
      onMouseLeave={() => setShowBack(false)}
    >
      {/* Seamless studio white image canvas — eliminates harsh white-box-in-black-box framing */}
      <div className="aspect-[4/5] w-full bg-white p-3 sm:p-5 flex items-center justify-center relative overflow-hidden">
        <img
          src={activeSrc}
          alt={item.title}
          width={400}
          height={500}
          className="w-full h-full object-contain group-hover:scale-[1.03] transition-transform duration-300"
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
            className="absolute bottom-2.5 right-2.5 z-10 w-7 h-7 rounded-full bg-black/75 hover:bg-black text-white flex items-center justify-center opacity-75 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity"
          >
            <RefreshCw className="w-3.5 h-3.5" />
          </button>
        )}
      </div>

      {/* Minimal editorial meta footer */}
      <div className="px-3 py-3 sm:px-4 sm:py-3.5 flex flex-col gap-1.5 min-w-0">
        <div className="flex items-start justify-between gap-2">
          <p className="text-xs sm:text-[13px] font-medium text-[#f3f4f6] group-hover:text-white line-clamp-1 leading-snug font-sans">
            {item.title}
          </p>
          <span className="text-xs sm:text-[13px] font-semibold text-[#c5c9cf] font-sans shrink-0">
            £{item.startingPrice}
          </span>
        </div>

        {item.colors.length > 1 && (
          <div className="flex items-center gap-1.5 pt-0.5" aria-label={`${item.colors.length} colours`}>
            {item.colors.slice(0, 4).map((c) => (
              <span
                key={c.name}
                title={c.name}
                className="w-2.5 h-2.5 rounded-full border border-white/30"
                style={{ backgroundColor: c.hex }}
              />
            ))}
          </div>
        )}
      </div>
    </Link>
  );
}
