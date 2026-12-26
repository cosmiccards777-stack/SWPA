import { NextResponse } from 'next/server';
import {
  GOOGLE_MAPS_URL,
  GOOGLE_REVIEW_URL,
  GoogleReviewItem,
  VERIFIED_GOOGLE_REVIEWS,
  VERIFIED_GOOGLE_STATS,
} from '@/data/reviews';

export const runtime = 'edge';

export type { GoogleReviewItem };

function normalizeName(name?: string | null): string {
  return String(name || '')
    .trim()
    .toLowerCase()
    .replace(/\s+/g, ' ');
}

function buildFallbackResponse(setupHint?: string) {
  return {
    live: false,
    rating: VERIFIED_GOOGLE_STATS.rating,
    userRatingCount: VERIFIED_GOOGLE_STATS.userRatingCount,
    reviews: VERIFIED_GOOGLE_REVIEWS,
    customerPhotos: [] as { url: string; authorName: string }[],
    reviewUrl: GOOGLE_REVIEW_URL,
    mapsUrl: GOOGLE_MAPS_URL,
    ...(setupHint ? { setupHint } : {}),
  };
}

export async function GET() {
  const apiKey = (process.env.GOOGLE_PLACES_API_KEY || '').trim();
  const placeId = (process.env.GOOGLE_PLACE_ID || '').trim();

  if (!apiKey || !placeId) {
    return NextResponse.json(
      buildFallbackResponse(
        'Serving verified Google reviews snapshot. Add GOOGLE_PLACES_API_KEY and GOOGLE_PLACE_ID in Cloudflare Pages env vars to auto-sync live Google reviews every hour.'
      ),
      {
        headers: {
          'Cache-Control': 'public, max-age=300, s-maxage=300',
        },
      }
    );
  }

  try {
    const url = `https://places.googleapis.com/v1/places/${encodeURIComponent(placeId)}`;
    const res = await fetch(url, {
      method: 'GET',
      headers: {
        'X-Goog-Api-Key': apiKey,
        'X-Goog-FieldMask': 'displayName,rating,userRatingCount,reviews,photos,googleMapsUri',
      },
    });

    if (!res.ok) {
      const errText = await res.text();
      console.error('[Google Places API Error]', res.status, errText);
      return NextResponse.json(buildFallbackResponse(), { status: 200 });
    }

    const data: any = await res.json();
    const businessNameNorm = normalizeName(data?.displayName?.text || 'swpamerch');
    const rawReviews: any[] = Array.isArray(data?.reviews) ? data.reviews : [];
    const rawPhotos: any[] = Array.isArray(data?.photos) ? data.photos : [];

    // Index place photos by contributor URI & displayName so customer photos can be
    // automatically paired with matching reviewers (Places API v1 omits photos on Review objects).
    const photosByUri = new Map<string, string[]>();
    const photosByAuthor = new Map<string, string[]>();
    const customerPhotos: { url: string; authorName: string }[] = [];

    for (const photo of rawPhotos) {
      const photoName = typeof photo?.name === 'string' ? photo.name : '';
      if (!photoName.startsWith('places/')) continue;
      const proxiedUrl = `/api/reviews/google/photo?name=${encodeURIComponent(photoName)}&w=800`;
      const attributions: any[] = Array.isArray(photo?.authorAttributions) ? photo.authorAttributions : [];

      for (const attr of attributions) {
        const display = String(attr?.displayName || '').trim();
        const normDisplay = normalizeName(display);
        const uri = String(attr?.uri || '').trim();

        // Skip owner-uploaded brand/logo photos so only real customer photos pair with reviews
        if (!normDisplay || normDisplay === businessNameNorm || normDisplay.includes('swpa')) continue;

        if (uri) {
          const list = photosByUri.get(uri) || [];
          if (!list.includes(proxiedUrl)) list.push(proxiedUrl);
          photosByUri.set(uri, list);
        }
        const byName = photosByAuthor.get(normDisplay) || [];
        if (!byName.includes(proxiedUrl)) byName.push(proxiedUrl);
        photosByAuthor.set(normDisplay, byName);

        customerPhotos.push({ url: proxiedUrl, authorName: display });
      }
    }

    // Lookup manually curated photos & product links by reviewer name
    const curatedByAuthor = new Map<string, GoogleReviewItem>();
    for (const item of VERIFIED_GOOGLE_REVIEWS) {
      curatedByAuthor.set(normalizeName(item.authorName), item);
    }

    const liveReviews: GoogleReviewItem[] = rawReviews
      .filter((r) => (r?.rating || 0) >= 4)
      .map((r) => {
        const authorName = String(r?.authorAttribution?.displayName || 'Verified Customer').trim();
        const authorUri = String(r?.authorAttribution?.uri || '').trim();
        const normAuthor = normalizeName(authorName);
        const curated = curatedByAuthor.get(normAuthor);

        const matchedPhotos = [
          ...(curated?.photos || []),
          ...(authorUri ? photosByUri.get(authorUri) || [] : []),
          ...(photosByAuthor.get(normAuthor) || []),
        ].filter((u, idx, arr) => Boolean(u) && arr.indexOf(u) === idx);

        return {
          authorName,
          authorPhoto: r?.authorAttribution?.photoUri || curated?.authorPhoto || undefined,
          rating: Number(r?.rating || 5),
          text: String(r?.text?.text || r?.originalText?.text || '').trim(),
          relativeTime: String(r?.relativePublishTimeDescription || 'Recently'),
          publishTime: r?.publishTime || undefined,
          photos: matchedPhotos,
          productHandle: curated?.productHandle,
          productTitle: curated?.productTitle,
        };
      })
      .filter((r) => r.text.length > 0);

    const reviews = liveReviews.length > 0 ? liveReviews : VERIFIED_GOOGLE_REVIEWS;
    const userRatingCount = Math.max(
      Number(data?.userRatingCount || 0),
      reviews.length,
      VERIFIED_GOOGLE_STATS.userRatingCount
    );

    return NextResponse.json(
      {
        live: true,
        rating: Number(data?.rating || VERIFIED_GOOGLE_STATS.rating),
        userRatingCount,
        reviews,
        customerPhotos: customerPhotos.slice(0, 12),
        reviewUrl: GOOGLE_REVIEW_URL,
        mapsUrl: data?.googleMapsUri || GOOGLE_MAPS_URL,
      },
      {
        headers: {
          // Auto-refreshes from Google every 1 hour at the Cloudflare edge
          'Cache-Control': 'public, max-age=600, s-maxage=3600, stale-while-revalidate=86400',
        },
      }
    );
  } catch (err) {
    console.error('[Google Reviews Fetch Error]', err);
    return NextResponse.json(buildFallbackResponse());
  }
}
