import { NextResponse } from 'next/server';
import { sendBulkOrderInquiryEmail } from '@/lib/email';
import { checkFormSpam } from '@/lib/antiSpam';

export const runtime = 'edge';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const name = String(body?.name || '').trim();
    const email = String(body?.email || '').trim();
    const phone = String(body?.phone || '').trim();
    const quantity = String(body?.quantity || '').trim();
    const items = String(body?.items || '').trim();
    const notes = String(body?.notes || '').trim();

    const spam = checkFormSpam(req, body || {}, `${name} ${items} ${notes}`);
    if (spam.blocked) {
      return NextResponse.json({
        success: true,
        message: 'Quote request sent! Our team will reply to your email within 24 hours.',
      });
    }

    if (!name || !email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !quantity || !items) {
      return NextResponse.json({ error: 'Please complete all required fields.' }, { status: 400 });
    }

    await sendBulkOrderInquiryEmail({ name, email, phone, quantity, items, notes });

    return NextResponse.json({
      success: true,
      message: 'Quote request sent! Our team will reply to your email within 24 hours.',
    });
  } catch (err: any) {
    console.error('[Bulk Inquiry API Error]', err);
    return NextResponse.json({ error: 'Could not send enquiry. Please email sales@swpamerch.uk directly.' }, { status: 500 });
  }
}
