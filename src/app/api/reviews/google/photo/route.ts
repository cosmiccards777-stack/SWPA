import { NextResponse } from 'next/server';

export const runtime = 'edge';

const PHOTO_NAME_RE = /^places\/[A-Za-z0-9_-]+\/photos\/[A-Za-z0-9_-]+$/;

/**
 * Proxies Google Places API (New) v1 photo media so GOOGLE_PLACES_API_KEY
 * is never exposed in client HTML/URLs.
 */
export async function GET(req: Request) {
  const apiKey = (process.env.GOOGLE_PLACES_API_KEY || '').trim();
  if (!apiKey) {
    return new NextResponse('Google Places photo proxy not configured', { status: 404 });
  }

  const { searchParams } = new URL(req.url);
  const name = (searchParams.get('name') || '').trim();
  const maxWidthRaw = Number(searchParams.get('w') || '800');
  const maxWidthPx = Math.min(1200, Math.max(200, Number.isFinite(maxWidthRaw) ? Math.round(maxWidthRaw) : 800));

  if (!PHOTO_NAME_RE.test(name)) {
    return new NextResponse('Invalid photo reference', { status: 400 });
  }

  try {
    const upstream = await fetch(
      `https://places.googleapis.com/v1/${name}/media?maxWidthPx=${maxWidthPx}`,
      {
        headers: {
          'X-Goog-Api-Key': apiKey,
        },
        redirect: 'follow',
      }
    );

    if (!upstream.ok) {
      return new NextResponse('Photo unavailable', { status: upstream.status });
    }

    const contentType = upstream.headers.get('content-type') || 'image/jpeg';
    return new NextResponse(upstream.body, {
      status: 200,
      headers: {
        'Content-Type': contentType,
        'Cache-Control': 'public, max-age=86400, s-maxage=86400, stale-while-revalidate=604800',
        'X-Robots-Tag': 'noindex, nofollow',
      },
    });
  } catch (err) {
    console.error('[Google Place Photo Proxy Error]', err);
    return new NextResponse('Failed to load photo', { status: 502 });
  }
}
