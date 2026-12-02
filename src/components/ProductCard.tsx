import React from 'react';
import Link from 'next/link';
import { Product } from '@/data/products';

interface ProductCardProps {
  product: Product;
}

function optimizeCardImage(src: string): string {
  if (src.includes('cdn.shopify.com')) {
    return `${src}${src.includes('?') ? '&' : '?'}width=600`;
  }
  return src;
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <Link
      href={`/products/${product.handle}`}
      className="group flex flex-col rounded-lg bg-[#141618] border-2 border-[#33373e] hover:border-white transition-all duration-200 overflow-hidden shadow-md"
    >
      {/* Product Image */}
      <div className="aspect-square w-full bg-[#0a0b0d] p-2.5 sm:p-4 flex items-center justify-center relative overflow-hidden">
        <img
          src={optimizeCardImage(product.featuredImage)}
          alt={product.title}
          className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
          loading="lazy"
          decoding="async"
        />
      </div>

      {/* Details */}
      <div className="p-2.5 sm:p-4 flex-1 flex flex-col justify-between gap-2 sm:gap-3 min-w-0">
        <div className="min-w-0">
          <span className="text-[10px] sm:text-[11px] font-bold text-[#c5c9cf] uppercase tracking-wider block font-sans truncate">
            {product.vendor || 'SWPA Merch'}
          </span>
          <h3 className="text-xs sm:text-base font-bold text-white group-hover:text-gray-200 line-clamp-2 leading-snug mt-0.5 sm:mt-1 font-sans break-words">
            {product.title}
          </h3>
        </div>

        <div className="pt-2 border-t border-[#2d3137] flex flex-wrap items-baseline justify-between gap-x-2 gap-y-0.5">
          <span className="text-xl sm:text-2xl font-normal text-white font-bebas tracking-wide leading-none">
            £{product.startingPrice}
          </span>
          <span className="text-[10px] sm:text-xs text-[#d1d5db] font-semibold font-sans whitespace-nowrap">
            {product.variants.length > 1 ? `${product.variants.length} Options` : 'In Stock'}
          </span>
        </div>
      </div>
    </Link>
  );
}
