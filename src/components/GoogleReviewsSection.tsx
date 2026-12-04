'use client';

import React, { useEffect, useState } from 'react';
import { Star, ExternalLink, CheckCircle2 } from 'lucide-react';

interface GoogleReviewItem {
  authorName: string;
  authorPhoto?: string;
  rating: number;
  text: string;
  relativeTime: string;
}

interface GoogleReviewsResponse {
  live: boolean;
  rating: number;
  userRatingCount: number;
  reviews: GoogleReviewItem[];
  reviewUrl: string;
  mapsUrl?: string;
}

const GOOGLE_REVIEW_URL = 'https://g.page/r/CYj49VVbXsrMEBM/review';

export default function GoogleReviewsSection() {
  const [data, setData] = useState<GoogleReviewsResponse | null>(null);

  useEffect(() => {
    let active = true;
    fetch('/api/reviews/google')
      .then((r) => r.json())
      .then((json: GoogleReviewsResponse) => {
        if (active) setData(json);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  const rating = data?.rating ?? 5.0;
  const count = data?.userRatingCount ?? 1;
  const reviews = data?.reviews ?? [];

  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="rounded-xl bg-[#111318] border border-[#282c34] p-6 sm:p-8 space-y-6 shadow-xl">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#23262e] pb-5">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-[0.18em] text-emerald-400 font-sans">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>Verified Google Reviews</span>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <h2 className="text-3xl sm:text-4xl font-normal text-white uppercase font-bebas tracking-wider leading-none">
                Rated {rating.toFixed(1)} / 5 on Google
              </h2>
              <div className="flex items-center gap-0.5 text-[#fbbc04]" aria-label={`${rating} out of 5 stars`}>
                {[1, 2, 3, 4, 5].map((n) => (
                  <Star key={n} className="w-4 h-4 fill-[#fbbc04] text-[#fbbc04]" />
                ))}
              </div>
              <span className="text-xs text-[#9ca3af] font-sans">
                ({count} {count === 1 ? 'review' : 'reviews'})
              </span>
            </div>
          </div>

          <a
            href={data?.reviewUrl || GOOGLE_REVIEW_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-white hover:bg-gray-200 text-black text-xs font-extrabold uppercase tracking-wider transition-colors whitespace-nowrap font-sans"
          >
            <span>Leave a Google Review</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>

        {reviews.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {reviews.slice(0, 6).map((rev, idx) => (
              <div
                key={`${rev.authorName}-${idx}`}
                className="rounded-lg bg-[#0b0d11] border border-[#232730] p-4 flex flex-col justify-between gap-3"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5 min-w-0">
                      {rev.authorPhoto ? (
                        <img
                          src={rev.authorPhoto}
                          alt={rev.authorName}
                          className="w-8 h-8 rounded-full object-cover border border-[#373c44] shrink-0"
                          loading="lazy"
                          referrerPolicy="no-referrer"
                        />
                      ) : (
                        <div className="w-8 h-8 rounded-full bg-[#1e222b] border border-[#373c44] flex items-center justify-center text-xs font-black text-white shrink-0">
                          {rev.authorName.charAt(0).toUpperCase()}
                        </div>
                      )}
                      <div className="min-w-0">
                        <div className="text-xs font-bold text-white truncate font-sans">{rev.authorName}</div>
                        <div className="text-[10px] text-[#8f959d] font-sans">{rev.relativeTime}</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-0.5 shrink-0">
                      {Array.from({ length: rev.rating }).map((_, i) => (
                        <Star key={i} className="w-3 h-3 fill-[#fbbc04] text-[#fbbc04]" />
                      ))}
                    </div>
                  </div>
                  <p className="text-xs text-[#d1d5db] leading-relaxed font-sans line-clamp-5">
                    &ldquo;{rev.text}&rdquo;
                  </p>
                </div>
                <div className="text-[10px] font-bold uppercase tracking-wider text-emerald-400/90 font-sans">
                  Verified Google Review
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="rounded-lg bg-[#0b0d11] border border-[#232730] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs font-sans">
            <p className="text-[#d1d5db] leading-relaxed">
              Already received your SWPA gear? Share a quick photo and review on Google — every review helps our UK brand grow!
            </p>
            <a
              href={GOOGLE_REVIEW_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-emerald-400 hover:text-emerald-300 font-bold uppercase tracking-wider whitespace-nowrap underline underline-offset-2"
            >
              View &amp; Write on Google →
            </a>
          </div>
        )}
      </div>
    </section>
  );
}
