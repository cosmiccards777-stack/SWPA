import { NextResponse } from 'next/server';
import { sendVipSignupEmails } from '@/lib/email';
import { upsertResendVipContact } from '@/lib/campaign-email';

export const runtime = 'edge';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const email = String(body?.email || '').trim().toLowerCase();

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ error: 'Please enter a valid email address.' }, { status: 400 });
    }

    await Promise.allSettled([
      sendVipSignupEmails(email),
      upsertResendVipContact(email, { unsubscribed: false }),
    ]);

    return NextResponse.json({
      success: true,
      code: 'WELCOME10',
      message: 'Welcome! Check your inbox for your 10% off code: WELCOME10',
    });
  } catch (err: any) {
    console.error('[Newsletter API Error]', err);
    return NextResponse.json({ error: 'Could not subscribe right now. Please try again.' }, { status: 500 });
  }
}
