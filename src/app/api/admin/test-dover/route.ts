import { NextResponse } from 'next/server';
import { submitOrderToInkthreadable, PRODUCT_DESIGN_MAP } from '@/lib/inkthreadable';

export const runtime = 'edge';

async function sha1Hex(input: string): Promise<string> {
  const data = new TextEncoder().encode(input);
  const hashBuffer = await crypto.subtle.digest('SHA-1', data);
  return Array.from(new Uint8Array(hashBuffer))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

function checkAdminAuth(req: Request): NextResponse | null {
  const configuredPassword = (process.env.ADMIN_DASHBOARD_PASSWORD || '').trim();
  if (!configuredPassword) {
    return NextResponse.json(
      { error: 'ADMIN_DASHBOARD_PASSWORD is not configured in Cloudflare environment variables.' },
      { status: 503 }
    );
  }
  const headerPw = (req.headers.get('x-admin-password') || '').trim();
  const urlPw = new URL(req.url).searchParams.get('p') || '';
  const provided = (headerPw || urlPw).trim();
  if (!provided || provided !== configuredPassword) {
    return NextResponse.json({ error: 'Invalid admin password.' }, { status: 401 });
  }
  return null;
}

/**
 * POST /api/admin/test-dover
 * Submits a safe UNPAID dry-run order (disableAutoPay: true) for the Dover 400 Hoodie (Front + Back only)
 * using the exact live Inkthreadable API client so you can inspect it in Inkthreadable with £0 charged.
 */
export async function POST(req: Request) {
  const authError = checkAdminAuth(req);
  if (authError) return authError;

  const orderId = `SWPA-DOVER400-TEST-${Date.now()}`;
  const result = await submitOrderToInkthreadable({
    orderId,
    disableAutoPay: true,
    shippingMethod: 'recorded',
    shipping: {
      fullName: 'SWPA Test Order',
      address1: '10 Downing Street',
      city: 'London',
      postcode: 'SW1A 2AA',
      countryCode: 'GB',
      email: 'sales@swpamerch.uk',
    },
    items: [
      {
        handle: 'swpa-dover-400-exclusive-hoodie',
        sku: 'JH001-DBL-L',
        quantity: 1,
        title: 'SWPA Dover 400 Exclusive Hoodie — "We Were There"',
        size: 'Large',
        color: 'Deep Black',
        price: 44.99,
        mockup: 'https://swpamerch.uk/images/products/dover-400-hoodie-front.png',
        backMockup: 'https://swpamerch.uk/images/products/dover-400-hoodie-back.png',
      },
    ],
  });

  return NextResponse.json({
    success: result.success,
    dryRun: true,
    autoPayDisabled: true,
    orderId,
    sentDesigns: PRODUCT_DESIGN_MAP['swpa-dover-400-exclusive-hoodie'],
    result,
  });
}

/**
 * GET /api/admin/test-dover
 * Inspects live Inkthreadable statuses for all BB900-WHI Snood orders (paid/shipped/tracking/status).
 */
export async function GET(req: Request) {
  const authError = checkAdminAuth(req);
  if (authError) return authError;

  const appId = (process.env.INKTHREADABLE_APP_ID || '').trim();
  const apiKey = (process.env.INKTHREADABLE_API_KEY || '').trim();
  if (!appId || !apiKey) {
    return NextResponse.json({ error: 'Inkthreadable API credentials not configured.' }, { status: 503 });
  }

  const queryStr = `AppId=${encodeURIComponent(appId)}&limit=100&format=json`;
  const signature = await sha1Hex(queryStr + apiKey);
  const url = `https://www.inkthreadable.co.uk/api/orders.php?${queryStr}&Signature=${signature}`;

  const res = await fetch(url, {
    method: 'GET',
    cache: 'no-store',
    headers: { Accept: 'application/json', 'User-Agent': 'SWPAMerch-Admin/1.0' },
  });
  const text = await res.text();
  let data: any;
  try {
    data = JSON.parse(text);
  } catch {
    return NextResponse.json({ error: `Non-JSON Inkthreadable response (${res.status})`, raw: text.slice(0, 300) }, { status: 502 });
  }

  const rawOrders: any[] = Array.isArray(data?.orders) ? data.orders : [];
  const snoodOrders = rawOrders
    .map((entry) => entry?.order || entry)
    .filter((o) => {
      if (!o || String(o?.deleted).toLowerCase() === 'true') return false;
      const rawItems = Array.isArray(o?.items) ? o.items : o?.items?.item ? (Array.isArray(o.items.item) ? o.items.item : [o.items.item]) : [];
      return rawItems.some((it: any) => String(it?.pn || '').toUpperCase().startsWith('BB900'));
    })
    .map((o) => {
      const rawItems = Array.isArray(o?.items) ? o.items : o?.items?.item ? (Array.isArray(o.items.item) ? o.items.item : [o.items.item]) : [];
      const sa = o?.shipping_address || o?.shippingAddress || {};
      const sh = o?.shipping || {};
      return {
        inkId: o?.id,
        externalId: o?.external_id || o?.externalId || null,
        status: o?.status || null,
        createdAt: o?.created_at || o?.date || null,
        paidAt: o?.paid_at || o?.paid || null,
        shippedAt: o?.shipped_at || o?.dispatched || null,
        trackingNumber: sh?.trackingNumber || o?.tracking_number || null,
        shippingMethod: sh?.shippingMethod || null,
        customer: `${sa?.firstName || ''} ${sa?.lastName || ''}`.trim() || null,
        items: rawItems.map((it: any) => ({
          pn: it?.pn,
          quantity: it?.quantity,
          status: it?.status || null,
          designs: it?.designs || null,
        })),
      };
    });

  return NextResponse.json({
    success: true,
    snoodOrderCount: snoodOrders.length,
    snoodOrders,
  });
}
