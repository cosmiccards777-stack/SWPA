'use client';

import React, { useEffect, useState } from 'react';
import { Star, ExternalLink, CheckCircle2, Camera } from 'lucide-react';
import {
  GOOGLE_MAPS_URL,
  GOOGLE_REVIEW_URL,
  GoogleReviewItem,
  VERIFIED_GOOGLE_REVIEWS,
  VERIFIED_GOOGLE_STATS,
} from '@/data/reviews';
import ReviewCardGrid from '@/components/ReviewCardGrid';

interface CustomerPhoto {
  url: string;
  authorName: string;
}

interface GoogleReviewsResponse {
  live: boolean;
  rating: number;
  userRatingCount: number;
  reviews: GoogleReviewItem[];
  customerPhotos?: CustomerPhoto[];
  reviewUrl: string;
  mapsUrl?: string;
}

export default function GoogleReviewsSection() {
  const [data, setData] = useState<GoogleReviewsResponse>({
    live: false,
    rating: VERIFIED_GOOGLE_STATS.rating,
    userRatingCount: VERIFIED_GOOGLE_STATS.userRatingCount,
    reviews: VERIFIED_GOOGLE_REVIEWS,
    customerPhotos: [],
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
          customerPhotos: Array.isArray(json.customerPhotos) ? json.customerPhotos : [],
          reviewUrl: json.reviewUrl || prev.reviewUrl,
          mapsUrl: json.mapsUrl || prev.mapsUrl,
        }));
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  const rating = data.rating;
  const count = data.userRatingCount;
  const reviews = data.reviews;
  const customerPhotos = data.customerPhotos || [];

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
              <a
                href={data.mapsUrl || GOOGLE_MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-[#c5c9cf] hover:text-white underline underline-offset-2 font-sans"
              >
                ({count} {count === 1 ? 'review' : 'reviews'})
              </a>
            </div>
          </div>

          <a
            href={data.reviewUrl || GOOGLE_REVIEW_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-white hover:bg-gray-200 text-black text-xs font-extrabold uppercase tracking-wider transition-colors whitespace-nowrap font-sans"
          >
            <span>Leave a Photo Review</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>

        <ReviewCardGrid reviews={reviews.slice(0, 6)} mapsUrl={data.mapsUrl || GOOGLE_MAPS_URL} />

        {/* Additional Customer Photos Uploaded to Google Maps */}
        {customerPhotos.length > 0 && (
          <div className="pt-2 space-y-2.5">
            <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#c5c9cf] font-sans">
              <Camera className="w-3.5 h-3.5 text-emerald-400" />
              <span>Customer Photos on Google</span>
            </div>
            <div className="flex gap-2.5 overflow-x-auto pb-1 snap-x snap-mandatory">
              {customerPhotos.map((photo, idx) => (
                <a
                  key={`${photo.url}-${idx}`}
                  href={data.mapsUrl || GOOGLE_MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="snap-start shrink-0 w-24 h-24 sm:w-28 sm:h-28 rounded-lg overflow-hidden border border-[#2d323d] bg-[#08090a] hover:border-white transition-colors"
                >
                  <img
                    src={photo.url}
                    alt={`Customer photo by ${photo.authorName}`}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover"
                  />
                </a>
              ))}
            </div>
          </div>
        )}

        <div className="rounded-lg bg-[#0b0d11] border border-[#232730] px-4 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 text-xs font-sans">
          <p className="text-[#c5c9cf] leading-relaxed">
            Received your SWPA gear? Snap a quick photo in your hoodie or tee and drop a Google review — customer photos appear right here on our store!
          </p>
          <a
            href={data.reviewUrl || GOOGLE_REVIEW_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-emerald-400 hover:text-emerald-300 font-bold uppercase tracking-wider whitespace-nowrap underline underline-offset-2"
          >
            Add Photo Review on Google →
          </a>
        </div>
      </div>
    </section>
  );
}
