'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { Star, ExternalLink, CheckCircle2, Send, Camera, X } from 'lucide-react';
import {
  GOOGLE_MAPS_URL,
  GOOGLE_REVIEW_URL,
  GoogleReviewItem,
  VERIFIED_GOOGLE_REVIEWS,
  VERIFIED_GOOGLE_STATS,
} from '@/data/reviews';
import ReviewCardGrid from '@/components/ReviewCardGrid';

interface ProductReviewsProps {
  productTitle: string;
  handle: string;
}

async function compressPhotoToBase64(file: File): Promise<{ base64: string; filename: string; preview: string }> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Could not read photo file'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('Invalid image file'));
      img.onload = () => {
        const maxDim = 900;
        let { width, height } = img;
        if (width > maxDim || height > maxDim) {
          const ratio = Math.min(maxDim / width, maxDim / height);
          width = Math.round(width * ratio);
          height = Math.round(height * ratio);
        }
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) return reject(new Error('Canvas unavailable'));
        ctx.drawImage(img, 0, 0, width, height);
        const dataUrl = canvas.toDataURL('image/jpeg', 0.8);
        const base64 = dataUrl.split(',')[1] || '';
        const cleanName = (file.name || 'review-photo.jpg').replace(/[^a-zA-Z0-9._-]/g, '_').replace(/\.[^.]+$/, '') + '.jpg';
        resolve({ base64, filename: cleanName, preview: dataUrl });
      };
      img.src = String(reader.result || '');
    };
    reader.readAsDataURL(file);
  });
}

