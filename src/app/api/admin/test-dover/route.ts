import { NextResponse } from 'next/server';
import { submitOrderToInkthreadable, PRODUCT_DESIGN_MAP } from '@/lib/inkthreadable';
import { getPayPalAccessToken } from '@/lib/paypal';
import { stripeRequest, isStripeConfigured } from '@/lib/stripe';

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

  const testType = (new URL(req.url).searchParams.get('test') || '').trim();

  if (testType === 'new-drops') {
    const orderId = `SWPA-NEW-DROPS-TEST-${Date.now()}`;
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
        { handle: 'back-english-farmers-hoodie', sku: 'JH001-DBL-L', quantity: 1, title: 'Back English Farmers Heavyweight Hoodie', size: 'Large', color: 'Deep Black', price: 39.99, mockup: 'https://swpamerch.uk/images/products/back-english-farmers-hoodie-front.png', backMockup: 'https://swpamerch.uk/images/products/back-english-farmers-hoodie-back.png' },
        { handle: 'back-english-farmers-t-shirt', sku: 'STTU964-BLK-L', quantity: 1, title: 'Back English Farmers Classic T-Shirt', size: 'Large', color: 'Black', price: 21.99, mockup: 'https://swpamerch.uk/images/products/back-english-farmers-t-shirt-front.png', backMockup: 'https://swpamerch.uk/images/products/back-english-farmers-t-shirt-back.png' },
        { handle: 'back-english-farmers-cap', sku: 'AS-1114-BLK', quantity: 1, title: 'Back English Farmers Surf Cap', size: 'One Size', color: 'Black', price: 24.99, mockup: 'https://swpamerch.uk/images/products/back-english-farmers-cap-black.png' },
        { handle: 'back-english-farmers-mug', sku: 'MUG-CER-WHI', quantity: 1, title: 'Back English Farmers 11oz Ceramic Mug', size: '11oz', color: 'Black', price: 12.99, mockup: 'https://swpamerch.uk/images/products/back-english-farmers-mug.png' },
        { handle: 'back-english-farmers-leg-joggers', sku: 'JH128-DBL-L', quantity: 1, title: 'Back English Farmers Heavyweight Joggers', size: 'Large', color: 'Deep Black', price: 35.99, mockup: 'https://swpamerch.uk/images/products/back-english-farmers-leg-joggers.png' },
        { handle: 'back-english-farmers-cuffed-joggers', sku: 'STBU185-BLK-L', quantity: 1, title: 'Back English Farmers Premium Cuffed Joggers', size: 'Large', color: 'Black', price: 44.99, mockup: 'https://swpamerch.uk/images/products/back-english-farmers-cuffed-joggers.png' },
        { handle: 'free-speech-hoodie', sku: 'JH001-DBL-L', quantity: 1, title: 'Free Speech Is Not A Crime Heavyweight Hoodie', size: 'Large', color: 'Deep Black', price: 39.99, mockup: 'https://swpamerch.uk/images/products/free-speech-hoodie-front.png', backMockup: 'https://swpamerch.uk/images/products/free-speech-hoodie-back.png' },
        { handle: 'free-speech-t-shirt', sku: 'STTU964-BLK-L', quantity: 1, title: 'Free Speech Is Not A Crime Classic T-Shirt', size: 'Large', color: 'Black', price: 21.99, mockup: 'https://swpamerch.uk/images/products/free-speech-t-shirt-front.png', backMockup: 'https://swpamerch.uk/images/products/free-speech-t-shirt-back.png' },
        { handle: 'free-speech-cap', sku: 'AS-1114-BLK', quantity: 1, title: 'Free Speech Is Not A Crime Surf Cap', size: 'One Size', color: 'Black', price: 24.99, mockup: 'https://swpamerch.uk/images/products/free-speech-cap-black.png' },
        { handle: 'free-speech-mug', sku: 'MUG-CER-WHI', quantity: 1, title: 'Free Speech Is Not A Crime 11oz Ceramic Mug', size: '11oz', color: 'Black', price: 12.99, mockup: 'https://swpamerch.uk/images/products/free-speech-mug.png' },
        { handle: 'free-speech-leg-joggers', sku: 'JH128-DBL-L', quantity: 1, title: 'Free Speech Is Not A Crime Heavyweight Joggers', size: 'Large', color: 'Deep Black', price: 35.99, mockup: 'https://swpamerch.uk/images/products/free-speech-leg-joggers.png' },
        { handle: 'free-speech-cuffed-joggers', sku: 'STBU185-BLK-L', quantity: 1, title: 'Free Speech Is Not A Crime Premium Cuffed Joggers', size: 'Large', color: 'Black', price: 44.99, mockup: 'https://swpamerch.uk/images/products/free-speech-cuffed-joggers.png' },
      ],
    });

    let verifiedInInkthreadable: ReturnType<typeof formatOrder> | null = null;
    if (result.success && result.inkthreadableOrderId) {
      try {
        verifiedInInkthreadable = await fetchInkOrderById(result.inkthreadableOrderId);
      } catch {
        verifiedInInkthreadable = null;
      }
    }

    return NextResponse.json({
      ok: result.success,
      test: 'new-drops',
      dryRun: true,
      autoPayDisabled: true,
      orderId,
      submitResult: result,
      verifiedInInkthreadable,
    });
  }

  if (testType === 'defund-bbc') {
    const orderId = `SWPA-DEFUND-BBC-TEST-${Date.now()}`;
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
          handle: 'defund-bbc-hoodie',
          sku: 'JH001-DBL-L',
          quantity: 1,
          title: 'Defund The BBC Heavyweight Hoodie',
          size: 'Large',
          color: 'Deep Black',
          price: 39.99,
          mockup: 'https://swpamerch.uk/images/products/defund-bbc-hoodie-front.png',
          backMockup: 'https://swpamerch.uk/images/products/defund-bbc-hoodie-back.png',
        },
        {
          handle: 'defund-bbc-t-shirt',
          sku: 'STTU964-BLK-L',
          quantity: 1,
          title: 'Defund The BBC Heavyweight T-Shirt',
          size: 'Large',
          color: 'Black',
          price: 21.99,
          mockup: 'https://swpamerch.uk/images/products/defund-bbc-t-shirt-front.png',
          backMockup: 'https://swpamerch.uk/images/products/defund-bbc-t-shirt-back.png',
        },
        {
          handle: 'defund-bbc-cap',
          sku: 'AS-1114-BLK',
          quantity: 1,
          title: 'Defund The BBC Classic Dad Cap',
          size: 'One Size',
          color: 'Black',
          price: 24.99,
          mockup: 'https://swpamerch.uk/images/products/defund-bbc-cap-black.png',
        },
        {
          handle: 'defund-bbc-mug',
          sku: 'MUG-CER-WHI',
          quantity: 1,
          title: 'Defund The BBC 11oz Ceramic Mug',
          size: '11oz',
          color: 'Black',
          price: 12.99,
          mockup: 'https://swpamerch.uk/images/products/defund-bbc-mug.png',
        },
        {
          handle: 'defund-bbc-leg-joggers',
          sku: 'JH128-DBL-L',
          quantity: 1,
          title: 'Defund The BBC Heavyweight Joggers',
          size: 'Large',
          color: 'Deep Black',
          price: 35.99,
          mockup: 'https://swpamerch.uk/images/products/defund-bbc-leg-joggers.png',
        },
        {
          handle: 'defund-bbc-cuffed-joggers',
          sku: 'STBU185-BLK-L',
          quantity: 1,
          title: 'Defund The BBC Premium Cuffed Joggers',
          size: 'Large',
          color: 'Black',
          price: 44.99,
          mockup: 'https://swpamerch.uk/images/products/defund-bbc-cuffed-joggers.png',
        },
      ],
    });

    let verifiedInInkthreadable: ReturnType<typeof formatOrder> | null = null;
    if (result.success && result.inkthreadableOrderId) {
      try {
        verifiedInInkthreadable = await fetchInkOrderById(result.inkthreadableOrderId);
      } catch {
        verifiedInInkthreadable = null;
      }
    }

    return NextResponse.json({
      ok: result.success,
      test: 'defund-bbc',
      dryRun: true,
      autoPayDisabled: true,
      orderId,
      submitResult: result,
      verifiedInInkthreadable,
    });
  }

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

  // Resolve missing customer emails from Resend sent-email history, Stripe PaymentIntent metadata, and PayPal Orders v2
  const targetOrdersMap = new Map<string, ReturnType<typeof formatOrder>>();
  for (const o of [...snoodOrders, ...doverOrders, ...unpaidReceivedOrders]) {
    if (o.inkId) targetOrdersMap.set(String(o.inkId), o);
  }
  const targetOrders = Array.from(targetOrdersMap.values());

  const resendDebug: { fetchedCount: number; error?: string } = { fetchedCount: 0 };
  const resendKey = (process.env.RESEND_API_KEY || '').trim();
  if (resendKey && resendKey !== 're_test') {
    try {
      const rRes = await fetch('https://api.resend.com/emails?limit=100', {
        headers: { Authorization: `Bearer ${resendKey}`, Accept: 'application/json' },
      });
      if (rRes.ok) {
        const rJson: any = await rRes.json();
        const sentList: any[] = Array.isArray(rJson?.data) ? rJson.data : [];
        resendDebug.fetchedCount = sentList.length;
        for (const o of targetOrders) {
          if (o.email || !o.externalId) continue;
          const suffix = String(o.externalId).slice(-8).toUpperCase();
          const match = sentList.find((em) => {
            const subj = String(em?.subject || '').toUpperCase();
            const toArr: string[] = Array.isArray(em?.to) ? em.to : [];
            const firstTo = String(toArr[0] || '').toLowerCase();
            if (!firstTo || firstTo === 'sales@swpamerch.uk' || firstTo === 'swpamerch@gmail.com') return false;
            return subj.includes(suffix);
          });
          if (match?.to?.[0]) o.email = String(match.to[0]);
        }
      } else {
        resendDebug.error = `HTTP ${rRes.status}: ${(await rRes.text()).slice(0, 140)}`;
      }
    } catch (e: any) {
      resendDebug.error = String(e?.message || e);
    }
  }

  if (isStripeConfigured()) {
    await Promise.allSettled(
      targetOrders
        .filter((o) => !o.email && String(o.externalId || '').startsWith('SWPA-pi_'))
        .map(async (o) => {
          const piId = String(o.externalId).slice(5);
          const pi = await stripeRequest<any>('GET', `/payment_intents/${encodeURIComponent(piId)}`);
          const found = pi?.metadata?.email || pi?.receipt_email || null;
          if (found) o.email = String(found);
        })
    );
  }

  const paypalMissing = targetOrders.filter(
    (o) => !o.email && String(o.externalId || '').startsWith('SWPA-') && !String(o.externalId || '').startsWith('SWPA-pi_')
  );
  if (paypalMissing.length > 0) {
    try {
      const ppToken = await getPayPalAccessToken();
      const env = (process.env.PAYPAL_ENVIRONMENT || 'sandbox').trim().toLowerCase();
      const baseUrl = env === 'production' || env === 'live' ? 'https://api-m.paypal.com' : 'https://api-m.sandbox.paypal.com';
      await Promise.allSettled(
        paypalMissing.map(async (o) => {
          const ppId = String(o.externalId).slice(5);
          const pRes = await fetch(`${baseUrl}/v2/checkout/orders/${encodeURIComponent(ppId)}`, {
            headers: { Authorization: `Bearer ${ppToken}`, Accept: 'application/json' },
          });
          if (pRes.ok) {
            const ppOrder: any = await pRes.json();
            const found = ppOrder?.payer?.email_address || ppOrder?.payment_source?.paypal?.email_address || null;
            if (found) o.email = String(found);
          }
        })
      );
    } catch {
      // PayPal account may be restricted
    }
  }

  return NextResponse.json({
    success: true,
    resendDebug,
    snoodOrderCount: snoodOrders.length,
    snoodOrders,
    doverOrderCount: doverOrders.length,
    doverOrders,
    unpaidReceivedCount: unpaidReceivedOrders.length,
    unpaidReceivedOrders,
  });
}
