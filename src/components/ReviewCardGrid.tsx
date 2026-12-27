'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { Star, X, ChevronLeft, ChevronRight } from 'lucide-react';
import type { GoogleReviewItem } from '@/data/reviews';

interface ReviewCardGridProps {
  reviews: GoogleReviewItem[];
  mapsUrl?: string;
  compact?: boolean;
  highlightHandle?: string;
}

interface LightboxState {
  photos: string[];
  index: number;
  authorName: string;
  text: string;
  rating: number;
}

function ReviewerAvatar({ name, photo }: { name: string; photo?: string }) {
  const [failed, setFailed] = useState(false);

  if (photo && !failed) {
    return (
      <img
        src={photo}
        alt={name}
        width={32}
        height={32}
        className="w-8 h-8 rounded-full object-cover border border-white/15 shrink-0"
        loading="lazy"
        decoding="async"
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
      />
    );
  }

  return (
    <div className="w-8 h-8 rounded-full bg-[#1a1c22] border border-white/15 flex items-center justify-center text-xs font-semibold text-white shrink-0">
      {name.charAt(0).toUpperCase()}
    </div>
  );
}

export default function ReviewCardGrid({
  reviews,
  compact = false,
  highlightHandle,
}: ReviewCardGridProps) {
  const [lightbox, setLightbox] = useState<LightboxState | null>(null);

  useEffect(() => {
    if (!lightbox) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightbox(null);
      if (e.key === 'ArrowRight' && lightbox.photos.length > 1) {
        setLightbox((prev) =>
          prev ? { ...prev, index: (prev.index + 1) % prev.photos.length } : null
        );
      }
      if (e.key === 'ArrowLeft' && lightbox.photos.length > 1) {
        setLightbox((prev) =>
          prev
            ? { ...prev, index: (prev.index - 1 + prev.photos.length) % prev.photos.length }
            : null
        );
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightbox]);

  if (reviews.length === 0) return null;

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {reviews.map((rev, idx) => {
          const customerPhotos = Array.isArray(rev.photos) ? rev.photos.filter(Boolean) : [];
          const orderedProducts =
            rev.matchedProducts && rev.matchedProducts.length > 0
              ? rev.matchedProducts
              : rev.productHandle && rev.productTitle && rev.productImage
                ? [{ handle: rev.productHandle, title: rev.productTitle, image: rev.productImage, price: '' }]
                : [];
          const isThisItem = Boolean(
            highlightHandle &&
              (rev.productHandle === highlightHandle ||
                orderedProducts.some((p) => p.handle === highlightHandle))
          );

          return (
            <article
              key={`${rev.authorName}-${idx}`}
              className={`rounded-lg border p-5 flex flex-col justify-between gap-4 transition-colors ${
                isThisItem
                  ? 'bg-[#0e1412] border-emerald-500/40'
                  : 'bg-[#0d0e11] border-white/10 hover:border-white/25'
              }`}
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <ReviewerAvatar name={rev.authorName} photo={rev.authorPhoto} />
                    <span className="text-xs font-semibold text-white truncate font-sans">
                      {rev.authorName}
                    </span>
                  </div>
                  <div className="flex items-center gap-0.5 shrink-0" aria-label={`${rev.rating} out of 5 stars`}>
                    {Array.from({ length: rev.rating }).map((_, i) => (
                      <Star key={i} className="w-3 h-3 fill-[#e5e7eb] text-[#e5e7eb]" />
                    ))}
                  </div>
                </div>

                <p className={`text-xs sm:text-[13px] text-[#d1d5db] leading-relaxed font-sans ${compact ? 'line-clamp-4' : ''}`}>
                  &ldquo;{rev.text}&rdquo;
                </p>

                {customerPhotos.length > 0 && (
                  <div
                    className={`grid gap-2 ${
                      customerPhotos.length === 1 ? 'grid-cols-1' : 'grid-cols-2'
                    }`}
                  >
                    {customerPhotos.slice(0, 2).map((src, pIdx) => (
                      <button
                        key={`${src}-${pIdx}`}
                        type="button"
                        onClick={() =>
                          setLightbox({
                            photos: customerPhotos,
                            index: pIdx,
                            authorName: rev.authorName,
                            text: rev.text,
                            rating: rev.rating,
                          })
                        }
                        className="overflow-hidden rounded-md border border-white/10 bg-black aspect-[4/3]"
                        aria-label={`View photo from ${rev.authorName}`}
                      >
                        <img
                          src={src}
                          alt={`Photo by ${rev.authorName}`}
                          loading="lazy"
                          decoding="async"
                          className="w-full h-full object-cover hover:scale-105 transition-transform"
                        />
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {orderedProducts.length > 0 && (
                <div className="pt-3 border-t border-white/10 flex items-center gap-2">
                  {orderedProducts.slice(0, 2).map((prod) => (
                    <Link
                      key={prod.handle}
                      href={`/products/${prod.handle}`}
                      title={prod.title}
                      aria-label={prod.title}
                      className="group w-12 h-12 rounded-md bg-white p-1 shrink-0 overflow-hidden border border-white/15 hover:scale-105 transition-transform"
                    >
                      <img
                        src={prod.image}
                        alt={prod.title}
                        width={48}
                        height={48}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-contain"
                      />
                    </Link>
                  ))}
                </div>
              )}
            </article>
          );
        })}
      </div>

      {lightbox && (
        <div
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setLightbox(null)}
          role="dialog"
          aria-modal="true"
          aria-label={`Photo by ${lightbox.authorName}`}
        >
          <div
            className="relative w-full max-w-2xl rounded-xl bg-[#0e1014] border border-white/15 overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightbox(null)}
              aria-label="Close"
              className="absolute top-3 right-3 z-10 w-9 h-9 rounded-full bg-black/75 hover:bg-white hover:text-black text-white flex items-center justify-center"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="relative bg-black flex items-center justify-center max-h-[70vh]">
              <img
                src={lightbox.photos[lightbox.index]}
                alt={`Photo by ${lightbox.authorName}`}
                className="max-h-[70vh] w-auto object-contain"
              />
              {lightbox.photos.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setLightbox((prev) =>
                        prev
                          ? { ...prev, index: (prev.index - 1 + prev.photos.length) % prev.photos.length }
                          : null
                      )
                    }
                    aria-label="Previous"
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/75 text-white flex items-center justify-center"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setLightbox((prev) =>
                        prev ? { ...prev, index: (prev.index + 1) % prev.photos.length } : null
                      )
                    }
                    aria-label="Next"
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/75 text-white flex items-center justify-center"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>

            <div className="p-4 border-t border-white/10 font-sans space-y-1">
              <div className="text-xs font-semibold text-white">{lightbox.authorName}</div>
              <p className="text-xs text-[#d1d5db]">&ldquo;{lightbox.text}&rdquo;</p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