export default function ProductReviews({ productTitle, handle }: ProductReviewsProps) {
  const [googleReviews, setGoogleReviews] = useState<GoogleReviewItem[]>(VERIFIED_GOOGLE_REVIEWS);
  const [googleRating, setGoogleRating] = useState<number>(VERIFIED_GOOGLE_STATS.rating);
  const [googleCount, setGoogleCount] = useState<number>(VERIFIED_GOOGLE_STATS.userRatingCount);
  const [mapsUrl, setMapsUrl] = useState<string>(GOOGLE_MAPS_URL);

  const [rating, setRating] = useState<number>(5);
  const [name, setName] = useState('');
  const [comment, setComment] = useState('');
  const [photoData, setPhotoData] = useState<{ base64: string; filename: string; preview: string } | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch('/api/reviews/google')
      .then((r) => r.json())
      .then((data) => {
        if (typeof data?.rating === 'number') setGoogleRating(data.rating);
        if (typeof data?.userRatingCount === 'number' && data.userRatingCount > 0) {
          setGoogleCount(data.userRatingCount);
        }
        if (Array.isArray(data?.reviews) && data.reviews.length > 0) {
          setGoogleReviews(data.reviews);
        }
        if (data?.mapsUrl) setMapsUrl(data.mapsUrl);
      })
      .catch(() => {});
  }, []);

  // Prioritize reviews verified to have bought THIS exact product first!
  const sortedReviews = useMemo(() => {
    const matchesProduct = (r: GoogleReviewItem) =>
      r.productHandle === handle || Boolean(r.matchedProducts?.some((m) => m.handle === handle));
    const direct = googleReviews.filter(matchesProduct);
    const others = googleReviews.filter((r) => !matchesProduct(r));
    return [...direct, ...others].slice(0, 6);
  }, [googleReviews, handle]);

  const directMatchCount = useMemo(
    () =>
      googleReviews.filter(
        (r) => r.productHandle === handle || Boolean(r.matchedProducts?.some((m) => m.handle === handle))
      ).length,
    [googleReviews, handle]
  );

  const handlePhotoChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 10 * 1024 * 1024) {
      setError('Photo must be under 10MB.');
      return;
    }
    try {
      setError(null);
      const compressed = await compressPhotoToBase64(file);
      setPhotoData(compressed);
    } catch (err: any) {
      setError(err?.message || 'Could not process photo.');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || comment.trim().length < 4) {
      setError('Please enter your name and a short review.');
      return;
    }
    setSubmitting(true);
    setError(null);
    try {
      const res = await fetch('/api/reviews/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          rating,
          comment: comment.trim(),
          productTitle,
          handle,
          ...(photoData ? { photoBase64: photoData.base64, photoFilename: photoData.filename } : {}),
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || 'Could not submit review');
      }
      setSubmitted(true);
      setName('');
      setComment('');
      setPhotoData(null);
    } catch (err: any) {
      setError(err?.message || 'Could not submit review right now.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="mt-14 pt-10 border-t border-[#2d3137] space-y-6 font-sans">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-3xl font-normal text-white uppercase font-bebas tracking-wider leading-none">
            CUSTOMER REVIEWS
          </h2>
          <div className="flex flex-wrap items-center gap-2 mt-1.5 text-xs text-[#c5c9cf]">
            <div className="flex items-center gap-0.5 text-[#fbbc04]">
              {[1, 2, 3, 4, 5].map((n) => (
                <Star key={n} className="w-3.5 h-3.5 fill-[#fbbc04] text-[#fbbc04]" />
              ))}
            </div>
            <span>
              <strong className="text-white">{googleRating.toFixed(1)}</strong> on Google ({googleCount}{' '}
              {googleCount === 1 ? 'review' : 'reviews'})
            </span>
            {directMatchCount > 0 && (
              <span className="px-2 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-500/40 text-emerald-300 text-[10px] font-bold uppercase tracking-wider">
                {directMatchCount} Verified Buyer {directMatchCount === 1 ? 'Review' : 'Reviews'} for This Item
              </span>
            )}
          </div>
        </div>

        <a
          href={GOOGLE_REVIEW_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-full bg-[#181b22] hover:bg-white hover:text-black text-white border border-[#3a3f47] text-xs font-bold uppercase tracking-wider transition-colors self-start sm:self-auto"
        >
          <span>Review on Google (with Photo)</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </a>
      </div>

      {sortedReviews.length > 0 && (
        <ReviewCardGrid reviews={sortedReviews} mapsUrl={mapsUrl} highlightHandle={handle} compact />
      )}

      {/* Leave a Product Review Form (Now Supports Direct Photo Attachment!) */}
      <div className="rounded-xl bg-[#111318] border border-[#2a2f3a] p-5 sm:p-6">
        {submitted ? (
          <div className="space-y-3 text-center py-2">
            <CheckCircle2 className="w-8 h-8 text-emerald-400 mx-auto" />
            <h3 className="text-xl font-bebas uppercase tracking-wider text-white">
              THANK YOU FOR YOUR REVIEW!
            </h3>
            <p className="text-xs text-[#d1d5db] max-w-md mx-auto">
              Your review for <strong className="text-white">{productTitle}</strong> has been received. Want to share it on Google too? It takes 10 seconds:
            </p>
            <a
              href={GOOGLE_REVIEW_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-emerald-500 hover:bg-emerald-400 text-black text-xs font-black uppercase tracking-wider transition-colors"
            >
              <span>Post Photo Review on Google</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-xl font-bebas uppercase tracking-wider text-white">
                WRITE A REVIEW FOR THIS PRODUCT
              </h3>
              <div className="flex items-center gap-1" role="radiogroup" aria-label="Star rating">
                {[1, 2, 3, 4, 5].map((n) => (
                  <button
                    key={n}
                    type="button"
                    onClick={() => setRating(n)}
                    className="p-1 focus:outline-none"
                    aria-label={`${n} stars`}
                  >
                    <Star
                      className={`w-5 h-5 transition-colors ${
                        n <= rating ? 'fill-[#fbbc04] text-[#fbbc04]' : 'text-[#4b5563]'
                      }`}
                    />
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-base sm:text-xs">
              <input
                type="text"
                required
                placeholder="Your Name *"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="sm:col-span-1 bg-[#0a0b0d] border border-[#3a3f47] focus:border-white rounded px-3.5 py-2.5 text-white placeholder-[#7c838d] outline-none"
              />
              <input
                type="text"
                required
                placeholder="How's the fit, print quality, and delivery? *"
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                className="sm:col-span-2 bg-[#0a0b0d] border border-[#3a3f47] focus:border-white rounded px-3.5 py-2.5 text-white placeholder-[#7c838d] outline-none"
              />
            </div>

            {/* Optional Customer Photo Upload */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <label className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-[#181b22] hover:bg-[#232732] border border-[#373c44] text-xs font-bold text-white cursor-pointer transition-colors">
                  <Camera className="w-4 h-4 text-emerald-400" />
                  <span>{photoData ? 'Change Photo' : 'Attach Fit Photo (Optional)'}</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handlePhotoChange}
                    className="hidden"
                  />
                </label>
                {photoData && (
                  <div className="relative inline-flex items-center gap-2 bg-[#0b0d11] border border-[#2d323d] rounded-lg p-1 pr-2">
                    <img
                      src={photoData.preview}
                      alt="Review upload preview"
                      className="w-9 h-9 rounded object-cover"
                    />
                    <span className="text-[11px] text-emerald-400 font-semibold max-w-[120px] truncate">
                      Photo ready
                    </span>
                    <button
                      type="button"
                      onClick={() => setPhotoData(null)}
                      aria-label="Remove photo"
                      className="text-gray-400 hover:text-white"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>
                )}
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded bg-white hover:bg-gray-200 text-black text-xs font-black uppercase tracking-wider transition-colors disabled:opacity-50"
              >
                <Send className="w-3.5 h-3.5" />
                <span>{submitting ? 'Submitting...' : 'Submit Review'}</span>
              </button>
            </div>

            {error && <p className="text-xs text-red-400">{error}</p>}
          </form>
        )}
      </div>
    </section>
  );
}
