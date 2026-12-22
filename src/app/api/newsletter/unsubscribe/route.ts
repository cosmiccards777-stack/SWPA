import { NextResponse } from 'next/server';
import { verifyUnsubscribeToken, upsertResendVipContact } from '@/lib/campaign-email';

export const runtime = 'edge';

function htmlPage(title: string, heading: string, body: string) {
  return new NextResponse(
    `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>${title} | SWPA Merch</title>
</head>
<body style="margin:0;background:#060709;color:#fff;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;display:flex;align-items:center;justify-content:center;min-height:100vh;padding:24px;">
  <div style="max-width:440px;width:100%;background:#0e1014;border:1px solid #262b33;border-radius:12px;padding:32px;text-align:center;">
    <div style="height:4px;background:linear-gradient(90deg,#c8102e,#fff,#113f88);margin:-32px -32px 24px -32px;border-radius:12px 12px 0 0;"></div>
    <h1 style="margin:0 0 12px 0;font-size:22px;font-weight:800;letter-spacing:0.04em;text-transform:uppercase;">${heading}</h1>
    <p style="margin:0 0 24px 0;font-size:14px;line-height:1.6;color:#d1d5db;">${body}</p>
    <a href="https://swpamerch.uk" style="display:inline-block;background:#fff;color:#090a0c;text-decoration:none;font-weight:800;font-size:12px;letter-spacing:0.08em;text-transform:uppercase;padding:12px 24px;border-radius:6px;">Back to Store</a>
  </div>
</body>
</html>`,
    {
      status: 200,
      headers: { 'Content-Type': 'text/html; charset=utf-8' },
    }
  );
}

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const email = (searchParams.get('email') || '').trim().toLowerCase();
  const token = (searchParams.get('token') || '').trim();

  if (!email || !(await verifyUnsubscribeToken(email, token))) {
    return htmlPage(
      'Invalid Link',
      'Invalid Unsubscribe Link',
      'This unsubscribe link is invalid or expired. Please reply to sales@swpamerch.uk and we will remove your address immediately.'
    );
  }

  await upsertResendVipContact(email, { unsubscribed: true });

  return htmlPage(
    'Unsubscribed',
    'You Have Been Unsubscribed',
    `<strong>${email.replace(/</g, '&lt;')}</strong> has been removed from our VIP marketing list. You will still receive transactional order and tracking emails if you place an order.`
  );
}
