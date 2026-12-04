import { NextResponse } from 'next/server';

export const runtime = 'edge';

export async function POST(req: Request) {
  try {
    const body: any = await req.json();
    const name = String(body?.name || '').trim().slice(0, 80);
    const rating = Math.min(5, Math.max(1, Math.round(Number(body?.rating) || 5)));
    const comment = String(body?.comment || '').trim().slice(0, 1500);
    const productTitle = String(body?.productTitle || 'SWPA Merch').trim().slice(0, 140);
    const handle = String(body?.handle || '').trim().slice(0, 120);

    if (!name || comment.length < 4) {
      return NextResponse.json({ error: 'Please enter your name and a short review.' }, { status: 400 });
    }

    const apiKey = (process.env.RESEND_API_KEY || '').trim();
    if (apiKey && apiKey !== 're_test') {
      const stars = '★'.repeat(rating) + '☆'.repeat(5 - rating);
      const html = `
        <div style="font-family: sans-serif; background: #0b0c0e; color: #fff; padding: 24px; border-radius: 10px;">
          <h2 style="margin: 0 0 8px 0;">New Product Review Submitted (${stars})</h2>
          <p style="color: #9ca3af; margin: 0 0 16px 0;">Product: <strong style="color: #fff;">${productTitle}</strong> (${handle})</p>
          <p style="margin: 0 0 8px 0;"><strong>Reviewer:</strong> ${name}</p>
          <p style="margin: 0 0 16px 0;"><strong>Rating:</strong> ${rating}/5</p>
          <blockquote style="background: #14161a; border-left: 3px solid #10b981; padding: 12px 16px; margin: 0; color: #e5e7eb;">
            ${comment.replace(/</g, '&lt;')}
          </blockquote>
        </div>
      `;
      await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${apiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: 'SWPA Official Store <sales@swpamerch.uk>',
          to: ['sales@swpamerch.uk'],
          subject: `New ${rating}★ Product Review: ${productTitle} (from ${name})`,
          html,
        }),
      });
    }

    return NextResponse.json({ success: true });
  } catch (err: any) {
    return NextResponse.json({ error: err?.message || 'Could not submit review' }, { status: 500 });
  }
}
