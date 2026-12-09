import { NextResponse } from 'next/server';
import { verifyStripeWebhook } from '@/lib/stripe';
import { fulfilStripeSession } from '@/lib/stripe-fulfilment';

export const runtime = 'edge';

/**
 * Stripe webhook — guarantees every PAID order is sent to the supplier + emailed,
 * even if the customer closes the tab before returning to the success page.
 * Stripe Dashboard → Developers → Webhooks → endpoint: https://swpamerch.uk/api/stripe/webhook
 * Events: checkout.session.completed, checkout.session.async_payment_succeeded
 */
export async function POST(req: Request) {
  const secret = (process.env.STRIPE_WEBHOOK_SECRET || '').trim();
  if (!secret) {
    return NextResponse.json({ error: 'STRIPE_WEBHOOK_SECRET not configured' }, { status: 503 });
  }

  const rawBody = await req.text();
  const valid = await verifyStripeWebhook(rawBody, req.headers.get('stripe-signature'), secret);
  if (!valid) {
    return NextResponse.json({ error: 'Invalid signature' }, { status: 400 });
  }

  let event: any;
  try {
    event = JSON.parse(rawBody);
  } catch {
    return NextResponse.json({ error: 'Invalid payload' }, { status: 400 });
  }

  if (
    event?.type === 'checkout.session.completed' ||
    event?.type === 'checkout.session.async_payment_succeeded'
  ) {
    try {
      const result = await fulfilStripeSession(event.data.object);
      return NextResponse.json({ received: true, status: result.status });
    } catch (err: any) {
      console.error('[Stripe Webhook Fulfilment Error]', err);
      // Non-2xx makes Stripe retry automatically
      return NextResponse.json({ error: err?.message || 'Fulfilment error' }, { status: 500 });
    }
  }

  return NextResponse.json({ received: true, ignored: event?.type });
}
