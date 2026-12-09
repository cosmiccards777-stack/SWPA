/**
 * Minimal Stripe REST client (edge-runtime compatible — no Node SDK needed).
 * Used for Stripe Checkout sessions, webhook signature verification, fulfilment locking,
 * and admin dashboard reconciliation (real fees / net / balance).
 */

const STRIPE_API = 'https://api.stripe.com/v1';

export class StripeApiError extends Error {
  status: number;
  code?: string;
  constructor(message: string, status: number, code?: string) {
    super(message);
    this.status = status;
    this.code = code;
  }
}

export function getStripeKey(): string {
  return (process.env.STRIPE_SECRET_KEY || '').trim();
}

export function isStripeConfigured(): boolean {
  return getStripeKey().length > 0;
}

/** Only LIVE keys push real orders to the print supplier. Test keys never trigger production orders. */
export function isStripeLive(): boolean {
  const key = getStripeKey();
  return key.startsWith('sk_live_') || key.startsWith('rk_live_');
}

/** Encodes nested objects/arrays into Stripe's form-encoded bracket notation. */
function encodeForm(value: any, prefix: string, out: string[]) {
  if (value === undefined || value === null) return;
  if (Array.isArray(value)) {
    value.forEach((v, i) => encodeForm(v, `${prefix}[${i}]`, out));
  } else if (typeof value === 'object') {
    for (const [k, v] of Object.entries(value)) {
      encodeForm(v, prefix ? `${prefix}[${k}]` : k, out);
    }
  } else {
    out.push(`${encodeURIComponent(prefix)}=${encodeURIComponent(String(value))}`);
  }
}

export function toFormBody(params: Record<string, any>): string {
  const out: string[] = [];
  encodeForm(params, '', out);
  return out.join('&');
}

export async function stripeRequest<T = any>(
  method: 'GET' | 'POST' | 'DELETE',
  path: string,
  params?: Record<string, any>,
  options?: { idempotencyKey?: string; timeoutMs?: number }
): Promise<T> {
  const key = getStripeKey();
  if (!key) {
    throw new StripeApiError('STRIPE_SECRET_KEY is not configured in Cloudflare Pages environment variables.', 503);
  }

  const body = params ? toFormBody(params) : '';
  const url = method === 'GET' && body ? `${STRIPE_API}${path}?${body}` : `${STRIPE_API}${path}`;

  const headers: Record<string, string> = {
    Authorization: `Bearer ${key}`,
  };
  if (method !== 'GET') headers['Content-Type'] = 'application/x-www-form-urlencoded';
  if (options?.idempotencyKey) headers['Idempotency-Key'] = options.idempotencyKey;

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), options?.timeoutMs ?? 15000);

  try {
    const res = await fetch(url, {
      method,
      headers,
      body: method === 'GET' ? undefined : body,
      cache: 'no-store',
      signal: controller.signal,
    });
    const data: any = await res.json().catch(() => ({}));
    if (!res.ok) {
      throw new StripeApiError(
        data?.error?.message || `Stripe API returned HTTP ${res.status}`,
        res.status,
        data?.error?.code
      );
    }
    return data as T;
  } finally {
    clearTimeout(timeout);
  }
}

/**
 * Verifies the `Stripe-Signature` header of a webhook (HMAC-SHA256 over `${timestamp}.${rawBody}`).
 */
export async function verifyStripeWebhook(
  rawBody: string,
  signatureHeader: string | null,
  secret: string,
  toleranceSeconds = 300
): Promise<boolean> {
  if (!signatureHeader || !secret) return false;

  const parts = signatureHeader.split(',').map((p) => p.trim());
  const timestamp = parts.find((p) => p.startsWith('t='))?.slice(2);
  const signatures = parts.filter((p) => p.startsWith('v1=')).map((p) => p.slice(3));
  if (!timestamp || signatures.length === 0) return false;

  const age = Math.abs(Date.now() / 1000 - Number(timestamp));
  if (!isFinite(age) || age > toleranceSeconds) return false;

  const enc = new TextEncoder();
  const cryptoKey = await crypto.subtle.importKey(
    'raw',
    enc.encode(secret),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign']
  );
  const sigBuf = await crypto.subtle.sign('HMAC', cryptoKey, enc.encode(`${timestamp}.${rawBody}`));
  const expected = Array.from(new Uint8Array(sigBuf))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');

  return signatures.some((sig) => {
    if (sig.length !== expected.length) return false;
    let diff = 0;
    for (let i = 0; i < sig.length; i++) diff |= sig.charCodeAt(i) ^ expected.charCodeAt(i);
    return diff === 0;
  });
}

/**
 * Atomic "claim" so an order is only ever sent to the print supplier ONCE, even when the Stripe
 * webhook and the customer's success page both try to fulfil it at the same moment.
 * Stripe coupon IDs are unique, so creating a coupon with a fixed ID succeeds exactly once.
 * Returns true if THIS caller won the claim, false if someone else already fulfilled it.
 */
export async function claimFulfilment(sessionId: string): Promise<boolean> {
  try {
    await stripeRequest('POST', '/coupons', {
      id: `swpa_fulfil_${sessionId.slice(-40)}`,
      name: 'Fulfilment lock (internal)',
      percent_off: 1,
      duration: 'once',
      max_redemptions: 1,
    });
    return true;
  } catch (err: any) {
    if (err instanceof StripeApiError && (err.code === 'resource_already_exists' || /already exists/i.test(err.message))) {
      return false;
    }
    throw err;
  }
}

export interface StripeOrderFinancials {
  grossPaid: number;
  fee: number | null;
  net: number | null;
  discount: number;
  shippingPaid: number;
}

/** Exact captured amount, real Stripe fee and net for a payment (used by /admin reconciliation). */
export async function getStripeOrderFinancials(paymentIntentId: string): Promise<StripeOrderFinancials | null> {
  try {
    const pi: any = await stripeRequest('GET', `/payment_intents/${encodeURIComponent(paymentIntentId)}`, {
      expand: ['latest_charge.balance_transaction'],
    });
    const received = Number(pi?.amount_received ?? 0);
    if (!received || pi?.status !== 'succeeded') return null;

    const bt = pi?.latest_charge?.balance_transaction;
    const fee = bt && typeof bt === 'object' && typeof bt.fee === 'number' ? bt.fee / 100 : null;
    const net = bt && typeof bt === 'object' && typeof bt.net === 'number' ? bt.net / 100 : null;

    return {
      grossPaid: Number((received / 100).toFixed(2)),
      fee: fee !== null ? Number(fee.toFixed(2)) : null,
      net: net !== null ? Number(net.toFixed(2)) : null,
      discount: Number(parseFloat(pi?.metadata?.disc || '0') || 0),
      shippingPaid: Number(parseFloat(pi?.metadata?.ship || '0') || 0),
    };
  } catch {
    return null;
  }
}

export interface StripeBalanceInfo {
  available: number;
  pending: number;
}

export async function getStripeBalance(): Promise<StripeBalanceInfo | null> {
  try {
    const bal: any = await stripeRequest('GET', '/balance');
    const sum = (list: any[]) =>
      (Array.isArray(list) ? list : [])
        .filter((b) => String(b?.currency).toLowerCase() === 'gbp')
        .reduce((s, b) => s + (Number(b?.amount) || 0), 0) / 100;
    return {
      available: Number(sum(bal?.available).toFixed(2)),
      pending: Number(sum(bal?.pending).toFixed(2)),
    };
  } catch {
    return null;
  }
}
