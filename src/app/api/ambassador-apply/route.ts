import { NextResponse } from 'next/server';
import { sendAmbassadorApplicationEmail } from '@/lib/email';
import { checkFormSpam } from '@/lib/antiSpam';

export const runtime = 'edge';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const name = String(body?.name || '').trim();
    const email = String(body?.email || '').trim();
    const handle = String(body?.handle || '').trim();
    const platform = String(body?.platform || '').trim();
    const audience = String(body?.audience || '').trim();
    const desiredCode = String(body?.desiredCode || '').trim().replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 24);
    const notes = String(body?.notes || '').trim();

    const spam = checkFormSpam(req, body || {}, `${name} ${notes}`);
    if (spam.blocked) {
      return NextResponse.json({
        success: true,
        message: 'Application received! Our team will review your submission.',
      });
    }

    if (!name || !email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !handle || !platform) {
      return NextResponse.json({ error: 'Please complete all required fields.' }, { status: 400 });
    }

    await sendAmbassadorApplicationEmail({
      name,
      email,
      handle,
      platform,
      audience: audience || 'Not specified',
      desiredCode,
      notes,
    });

    return NextResponse.json({
      success: true,
      message: 'Application received! If approved, we will email your personal SWPA Ambassador tracking link within 24–48 hours.',
    });
  } catch (err: any) {
    console.error('[Ambassador API Error]', err);
    return NextResponse.json({ error: 'Could not submit application. Please email sales@swpamerch.uk.' }, { status: 500 });
  }
}
