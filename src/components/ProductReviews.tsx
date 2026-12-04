'use client';

import React, { useEffect, useState } from 'react';
import { Star, ExternalLink, CheckCircle2, Send } from 'lucide-react';

interface GoogleReviewItem {
  authorName: string;
  authorPhoto?: string;
  rating: number;
  text: string;
  relativeTime: string;
}

interface ProductReviewsProps {
  productTitle: string;
  handle: string;
}

const GOOGLE_REVIEW_URL = 'https://g.page/r/CYj49VVbXsrMEBM/review';

export default function ProductReviews({ productTitle, handle }: ProductReviewsProps) {
  const [googleReviews, setGoogleReviews] = useState<GoogleReviewItem[]>([]);
  const [googleRating, setGoogleRating] = useState<number>(5.0);
  const [googleCount, setGoogleCount] = useState<number>(1);

  const [rating, setRating] = useState<number>(5);
  const [name, setName] = useState('');
  const [comment, setComment] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch('/api/reviews/google')
      .then((r) => r.json())
      .then((data) => {
        if (typeof data?.rating === 'number') setGoogleRating(data.rating);
        if (typeof data?.userRatingCount === 'number') setGoogleCount(data.userRatingCount);
        if (Array.isArray(data?.reviews)) setGoogleReviews(data.reviews.slice(0, 3));
      })
      .catch(() => {});
  }, []);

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
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || 'Could not submit review');
      }
      setSubmitted(true);
      setName('');
      setComment('');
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
          <div className="flex items-center gap-2 mt-1.5 text-xs text-[#c5c9cf]">
            <div className="flex items-center gap-0.5 text-[#fbbc04]">
              {[1, 2, 3, 4, 5].map((n) => (
                <Star key={n} className="w-3.5 h-3.5 fill-[#fbbc04] text-[#fbbc04]" />
              ))}
            </div>
            <span>
              <strong className="text-white">{googleRating.toFixed(1)}</strong> on Google ({googleCount}{' '}
              {googleCount === 1 ? 'review' : 'reviews'})
            </span>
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

      {googleReviews.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {googleReviews.map((rev, idx) => (
            <div
              key={`${rev.authorName}-${idx}`}
              className="rounded-lg bg-[#111318] border border-[#262a33] p-4 space-y-2"
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 min-w-0">
                  {rev.authorPhoto ? (
                    <img
                      src={rev.authorPhoto}
                      alt={rev.authorName}
                      className="w-7 h-7 rounded-full object-cover border border-[#373c44] shrink-0"
                      loading="lazy"
                      referrerPolicy="no-referrer"
                    />
                  ) : (
                    <div className="w-7 h-7 rounded-full bg-[#1e222b] flex items-center justify-center text-xs font-black text-white shrink-0">
                      {rev.authorName.charAt(0).toUpperCase()}
                    </div>
                  )}
                  <div className="min-w-0">
                    <div className="text-xs font-bold text-white truncate">{rev.authorName}</div>
                    <div className="text-[10px] text-[#8f959d]">{rev.relativeTime}</div>
                  </div>
                </div>
                <div className="flex items-center gap-0.5 shrink-0">
                  {Array.from({ length: rev.rating }).map((_, i) => (
                    <Star key={i} className="w-3 h-3 fill-[#fbbc04] text-[#fbbc04]" />
                  ))}
                </div>
              </div>
              <p className="text-xs text-[#d1d5db] leading-relaxed line-clamp-4">&ldquo;{rev.text}&rdquo;</p>
            </div>
          ))}
        </div>
      )}

      {/* Leave a Product Review Form */}
      <div className="rounded-xl bg-[#111318] border border-[#2a2f3a] p-5 sm:p-6">
        {submitted ? (
          <div className="space-y-3 text-center py-2">
            <CheckCircle2 className="w-8 h-8 text-emerald-400 mx-auto" />
            <h3 className="text-xl font-bebas uppercase tracking-wider text-white">
              THANK YOU FOR YOUR REVIEW!
            </h3>
            <p className="text-xs text-[#d1d5db] max-w-md mx-auto">
              Your review for <strong className="text-white">{productTitle}</strong> has been received. Want to share a photo too? Post it on Google in 10 seconds:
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
                    className="p-0.5 focus:outline-none"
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

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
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

            {error && <p className="text-xs text-red-400">{error}</p>}

            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="text-[11px] text-[#8f959d]">
                Want to upload a photo? Use the <strong className="text-white">Review on Google</strong> button above!
              </p>
              <button
                type="submit"
                disabled={submitting}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded bg-white hover:bg-gray-200 text-black text-xs font-black uppercase tracking-wider transition-colors disabled:opacity-50"
              >
                <Send className="w-3.5 h-3.5" />
                <span>{submitting ? 'Submitting...' : 'Submit Review'}</span>
              </button>
            </div>
          </form>
        )}
      </div>
    </section>
  );
}
