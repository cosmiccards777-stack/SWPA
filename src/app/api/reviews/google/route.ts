import { NextResponse } from 'next/server';

export const runtime = 'edge';

export interface GoogleReviewItem {
  authorName: string;
  authorPhoto?: string;
  rating: number;
  text: string;
  relativeTime: string;
  publishTime?: string;
}

export async function GET() {
  const apiKey = (process.env.GOOGLE_PLACES_API_KEY || '').trim();
  const placeId = (process.env.GOOGLE_PLACE_ID || '').trim();

  if (!apiKey || !placeId) {
    return NextResponse.json(
      {
        live: false,
        rating: 5.0,
        userRatingCount: 1,
        reviews: [] as GoogleReviewItem[],
        reviewUrl: 'https://g.page/r/CYj49VVbXsrMEBM/review',
        setupHint:
          'Add GOOGLE_PLACES_API_KEY and GOOGLE_PLACE_ID in Cloudflare Pages env vars to auto-sync live Google reviews every hour.',
      },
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
        'X-Goog-FieldMask': 'displayName,rating,userRatingCount,reviews,googleMapsUri',
      },
    });

    if (!res.ok) {
      const errText = await res.text();
      console.error('[Google Places API Error]', res.status, errText);
      return NextResponse.json(
        {
          live: false,
          rating: 5.0,
          userRatingCount: 1,
          reviews: [],
          reviewUrl: 'https://g.page/r/CYj49VVbXsrMEBM/review',
        },
        { status: 200 }
      );
    }

    const data: any = await res.json();
    const rawReviews: any[] = Array.isArray(data?.reviews) ? data.reviews : [];

    const reviews: GoogleReviewItem[] = rawReviews
      .filter((r) => (r?.rating || 0) >= 4)
      .map((r) => ({
        authorName: String(r?.authorAttribution?.displayName || 'Verified Customer'),
        authorPhoto: r?.authorAttribution?.photoUri || undefined,
        rating: Number(r?.rating || 5),
        text: String(r?.text?.text || r?.originalText?.text || '').trim(),
        relativeTime: String(r?.relativePublishTimeDescription || 'Recently'),
        publishTime: r?.publishTime || undefined,
      }))
      .filter((r) => r.text.length > 0);

    return NextResponse.json(
      {
        live: true,
        rating: Number(data?.rating || 5.0),
        userRatingCount: Number(data?.userRatingCount || reviews.length),
        reviews,
        reviewUrl: 'https://g.page/r/CYj49VVbXsrMEBM/review',
        mapsUrl: data?.googleMapsUri || 'https://g.page/r/CYj49VVbXsrMEBM/review',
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
    return NextResponse.json({
      live: false,
      rating: 5.0,
      userRatingCount: 1,
      reviews: [],
      reviewUrl: 'https://g.page/r/CYj49VVbXsrMEBM/review',
    });
  }
}
