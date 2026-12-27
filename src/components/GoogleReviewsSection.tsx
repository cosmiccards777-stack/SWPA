'use client';

import React, { useEffect, useState } from 'react';
import { Star, ArrowUpRight } from 'lucide-react';
import {
  GOOGLE_MAPS_URL,
  GOOGLE_REVIEW_URL,
  GoogleReviewItem,
  VERIFIED_GOOGLE_REVIEWS,
  VERIFIED_GOOGLE_STATS,
} from '@/data/reviews';
import ReviewCardGrid from '@/components/ReviewCardGrid';

interface GoogleReviewsResponse {
  live: boolean;
  rating: number;
  userRatingCount: number;
  reviews: GoogleReviewItem[];
  reviewUrl: string;
  mapsUrl?: string;
}

export default function GoogleReviewsSection() {
  const [data, setData] = useState<GoogleReviewsResponse>({
    live: false,
    rating: VERIFIED_GOOGLE_STATS.rating,
    userRatingCount: VERIFIED_GOOGLE_STATS.userRatingCount,
    reviews: VERIFIED_GOOGLE_REVIEWS,
    reviewUrl: GOOGLE_REVIEW_URL,
    mapsUrl: GOOGLE_MAPS_URL,
  });

  useEffect(() => {
    let active = true;
    fetch('/api/reviews/google')
      .then((r) => r.json())
      .then((json: GoogleReviewsResponse) => {
        if (!active || !json) return;
        setData((prev) => ({
          live: Boolean(json.live),
          rating: typeof json.rating === 'number' ? json.rating : prev.rating,
          userRatingCount:
            typeof json.userRatingCount === 'number' && json.userRatingCount > 0
              ? json.userRatingCount
              : prev.userRatingCount,
          reviews: Array.isArray(json.reviews) && json.reviews.length > 0 ? json.reviews : prev.reviews,
          reviewUrl: json.reviewUrl || prev.reviewUrl,
          mapsUrl: json.mapsUrl || prev.mapsUrl,
        }));
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  return (
    <section id="google-reviews" className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-24 space-y-5">
      <div className="flex items-end justify-between gap-4 border-b border-white/10 pb-3.5">
        <div className="flex items-center gap-3">
          <h2 className="text-2xl sm:text-3xl font-normal text-white uppercase font-bebas tracking-wider leading-none">
            Google {data.rating.toFixed(1)}
          </h2>
          <div className="flex items-center gap-0.5 text-[#e5e7eb]" aria-label={`${data.rating} out of 5 stars`}>
            {[1, 2, 3, 4, 5].map((n) => (
              <Star key={n} className="w-3.5 h-3.5 fill-[#e5e7eb]" />
            ))}
          </div>
          <a
            href={data.mapsUrl || GOOGLE_MAPS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs text-[#9ca3af] hover:text-white font-sans"
          >
            ({data.userRatingCount})
          </a>
        </div>

        <a
          href={data.reviewUrl || GOOGLE_REVIEW_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 text-[11px] font-medium uppercase tracking-[0.12em] text-[#c5c9cf] hover:text-white transition-colors font-sans"
        >
          <span>Review</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </a>
      </div>

      <ReviewCardGrid reviews={data.reviews.slice(0, 3)} mapsUrl={data.mapsUrl || GOOGLE_MAPS_URL} />
    </section>
  );
}
