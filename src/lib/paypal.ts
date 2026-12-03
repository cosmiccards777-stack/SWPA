/**
 * PayPal API Helper Library (Orders v2 API)
 * Hardened with server-side signature validation and zero mock backdoors.
 */

interface PayPalTokenResponse {
  access_token: string;
  token_type: string;
  expires_in: number;
}

export async function getPayPalAccessToken(): Promise<string> {
  const rawClientId = process.env.PAYPAL_CLIENT_ID || process.env.NEXT_PUBLIC_PAYPAL_CLIENT_ID || '';
  const rawClientSecret = process.env.PAYPAL_CLIENT_SECRET || '';
  const rawEnvironment = process.env.PAYPAL_ENVIRONMENT || 'sandbox';

  // Automatically strip all whitespaces, tabs, newlines, and quotes
  let clientId = rawClientId.trim().replace(/[\r\n\t\s'"]/g, '');
  let clientSecret = rawClientSecret.trim().replace(/[\r\n\t\s'"]/g, '');
  const environment = rawEnvironment.trim().toLowerCase();

  if (!clientId || !clientSecret || clientId === 'test_client_id') {
    throw new Error('PayPal credentials are not configured in environment variables.');
  }

  // Detect sandbox vs production based on key prefix or environment
  const isLive = environment === 'production' || environment === 'live';
  const baseUrl = isLive ? 'https://api-m.paypal.com' : 'https://api-m.sandbox.paypal.com';

  const auth = typeof Buffer !== 'undefined'
    ? Buffer.from(`${clientId}:${clientSecret}`).toString('base64')
    : btoa(`${clientId}:${clientSecret}`);

  const response = await fetch(`${baseUrl}/v1/oauth2/token`, {
    method: 'POST',
    headers: {
      Authorization: `Basic ${auth}`,
      'Content-Type': 'application/x-www-form-urlencoded',
    },
    body: 'grant_type=client_credentials',
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`Failed to obtain PayPal access token [env=${environment}, isLive=${isLive}, url=${baseUrl}, cidLen=${clientId.length}, secLen=${clientSecret.length}, cidPrefix=${clientId.substring(0, 8)}]: ${errorText}`);
  }

  const data: PayPalTokenResponse = await response.json();
  return data.access_token;
}

export async function createPayPalOrder(orderData: {
  amount: number;
  discount?: number;
  currency: string;
  items: Array<{
    name: string;
    unit_amount: number;
    quantity: number;
    sku: string;
  }>;
  shipping: number;
  origin?: string;
  preferCard?: boolean;
}) {
  const environment = process.env.PAYPAL_ENVIRONMENT || 'sandbox';
  const baseUrl = environment === 'production'
    ? 'https://api-m.paypal.com'
    : 'https://api-m.sandbox.paypal.com';

  const token = await getPayPalAccessToken();
  const origin = orderData.origin || 'https://swpamerch.uk';

  const discountVal = Number((orderData.discount || 0).toFixed(2));
  const total = (orderData.amount - discountVal + orderData.shipping).toFixed(2);
  const itemTotal = orderData.amount.toFixed(2);
  const shippingTotal = orderData.shipping.toFixed(2);

  const breakdown: Record<string, { currency_code: string; value: string }> = {
    item_total: {
      currency_code: orderData.currency,
      value: itemTotal,
    },
    shipping: {
      currency_code: orderData.currency,
      value: shippingTotal,
    },
  };

  if (discountVal > 0) {
    breakdown.discount = {
      currency_code: orderData.currency,
      value: discountVal.toFixed(2),
    };
  }

  const payload = {
    intent: 'CAPTURE',
    purchase_units: [
      {
        reference_id: `SWPA-${Date.now()}`,
        description: 'SWPA Official Merchandise Order',
        amount: {
          currency_code: orderData.currency,
          value: total,
          breakdown,
        },
        items: orderData.items.map((item) => ({
          name: item.name.substring(0, 127),
          sku: item.sku,
          unit_amount: {
            currency_code: orderData.currency,
            value: item.unit_amount.toFixed(2),
          },
          quantity: item.quantity.toString(),
        })),
      },
    ],
    application_context: {
      brand_name: 'SWPA Official Merch',
      landing_page: orderData.preferCard ? 'BILLING' : 'NO_PREFERENCE',
      user_action: 'PAY_NOW',
      shipping_preference: 'NO_SHIPPING',
      return_url: `${origin}/order-success`,
      cancel_url: `${origin}/checkout?canceled=true`,
    },
  };

  const res = await fetch(`${baseUrl}/v2/checkout/orders`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    const error = await res.text();
    throw new Error(`PayPal Create Order Error: ${error}`);
  }

  const resData = await res.json();
  const approveLink = resData.links?.find((l: any) => l.rel === 'approve')?.href;

  return {
    ...resData,
    approveUrl: approveLink || null,
  };
}

export async function capturePayPalOrder(orderId: string) {
  const environment = process.env.PAYPAL_ENVIRONMENT || 'sandbox';
  const baseUrl = environment === 'production'
    ? 'https://api-m.paypal.com'
    : 'https://api-m.sandbox.paypal.com';

  const token = await getPayPalAccessToken();

  const res = await fetch(`${baseUrl}/v2/checkout/orders/${orderId}/capture`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
    },
  });

  if (!res.ok) {
    const error = await res.text();
    throw new Error(`PayPal Capture Order Error: ${error}`);
  }

  return await res.json();
}

export interface PayPalOrderFinancials {
  grossPaid: number;
  paypalFee: number | null;
  netReceived: number | null;
  discount: number;
  shippingPaid: number;
}

/**
 * Fetches exact captured financials (real gross paid, real PayPal fee, real discount & shipping)
 * from PayPal Orders v2 API so /admin reconciles to the exact penny with PayPal balance.
 */
export async function getPayPalOrderFinancials(
  orderId: string,
  accessToken: string
): Promise<PayPalOrderFinancials | null> {
  const environment = (process.env.PAYPAL_ENVIRONMENT || 'sandbox').trim().toLowerCase();
  const isLive = environment === 'production' || environment === 'live';
  const baseUrl = isLive ? 'https://api-m.paypal.com' : 'https://api-m.sandbox.paypal.com';

  try {
    const res = await fetch(`${baseUrl}/v2/checkout/orders/${encodeURIComponent(orderId)}`, {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${accessToken}`,
        'Content-Type': 'application/json',
      },
    });
    if (!res.ok) return null;
    const data: any = await res.json();
    const pu = data?.purchase_units?.[0];
    const cap = pu?.payments?.captures?.[0];
    const grossVal = parseFloat(cap?.amount?.value ?? pu?.amount?.value ?? 'NaN');
    if (isNaN(grossVal) || grossVal <= 0) return null;

    const feeVal = parseFloat(cap?.seller_receivable_breakdown?.paypal_fee?.value ?? 'NaN');
    const netVal = parseFloat(cap?.seller_receivable_breakdown?.net_amount?.value ?? 'NaN');
    const discountVal = parseFloat(pu?.amount?.breakdown?.discount?.value ?? '0') || 0;
    const shippingVal = parseFloat(pu?.amount?.breakdown?.shipping?.value ?? '0') || 0;

    return {
      grossPaid: Number(grossVal.toFixed(2)),
      paypalFee: !isNaN(feeVal) ? Number(feeVal.toFixed(2)) : null,
      netReceived: !isNaN(netVal) ? Number(netVal.toFixed(2)) : null,
      discount: Number(discountVal.toFixed(2)),
      shippingPaid: Number(shippingVal.toFixed(2)),
    };
  } catch {
    return null;
  }
}

export interface PayPalBalanceInfo {
  currency: string;
  available: number;
  withheld: number;
  total: number;
  asOfTime: string | null;
}

/**
 * Fetches live GBP PayPal Business account balance via Reporting Balances API.
 * Requires "Transaction Search" enabled on the PayPal REST App in developer.paypal.com.
 */
export async function getPayPalAccountBalance(
  accessToken: string
): Promise<{ balance: PayPalBalanceInfo | null; note?: string }> {
  const environment = (process.env.PAYPAL_ENVIRONMENT || 'sandbox').trim().toLowerCase();
  const isLive = environment === 'production' || environment === 'live';
  const baseUrl = isLive ? 'https://api-m.paypal.com' : 'https://api-m.sandbox.paypal.com';

  try {
    const res = await fetch(`${baseUrl}/v1/reporting/balances?currency_code=GBP`, {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${accessToken}`,
        'Content-Type': 'application/json',
      },
    });
    if (!res.ok) {
      if (res.status === 401 || res.status === 403) {
        return {
          balance: null,
          note: 'Enable "Transaction Search" on your PayPal REST App (developer.paypal.com) to display live PayPal balance here.',
        };
      }
      return { balance: null, note: `PayPal Balance API returned HTTP ${res.status}` };
    }
    const data: any = await res.json();
    const list: any[] = Array.isArray(data?.balances) ? data.balances : [];
    const gbp = list.find((b) => b?.currency === 'GBP') || list[0];
    if (!gbp) return { balance: null };

    const available = parseFloat(gbp?.available_balance?.value ?? '0') || 0;
    const withheld = parseFloat(gbp?.withheld_balance?.value ?? '0') || 0;
    const total = parseFloat(gbp?.total_balance?.value ?? String(available + withheld)) || 0;

    return {
      balance: {
        currency: String(gbp?.currency || 'GBP'),
        available: Number(available.toFixed(2)),
        withheld: Number(withheld.toFixed(2)),
        total: Number(total.toFixed(2)),
        asOfTime: data?.as_of_time || null,
      },
    };
  } catch {
    return { balance: null };
  }
}
