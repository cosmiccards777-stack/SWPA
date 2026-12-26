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
    const rawPhotoBase64 = typeof body?.photoBase64 === 'string' ? body.photoBase64.trim() : '';
    const photoFilename = String(body?.photoFilename || 'customer-review-photo.jpg')
      .replace(/[^a-zA-Z0-9._-]/g, '_')
      .slice(0, 80);

    if (!name || comment.length < 4) {
      return NextResponse.json({ error: 'Please enter your name and a short review.' }, { status: 400 });
    }

    // Cap base64 attachment size (~1.2MB base64 ≈ 900KB image)
    const hasValidPhoto =
      rawPhotoBase64.length > 0 &&
      rawPhotoBase64.length <= 1_400_000 &&
      /^[A-Za-z0-9+/=]+$/.test(rawPhotoBase64);

    const apiKey = (process.env.RESEND_API_KEY || '').trim();
    if (apiKey && apiKey !== 're_test') {
      const stars = '★'.repeat(rating) + '☆'.repeat(5 - rating);
      const html = `
        <div style="font-family: sans-serif; background: #0b0c0e; color: #fff; padding: 24px; border-radius: 10px;">
          <h2 style="margin: 0 0 8px 0;">New Product Review Submitted (${stars})</h2>
          <p style="color: #9ca3af; margin: 0 0 16px 0;">Product: <strong style="color: #fff;">${productTitle.replace(/</g, '&lt;')}</strong> (${handle.replace(/</g, '&lt;')})</p>
          <p style="margin: 0 0 8px 0;"><strong>Reviewer:</strong> ${name.replace(/</g, '&lt;')}</p>
          <p style="margin: 0 0 8px 0;"><strong>Rating:</strong> ${rating}/5</p>
          <p style="margin: 0 0 16px 0;"><strong>Photo Attached:</strong> ${hasValidPhoto ? 'Yes (see email attachment — save to public/images/reviews/ to display on site!)' : 'No'}</p>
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
          subject: `New ${rating}★ ${hasValidPhoto ? 'Photo ' : ''}Review: ${productTitle} (from ${name})`,
          html,
          ...(hasValidPhoto
            ? {
                attachments: [
                  {
                    filename: photoFilename,
                    content: rawPhotoBase64,
                  },
                ],
              }
            : {}),
        }),
      });
    }

    return NextResponse.json({ success: true });
  } catch (err: any) {
    return NextResponse.json({ error: err?.message || 'Could not submit review' }, { status: 500 });
  }
}
