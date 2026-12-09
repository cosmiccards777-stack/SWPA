import { NextResponse } from 'next/server';
import { stripeRequest } from '@/lib/stripe';
import { buildOrderFromSession, fulfilStripeSession } from '@/lib/stripe-fulfilment';

export const runtime = 'edge';

/**
 * Called by /order-success after Stripe redirects back. Verifies payment directly with Stripe and
 * fulfils the order (safe alongside the webhook — only one of them ever submits to the supplier).
 */
export async function GET(req: Request) {
  const sessionId = new URL(req.url).searchParams.get('session_id') || '';
  if (!/^cs_(live|test)_[A-Za-z0-9]+$/.test(sessionId)) {
    return NextResponse.json({ error: 'Invalid session' }, { status: 400 });
  }

  try {
    const session = await stripeRequest<any>('GET', `/checkout/sessions/${sessionId}`);

    if (session.payment_status !== 'paid') {
      return NextResponse.json(
        { error: 'Payment not completed yet. If you were charged, your order will appear shortly by email.' },
        { status: 402 }
      );
    }

    let status = 'pending';
    let fulfillment: any = null;
    let order = buildOrderFromSession(session);
    try {
      const result = await fulfilStripeSession(session);
      status = result.status;
      order = result.order;
      fulfillment = result.fulfillment || null;
    } catch (e) {
      // Customer still sees their confirmation; the webhook will retry fulfilment automatically
      console.error('[Stripe confirm fulfilment error]', e);
    }

    return NextResponse.json({
      success: true,
      status,
      orderNumber: order.orderNumber,
      total: order.total,
      promoCode: order.discounts.promoCode || null,
      customer: {
        fullName: order.shipping.fullName,
        address1: order.shipping.address1,
        address2: order.shipping.address2,
        city: order.shipping.city,
        postcode: order.shipping.postcode,
        countryCode: order.shipping.countryCode,
        email: order.shipping.email,
      },
      items: order.items.map((i) => ({ title: i.title, size: i.size, color: i.color, quantity: i.quantity, price: i.price })),
      fulfillment,
    });
  } catch (err: any) {
    console.error('Stripe confirm error:', err);
    return NextResponse.json({ error: err?.message || 'Could not verify payment' }, { status: 500 });
  }
}
