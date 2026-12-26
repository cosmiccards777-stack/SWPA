'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { Star, X, ChevronLeft, ChevronRight, Camera, ExternalLink, ShoppingBag, CheckCircle2 } from 'lucide-react';
import type { GoogleReviewItem } from '@/data/reviews';
import { GOOGLE_MAPS_URL } from '@/data/reviews';

interface ReviewCardGridProps {
  reviews: GoogleReviewItem[];
  mapsUrl?: string;
  compact?: boolean;
  /** Highlight reviews that match this specific product handle on a product detail page. */
  highlightHandle?: string;
}

interface LightboxState {
  photos: string[];
  index: number;
  authorName: string;
  text: string;
  rating: number;
}

function ReviewerAvatar({ name, photo, compact }: { name: string; photo?: string; compact?: boolean }) {
  const [failed, setFailed] = useState(false);
  const sizeClass = compact ? 'w-7 h-7' : 'w-9 h-9';

  if (photo && !failed) {
    return (
      <img
        src={photo}
        alt={`${name} Google profile`}
        width={compact ? 28 : 36}
        height={compact ? 28 : 36}
        className={`${sizeClass} rounded-full object-cover border border-[#373c44] shrink-0`}
        loading="lazy"
        decoding="async"
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
      />
    );
  }

  return (
    <div
      className={`${sizeClass} rounded-full bg-[#1e222b] border border-[#373c44] flex items-center justify-center text-xs font-black text-white shrink-0`}
    >
      {name.charAt(0).toUpperCase()}
    </div>
  );
}

