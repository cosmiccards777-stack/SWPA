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

function extractItems(o: any): any[] {
  if (Array.isArray(o?.items)) return o.items;
  if (o?.items?.item) return Array.isArray(o.items.item) ? o.items.item : [o.items.item];
  return [];
}

function formatOrder(o: any) {
  const rawItems = extractItems(o);
  const sa = o?.shipping_address || o?.shippingAddress || {};
  const sh = o?.shipping || {};
  return {
    inkId: o?.id ?? null,
    externalId: o?.external_id || o?.externalId || null,
    status: o?.status || null,
    createdAt: o?.created_at || o?.date || null,
    paidAt: o?.payment?.paid_at || o?.paid_at || null,
    shippedAt: sh?.shipped_at || o?.shipped_at || null,
    inkTotal: o?.summary?.total || o?.total || null,
    customer: `${sa?.firstName || ''} ${sa?.lastName || ''}`.trim() || null,
    email: o?.buyer_email || sa?.email || o?.email || null,
    phone: sa?.phone1 || sa?.phone || null,
    postcode: sa?.postcode || null,
    trackingNumber: sh?.trackingNumber || o?.tracking_number || null,
    trackingUrl: sh?.trackingUrl || o?.tracking_url || null,
    shippingMethod: sh?.shippingMethod || null,
    fulfillments: o?.fulfillments || [],
    shippingRaw: sh,
    items: rawItems.map((it: any) => ({
      pn: it?.pn ?? null,
      quantity: it?.quantity ?? null,
      price: it?.price ?? null,
      retailPrice: it?.retailPrice ?? null,
      status: it?.status || null,
      designs: it?.designs || null,
      mockups: it?.mockups || null,
    })),
  };
}

async function fetchInkOrderById(orderId: string | number) {
  const appId = (process.env.INKTHREADABLE_APP_ID || '').trim();
  const apiKey = (process.env.INKTHREADABLE_API_KEY || '').trim();
  if (!appId || !apiKey) return null;

  const queryStr = `AppId=${encodeURIComponent(appId)}&ids=${encodeURIComponent(String(orderId))}&format=json`;
  const signature = await sha1Hex(queryStr + apiKey);
  const url = `https://www.inkthreadable.co.uk/api/orders.php?${queryStr}&Signature=${signature}`;

  const res = await fetch(url, {
    method: 'GET',
    cache: 'no-store',
    headers: { Accept: 'application/json', 'User-Agent': 'SWPAMerch-Admin/1.0' },
  });
  if (!res.ok) return null;
  const data: any = await res.json();
  const raw = Array.isArray(data?.orders) ? data.orders[0] : data?.order;
  const order = raw?.order || raw;
  return order ? formatOrder(order) : null;
}

/**
 * POST /api/admin/test-dover
 * Submits a safe UNPAID dry-run order (disableAutoPay: true) for the Dover 400 Hoodie (Front + Back only)
 * using the exact live Inkthreadable API client and immediately reads it back from Inkthreadable to verify designs.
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

  let verifiedInkOrder: ReturnType<typeof formatOrder> | null = null;
  if (result.success && result.inkthreadableOrderId) {
    try {
      verifiedInkOrder = await fetchInkOrderById(result.inkthreadableOrderId);
    } catch {
      verifiedInkOrder = null;
    }
  }

  return NextResponse.json({
    success: result.success,
    dryRun: true,
    autoPayDisabled: true,
    orderId,
    sentDesigns: PRODUCT_DESIGN_MAP['swpa-dover-400-exclusive-hoodie'],
    result,
    verifiedInkOrder,
  });
}

/**
 * GET /api/admin/test-dover
 * Inspects live Inkthreadable orders for all BB900-WHI Snood orders, all Dover 400 Hoodie orders,
 * and any SWPA orders currently sitting in "Received" (unpaid) status.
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
    return NextResponse.json(
      { error: `Non-JSON Inkthreadable response (${res.status})`, raw: text.slice(0, 300) },
      { status: 502 }
    );
  }

  const rawOrders: any[] = Array.isArray(data?.orders) ? data.orders : [];
  const activeOrders = rawOrders
    .map((entry) => entry?.order || entry)
    .filter((o) => {
      if (!o || String(o?.deleted).toLowerCase() === 'true') return false;
      const ext = String(o?.external_id || o?.externalId || '').toUpperCase();
      if (ext.includes('-TEST-') || ext.includes('DRYRUN')) return false;
      return true;
    })
    .map(formatOrder);

  const snoodOrders = activeOrders.filter((o) =>
    o.items.some((it) => String(it.pn || '').toUpperCase().startsWith('BB900'))
  );

  const doverOrders = activeOrders.filter((o) =>
    JSON.stringify(o.items).toLowerCase().includes('dover-400')
  );

  const unpaidReceivedOrders = activeOrders.filter(
    (o) =>
      String(o.externalId || '').toUpperCase().startsWith('SWPA-') &&
      String(o.status || '').toLowerCase() === 'received'
  );

  return NextResponse.json({
    success: true,
    snoodOrderCount: snoodOrders.length,
    snoodOrders,
    doverOrderCount: doverOrders.length,
    doverOrders,
    unpaidReceivedCount: unpaidReceivedOrders.length,
    unpaidReceivedOrders,
  });
}
