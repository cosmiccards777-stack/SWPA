import { NextResponse } from 'next/server';
import { sendReturnRequestEmail } from '@/lib/email';

export const runtime = 'edge';

const clip = (v: unknown, max: number) => String(v ?? '').trim().slice(0, max);

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const name = clip(body?.name, 120);
    const email = clip(body?.email, 254);
    const orderNumber = clip(body?.orderNumber, 80);
    const requestType = clip(body?.requestType, 80);
    const itemDetails = clip(body?.itemDetails, 300);
    const reason = clip(body?.reason, 2500);

    if (
      !name ||
      !email ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
      !orderNumber ||
      !requestType ||
      !itemDetails ||
      !reason
    ) {
      return NextResponse.json(
        { error: 'Please complete all required fields with a valid email address.' },
        { status: 400 }
      );
    }

    const res = await sendReturnRequestEmail({
      name,
      email,
      orderNumber,
      requestType,
      itemDetails,
      reason,
    });

    if (!res?.success) {
      return NextResponse.json(
        { error: 'Could not send your request right now. Please try again or email sales@swpamerch.uk directly.' },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      message:
        'Request sent! We have emailed you a confirmation and our UK support team will reply within 1–2 working days.',
    });
  } catch (err: any) {
    console.error('[Return Request API Error]', err);
    return NextResponse.json(
      { error: 'Could not send your request. Please try again or email sales@swpamerch.uk directly.' },
      { status: 500 }
    );
  }
}
