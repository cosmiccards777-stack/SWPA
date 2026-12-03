import { NextResponse } from 'next/server';

export const runtime = 'edge';

async function sha1Hex(input: string): Promise<string> {
  const data = new TextEncoder().encode(input);
  const hashBuffer = await crypto.subtle.digest('SHA-1', data);
  return Array.from(new Uint8Array(hashBuffer))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

async function lookupOrderEmail(orderId: string): Promise<string | null> {
  const appId = (process.env.INKTHREADABLE_APP_ID || '').trim();
  const apiKey = (process.env.INKTHREADABLE_API_KEY || '').trim();
  if (!appId || !apiKey) return null;

  const queryStr = `AppId=${encodeURIComponent(appId)}&ids=${encodeURIComponent(orderId)}&format=json`;
  const signature = await sha1Hex(queryStr + apiKey);
  const url = `https://www.inkthreadable.co.uk/api/orders.php?${queryStr}&Signature=${signature}`;
  const res = await fetch(url, { headers: { Accept: 'application/json' } });
  if (!res.ok) return null;
  const data: any = await res.json();
  const raw = Array.isArray(data?.orders) ? data.orders[0] : data?.order;
  const order = raw?.order || raw;
  const addr = order?.shipping_address || order?.shippingAddress || {};
  return (addr?.email || order?.email || '').trim() || null;
}

export async function POST(req: Request) {
  const configuredPassword = (process.env.ADMIN_DASHBOARD_PASSWORD || '').trim();
  if (!configuredPassword) {
    return NextResponse.json({ error: 'ADMIN_DASHBOARD_PASSWORD not configured' }, { status: 503 });
  }

  const headerPw = (req.headers.get('x-admin-password') || '').trim();
  const urlPw = new URL(req.url).searchParams.get('p') || '';
  const provided = (headerPw || urlPw).trim();
  if (!provided || provided !== configuredPassword) {
    return NextResponse.json({ error: 'Invalid admin password' }, { status: 401 });
  }

  const apiKey = (process.env.RESEND_API_KEY || '').trim();
  if (!apiKey || apiKey === 're_test') {
    return NextResponse.json({ error: 'RESEND_API_KEY not configured' }, { status: 500 });
  }

  const body: any = await req.json();
  let toEmail = String(body?.to || '').trim();
  if (!toEmail && body?.orderId) {
    toEmail = (await lookupOrderEmail(String(body.orderId))) || '';
  }
  if (!toEmail) {
    return NextResponse.json({ error: 'Could not determine recipient email' }, { status: 400 });
  }

  const subject = String(body?.subject || '').trim();
  const html = String(body?.html || '').trim();
  if (!subject || !html) {
    return NextResponse.json({ error: 'subject and html are required' }, { status: 400 });
  }

  const bcc = Array.isArray(body?.bcc)
    ? body.bcc.map((e: any) => String(e).trim()).filter(Boolean)
    : body?.bcc
      ? [String(body.bcc).trim()]
      : undefined;

  const payload: Record<string, unknown> = {
    from: 'SWPA Official Store <sales@swpamerch.uk>',
    to: [toEmail],
    reply_to: 'sales@swpamerch.uk',
    subject,
    html,
  };
  if (bcc && bcc.length > 0) payload.bcc = bcc;

  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(payload),
  });

  const text = await res.text();
  if (!res.ok) {
    return NextResponse.json({ error: `Resend error (${res.status}): ${text}` }, { status: 502 });
  }

  let data: any;
  try {
    data = JSON.parse(text);
  } catch {
    data = { raw: text };
  }

  return NextResponse.json({ success: true, to: toEmail, bcc: bcc || [], resend: data });
}