export default function ReviewCardGrid({
  reviews,
  mapsUrl,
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
              className={`rounded-xl ${
                isThisItem
                  ? 'bg-[#101815] border-emerald-500/50 ring-1 ring-emerald-500/20'
                  : compact
                    ? 'bg-[#111318] border-[#262a33]'
                    : 'bg-[#0b0d11] border-[#232730]'
              } border p-4 sm:p-5 flex flex-col justify-between gap-3.5 hover:border-[#3c424f] transition-colors`}
            >
              <div className="space-y-3">
                {isThisItem && (
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-500/40 text-[10px] font-extrabold uppercase tracking-wider text-emerald-300 font-sans">
                    <CheckCircle2 className="w-3 h-3" />
                    <span>Verified Buyer of This Item</span>
                  </div>
                )}

                {/* Reviewer Header */}
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <ReviewerAvatar name={rev.authorName} photo={rev.authorPhoto} compact={compact} />
                    <div className="min-w-0">
                      <div className="text-xs font-bold text-white truncate font-sans">{rev.authorName}</div>
                      <div className="text-[10px] text-[#a3aab4] font-sans">{rev.relativeTime}</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-0.5 shrink-0" aria-label={`${rev.rating} out of 5 stars`}>
                    {Array.from({ length: rev.rating }).map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-[#fbbc04] text-[#fbbc04]" />
                    ))}
                  </div>
                </div>

                {/* Review Quote */}
                <p
                  className={`text-xs sm:text-[13px] text-[#e5e7eb] leading-relaxed font-sans ${
                    compact ? 'line-clamp-4' : 'line-clamp-6'
                  }`}
                >
                  &ldquo;{rev.text}&rdquo;
                </p>

                {/* Paired Customer Photos (tap to open lightbox) */}
                {customerPhotos.length > 0 && (
                  <div
                    className={`grid gap-2 pt-1 ${
                      customerPhotos.length === 1
                        ? 'grid-cols-1'
                        : customerPhotos.length === 2
                          ? 'grid-cols-2'
                          : 'grid-cols-3'
                    }`}
                  >
                    {customerPhotos.slice(0, 3).map((src, pIdx) => (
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
                        className="group relative overflow-hidden rounded-lg border border-[#2d323d] bg-[#08090a] aspect-[4/3] focus:outline-none focus:ring-2 focus:ring-white"
                        aria-label={`View photo ${pIdx + 1} from ${rev.authorName}`}
                      >
                        <img
                          src={src}
                          alt={`Customer review photo by ${rev.authorName}`}
                          loading="lazy"
                          decoding="async"
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
                        />
                        {pIdx === 2 && customerPhotos.length > 3 && (
                          <span className="absolute inset-0 bg-black/65 flex items-center justify-center text-xs font-black text-white font-sans">
                            +{customerPhotos.length - 3}
                          </span>
                        )}
                      </button>
                    ))}
                  </div>
                )}

                {/* Auto-Matched Purchased Product Card(s) from Live Inkthreadable Orders */}
                {orderedProducts.length > 0 && (
                  <div className="space-y-1.5 pt-1">
                    {orderedProducts.slice(0, 2).map((prod) => (
                      <Link
                        key={prod.handle}
                        href={`/products/${prod.handle}`}
                        className="group flex items-center gap-2.5 rounded-lg bg-[#14171e] border border-[#282e39] hover:border-white/50 p-2 transition-colors"
                      >
                        <div className="w-12 h-12 rounded-md bg-[#08090a] border border-[#22262e] p-1 shrink-0 overflow-hidden">
                          <img
                            src={prod.image}
                            alt={prod.title}
                            width={48}
                            height={48}
                            loading="lazy"
                            decoding="async"
                            className="w-full h-full object-contain group-hover:scale-105 transition-transform"
                          />
                        </div>
                        <div className="min-w-0 flex-1 font-sans">
                          <div className="inline-flex items-center gap-1 text-[9px] font-extrabold uppercase tracking-wider text-emerald-400">
                            <ShoppingBag className="w-2.5 h-2.5" />
                            <span>Verified Purchase</span>
                          </div>
                          <div className="text-[11px] font-bold text-white truncate group-hover:underline">
                            {prod.title}
                          </div>
                          {prod.price && (
                            <div className="text-[10px] font-semibold text-[#b8bec8]">
                              £{prod.price} · View Item →
                            </div>
                          )}
                        </div>
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              {/* Footer */}
              <div className="flex items-center justify-between gap-2 pt-2 border-t border-[#1b1f27]">
                <a
                  href={mapsUrl || GOOGLE_MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-emerald-400/95 hover:text-emerald-300 font-sans"
                >
                  <span>Verified Google Review</span>
                  <ExternalLink className="w-2.5 h-2.5" />
                </a>

                {customerPhotos.length > 0 && (
                  <span className="inline-flex items-center gap-1 text-[10px] text-[#a3aab4] font-sans">
                    <Camera className="w-3 h-3" />
                    <span>{customerPhotos.length}</span>
                  </span>
                )}
              </div>
            </article>
          );
        })}
      </div>

      {/* Tap-to-Zoom Lightbox for Paired Review Photos */}
      {lightbox && (
        <div
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setLightbox(null)}
          role="dialog"
          aria-modal="true"
          aria-label={`Review photo by ${lightbox.authorName}`}
        >
          <div
            className="relative w-full max-w-2xl rounded-xl bg-[#111318] border border-[#333842] overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightbox(null)}
              aria-label="Close photo"
              className="absolute top-3 right-3 z-10 w-9 h-9 rounded-full bg-black/75 hover:bg-white hover:text-black text-white flex items-center justify-center transition-colors"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="relative bg-black flex items-center justify-center max-h-[70vh]">
              <img
                src={lightbox.photos[lightbox.index]}
                alt={`Review photo by ${lightbox.authorName}`}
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
                    aria-label="Previous photo"
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/75 hover:bg-white hover:text-black text-white flex items-center justify-center transition-colors"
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
                    aria-label="Next photo"
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/75 hover:bg-white hover:text-black text-white flex items-center justify-center transition-colors"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>

            <div className="p-4 sm:p-5 border-t border-[#232730] space-y-1.5 font-sans">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold text-white">{lightbox.authorName}</span>
                <div className="flex items-center gap-0.5">
                  {Array.from({ length: lightbox.rating }).map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-[#fbbc04] text-[#fbbc04]" />
                  ))}
                </div>
              </div>
              <p className="text-xs text-[#d1d5db] leading-relaxed">&ldquo;{lightbox.text}&rdquo;</p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
