import { NextResponse } from 'next/server';
import { UK_FREE_SHIPPING_THRESHOLD, UK_STANDARD_SHIPPING_FEE } from '@/lib/shipping';

export const runtime = 'edge';

async function sha1Hex(input: string): Promise<string> {
  const data = new TextEncoder().encode(input);
  const hashBuffer = await crypto.subtle.digest('SHA-1', data);
  return Array.from(new Uint8Array(hashBuffer))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

export async function GET(req: Request) {
  const configuredPassword = (process.env.ADMIN_DASHBOARD_PASSWORD || '').trim();
  if (!configuredPassword) {
    return NextResponse.json(
      { error: 'ADMIN_DASHBOARD_PASSWORD is not set in Cloudflare environment variables yet.' },
      { status: 503 }
    );
  }

  const headerPw = (req.headers.get('x-admin-password') || '').trim();
  const urlPw = new URL(req.url).searchParams.get('p') || '';
  const provided = (headerPw || urlPw).trim();

  if (!provided || provided !== configuredPassword) {
    return NextResponse.json({ error: 'Invalid admin password.' }, { status: 401 });
  }

  const appId = (process.env.INKTHREADABLE_APP_ID || '').trim();
  const apiKey = (process.env.INKTHREADABLE_API_KEY || '').trim();
  if (!appId || !apiKey) {
    return NextResponse.json({
      success: true,
      count: 0,
      orders: [],
      warning: 'Inkthreadable API credentials (INKTHREADABLE_APP_ID / INKTHREADABLE_API_KEY) are not configured in Cloudflare.',
    });
  }

  try {
    // Inkthreadable GET /api/orders.php signature = SHA1(fullQueryStringWithoutSignature + secretKey)
    const queryStr = `AppId=${encodeURIComponent(appId)}&limit=50&format=json`;
    const signature = await sha1Hex(queryStr + apiKey);
    const url = `https://www.inkthreadable.co.uk/api/orders.php?${queryStr}&Signature=${signature}`;

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 7000);

    let res: Response;
    try {
      res = await fetch(url, {
        method: 'GET',
        headers: {
          Accept: 'application/json',
          'User-Agent': 'SWPAMerch-Admin/1.0 (+https://swpamerch.uk)',
        },
        signal: controller.signal,
      });
    } finally {
      clearTimeout(timeoutId);
    }

    const text = await res.text();
    let data: any;
    try {
      data = JSON.parse(text);
    } catch {
      return NextResponse.json({
        success: true,
        count: 0,
        orders: [],
        warning: `Inkthreadable returned non-JSON response (HTTP ${res.status}): ${text.slice(0, 140)}`,
      });
    }

    if (!res.ok || data?.error) {
      return NextResponse.json({
        success: true,
        count: 0,
        orders: [],
        warning: `Inkthreadable API error (HTTP ${res.status}): ${data?.error || 'Request rejected'}`,
      });
    }

    const rawOrders: any[] = Array.isArray(data?.orders) ? data.orders : [];

    const orders = rawOrders
      .map((entry) => entry?.order || entry)
      .filter((o) => o && String(o?.deleted).toLowerCase() !== 'true')
      .map((o) => {
        const items = Array.isArray(o?.items)
          ? o.items.map((it: any) => it?.item || it)
          : [];
        const retailSubtotal = items.reduce((sum: number, it: any) => {
          const rp = parseFloat(it?.retailPrice ?? it?.retail_price ?? '0') || 0;
          const qty = parseInt(it?.quantity || '1', 10) || 1;
          return sum + rp * qty;
        }, 0);
        const inkTotal = parseFloat(o?.summary?.total ?? o?.total ?? '0') || 0;
        const inkShipping = parseFloat(o?.summary?.shippingPrice ?? o?.summary?.shipping_price ?? '0') || 0;
        const paidAt = o?.payment?.paid_at || o?.payment?.paidAt || null;
        const status = String(o?.status || 'unknown');
        const addr = o?.shipping_address || o?.shippingAddress || {};
        const buyer =
          [addr?.firstName || addr?.first_name, addr?.lastName || addr?.last_name].filter(Boolean).join(' ') ||
          addr?.name ||
          'Customer';
        const country = addr?.country || 'United Kingdom';

        // Estimate customer-paid shipping (UK under threshold = standard fee; at/over threshold = £0; US = match Inkthreadable shipping rounded up)
        const isUK = country.toLowerCase().includes('united kingdom') || country.toUpperCase() === 'GB';
        const estCustomerShipping = isUK
          ? retailSubtotal >= UK_FREE_SHIPPING_THRESHOLD
            ? 0
            : UK_STANDARD_SHIPPING_FEE
          : inkShipping;

        const estGrossPaid = Number((retailSubtotal + estCustomerShipping).toFixed(2));
        const estPayPalFee = estGrossPaid > 0 ? Number((estGrossPaid * 0.029 + 0.3).toFixed(2)) : 0;
        const estNetProfit = Number((estGrossPaid - inkTotal - estPayPalFee).toFixed(2));

        return {
          id: String(o?.id || ''),
          externalId: String(o?.external_id || o?.externalId || ''),
          createdAt: String(o?.created_at || o?.createdAt || ''),
          status,
          isPaid:
            Boolean(paidAt) ||
            ['paid', 'stock allocation', 'printing', 'quality control', 'dispatched', 'shipped', 'completed'].includes(
              status.toLowerCase()
            ),
          buyer,
          country,
          itemCount: items.reduce((s: number, it: any) => s + (parseInt(it?.quantity || '1', 10) || 1), 0),
          retailSubtotal: Number(retailSubtotal.toFixed(2)),
          estCustomerShipping: Number(estCustomerShipping.toFixed(2)),
          estGrossPaid,
          inkTotal: Number(inkTotal.toFixed(2)),
          estPayPalFee,
          estNetProfit,
        };
      });

    return NextResponse.json({
      success: true,
      count: orders.length,
      orders,
    });
  } catch (err: any) {
    console.error('[Admin Orders API Error]', err);
    const msg = err?.name === 'AbortError'
      ? 'Inkthreadable API timed out after 7 seconds. Click "Sync Live" to retry.'
      : err?.message || 'Failed to fetch orders from Inkthreadable';
    return NextResponse.json({
      success: true,
      count: 0,
      orders: [],
      warning: msg,
    });
  }
}
