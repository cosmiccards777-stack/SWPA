import { NextResponse } from 'next/server';
import { UK_FREE_SHIPPING_THRESHOLD, UK_STANDARD_SHIPPING_FEE } from '@/lib/shipping';
import {
  getPayPalAccessToken,
  getPayPalOrderFinancials,
  getPayPalAccountBalance,
  PayPalOrderFinancials,
  PayPalBalanceInfo,
} from '@/lib/paypal';
import {
  getStripeBalance,
  getStripeOrderFinancials,
  isStripeConfigured,
  StripeBalanceInfo,
} from '@/lib/stripe';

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
    const queryStr = `AppId=${encodeURIComponent(appId)}&limit=100&format=json`;
    const signature = await sha1Hex(queryStr + apiKey);
    const url = `https://www.inkthreadable.co.uk/api/orders.php?${queryStr}&Signature=${signature}`;

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 7000);

    let res: Response;
    try {
      res = await fetch(url, {
        method: 'GET',
        cache: 'no-store',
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
    const activeOrders = rawOrders
      .map((entry) => entry?.order || entry)
      .filter((o) => {
        if (!o || String(o?.deleted).toLowerCase() === 'true') return false;
        const ext = String(o?.external_id || o?.externalId || '').trim().toUpperCase();
        // Exclude Inkthreadable credit top-ups (no SWPA- external_id) and internal test/dry-run orders
        if (!ext.startsWith('SWPA-')) return false;
        if (ext.includes('DRYRUN') || ext.includes('-TEST-')) return false;
        return true;
      });

    // Enrich with REAL captured totals, discounts & exact processor fees (Stripe for new orders, PayPal for older orders)
    const paypalMap = new Map<string, PayPalOrderFinancials>();
    let paypalBalance: PayPalBalanceInfo | null = null;
    let paypalBalanceNote: string | null = null;

    const allExtIds = activeOrders.map((o) => String(o?.external_id || o?.externalId || ''));

    // --- Stripe orders: external_id = SWPA-pi_xxxxx ---
    let stripeBalance: StripeBalanceInfo | null = null;
    if (isStripeConfigured()) {
      try {
        const stripeIds = allExtIds.filter((ext) => ext.startsWith('SWPA-pi_')).map((ext) => ext.slice(5));
        const [bal] = await Promise.all([
          getStripeBalance(),
          Promise.allSettled(
            stripeIds.map(async (piId) => {
              const fin = await getStripeOrderFinancials(piId);
              if (fin) {
                paypalMap.set(piId, {
                  grossPaid: fin.grossPaid,
                  paypalFee: fin.fee,
                  netReceived: fin.net,
                  discount: fin.discount,
                  shippingPaid: fin.shippingPaid,
                });
              }
            })
          ),
        ]);
        stripeBalance = bal;
      } catch (stripeErr) {
        console.error('[Admin Stripe Reconcile Skipped]', stripeErr);
      }
    }

    // --- Legacy PayPal orders (account may now be restricted — failures are non-fatal) ---
    try {
      const ppToken = await getPayPalAccessToken();
      const idsToLookup = allExtIds
        .filter((ext) => ext.startsWith('SWPA-') && !ext.startsWith('SWPA-DRYRUN-'))
        .map((ext) => ext.slice(5))
        .filter((id) => /^[A-Z0-9]{10,25}$/i.test(id));

      const [balRes] = await Promise.all([
        getPayPalAccountBalance(ppToken),
        Promise.allSettled(
          idsToLookup.map(async (ppId) => {
            const fin = await getPayPalOrderFinancials(ppId, ppToken);
            if (fin) paypalMap.set(ppId, fin);
          })
        ),
      ]);
      paypalBalance = balRes.balance;
      paypalBalanceNote = balRes.note || null;
    } catch (ppErr) {
      console.error('[Admin PayPal Reconcile Skipped]', ppErr);
    }

    // Combine live balances: Stripe (available now / pending payout) + PayPal (older funds)
    if (stripeBalance) {
      const available = (paypalBalance?.available || 0) + stripeBalance.available;
      const withheld = (paypalBalance?.withheld || 0) + stripeBalance.pending;
      paypalBalance = {
        currency: 'GBP',
        available: Number(available.toFixed(2)),
        withheld: Number(withheld.toFixed(2)),
        total: Number((available + withheld).toFixed(2)),
        asOfTime: new Date().toISOString(),
      };
      paypalBalanceNote = null;
    }

    const orders = activeOrders.map((o) => {
        const items = Array.isArray(o?.items)
          ? o.items.map((it: any) => it?.item || it)
          : [];
        const retailSubtotal = items.reduce((sum: number, it: any) => {
          const rp = parseFloat(it?.retailPrice ?? it?.retail_price ?? '0') || 0;
          const qty = parseInt(it?.quantity || '1', 10) || 1;
          return sum + rp * qty;
        }, 0);
        const itemsSummary = items
          .map((it: any) => `${parseInt(it?.quantity || '1', 10) || 1}x ${it?.pn || it?.sku || it?.name || 'Item'}`)
          .join('; ');

        const inkTotal = parseFloat(o?.summary?.total ?? o?.total ?? '0') || 0;
        const inkShipping = parseFloat(o?.summary?.shippingPrice ?? o?.summary?.shipping_price ?? '0') || 0;
        const inkVat = parseFloat(o?.summary?.vat ?? o?.summary?.tax ?? '0') || 0;
        const inkSubtotalRaw = parseFloat(o?.summary?.subtotal ?? o?.summary?.subTotal ?? 'NaN');
        const inkSubtotal = !isNaN(inkSubtotalRaw)
          ? inkSubtotalRaw
          : Math.max(0, Number((inkTotal - inkShipping - inkVat).toFixed(2)));

        const paidAt = o?.payment?.paid_at || o?.payment?.paidAt || null;
        const status = String(o?.status || 'unknown');
        const addr = o?.shipping_address || o?.shippingAddress || {};
        const buyer =
          [addr?.firstName || addr?.first_name, addr?.lastName || addr?.last_name].filter(Boolean).join(' ') ||
          addr?.name ||
          'Customer';
        const country = addr?.country || 'United Kingdom';
        const postcode = String(addr?.postalCode || addr?.postal_code || addr?.postcode || '');
        const city = String(addr?.city || '');

        const shipment = Array.isArray(o?.shipments) ? o.shipments[0] : o?.shipping || o?.tracking || {};
        const trackingNumber = String(
          shipment?.trackingNumber || shipment?.tracking_number || o?.tracking_number || o?.trackingNumber || ''
        );
        const trackingUrl = String(
          shipment?.trackingUrl || shipment?.tracking_url || o?.tracking_url || o?.trackingUrl || ''
        );
        const carrier = String(
          shipment?.carrier || shipment?.method || o?.shipping?.method || ''
        );

        const extId = String(o?.external_id || o?.externalId || '');
        const ppId = extId.startsWith('SWPA-') ? extId.slice(5) : '';
        const ppFin = ppId ? paypalMap.get(ppId) : undefined;

        // Use REAL PayPal captured figures when available (exact discounts, promos, shipping & fees), fallback to estimates
        const isUK = country.toLowerCase().includes('united kingdom') || country.toUpperCase() === 'GB';
        const estCustomerShipping = ppFin
          ? ppFin.shippingPaid
          : isUK
            ? retailSubtotal >= UK_FREE_SHIPPING_THRESHOLD
              ? 0
              : UK_STANDARD_SHIPPING_FEE
            : inkShipping;

        const discountApplied = ppFin ? ppFin.discount : 0;
        const estGrossPaid = ppFin
          ? ppFin.grossPaid
          : Number((retailSubtotal + estCustomerShipping).toFixed(2));
        const estPayPalFee =
          ppFin && ppFin.paypalFee !== null
            ? ppFin.paypalFee
            : estGrossPaid > 0
              ? Number((estGrossPaid * 0.029 + 0.3).toFixed(2))
              : 0;
        const estNetProfit =
          ppFin && ppFin.netReceived !== null
            ? Number((ppFin.netReceived - inkTotal).toFixed(2))
            : Number((estGrossPaid - inkTotal - estPayPalFee).toFixed(2));
        const marginPct = estGrossPaid > 0 ? Number(((estNetProfit / estGrossPaid) * 100).toFixed(1)) : 0;

        return {
          id: String(o?.id || ''),
          externalId: extId,
          createdAt: String(o?.created_at || o?.createdAt || ''),
          paidAt: paidAt ? String(paidAt) : null,
          status,
          isPaid:
            Boolean(paidAt) ||
            ['paid', 'stock allocation', 'printing', 'quality control', 'dispatched', 'shipped', 'delivered', 'completed'].includes(
              status.toLowerCase()
            ),
          buyer,
          country,
          city,
          postcode,
          itemCount: items.reduce((s: number, it: any) => s + (parseInt(it?.quantity || '1', 10) || 1), 0),
          itemsSummary,
          trackingNumber,
          trackingUrl,
          carrier,
          retailSubtotal: Number(retailSubtotal.toFixed(2)),
          discountApplied: Number(discountApplied.toFixed(2)),
          estCustomerShipping: Number(estCustomerShipping.toFixed(2)),
          estGrossPaid,
          paypalVerified: Boolean(ppFin),
          inkSubtotal: Number(inkSubtotal.toFixed(2)),
          inkShipping: Number(inkShipping.toFixed(2)),
          inkVat: Number(inkVat.toFixed(2)),
          inkTotal: Number(inkTotal.toFixed(2)),
          estPayPalFee,
          estNetProfit,
          marginPct,
        };
      });

    return NextResponse.json(
      {
        success: true,
        count: orders.length,
        orders,
        paypalBalance,
        paypalBalanceNote,
        syncedAt: new Date().toISOString(),
      },
      {
        headers: {
          'Cache-Control': 'no-store, no-cache, must-revalidate, max-age=0',
        },
      }
    );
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
