import { NextResponse } from 'next/server';
import {
  CampaignPayload,
  VipContact,
  buildCampaignEmailHtml,
  buildUnsubscribeUrl,
  getOrCreateVipAudienceId,
  upsertResendVipContact,
} from '@/lib/campaign-email';
import { stripeRequest, isStripeConfigured } from '@/lib/stripe';

export const runtime = 'edge';

const EXCLUDED_EMAILS = new Set([
  'sales@swpamerch.uk',
  'swpamerch@gmail.com',
  'noreply@swpamerch.uk',
]);

function checkAdminAuth(req: Request): NextResponse | null {
  const configuredPassword = (process.env.ADMIN_DASHBOARD_PASSWORD || '').trim();
  if (!configuredPassword) {
    return NextResponse.json(
      { error: 'ADMIN_DASHBOARD_PASSWORD is not configured in Cloudflare environment variables.' },
      { status: 503 }
    );
  }
  const headerPw = (req.headers.get('x-admin-password') || '').trim();
  if (!headerPw || headerPw !== configuredPassword) {
    return NextResponse.json({ error: 'Invalid admin password.' }, { status: 401 });
  }
  return null;
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

/**
 * Harvests and deduplicates all VIP emails from:
 *  1. Resend Audience ("SWPA VIPs") — authoritative for unsubscribed status & manual additions
 *  2. Resend recent sent emails (/emails) — recovers every past VIP signup + order confirmation email
 *  3. Stripe Checkout Sessions — recovers every past Stripe buyer email + name
 */
async function collectAllVipContacts(): Promise<{
  audienceId: string | null;
  contacts: VipContact[];
}> {
  const map = new Map<string, VipContact>();
  const apiKey = (process.env.RESEND_API_KEY || '').trim();
  const audienceId = await getOrCreateVipAudienceId();

  // 1. Resend Audience contacts (highest priority — carries unsubscribed flag)
  if (apiKey && audienceId) {
    try {
      const res = await fetch(`https://api.resend.com/audiences/${audienceId}/contacts`, {
        headers: { Authorization: `Bearer ${apiKey}` },
        cache: 'no-store',
      });
      if (res.ok) {
        const data: any = await res.json();
        const rows: any[] = Array.isArray(data?.data) ? data.data : [];
        for (const c of rows) {
          const email = String(c?.email || '').trim().toLowerCase();
          if (!email || !isValidEmail(email) || EXCLUDED_EMAILS.has(email)) continue;
          const name = [c?.first_name, c?.last_name].filter(Boolean).join(' ').trim() || undefined;
          map.set(email, {
            email,
            name,
            source: 'resend_audience',
            unsubscribed: Boolean(c?.unsubscribed),
            addedAt: c?.created_at || undefined,
          });
        }
      }
    } catch (err) {
      console.warn('[Campaigns] Resend audience read failed:', err);
    }
  }

  // 2. Resend sent emails history (recovers historical VIP signups & order buyers)
  if (apiKey) {
    try {
      const res = await fetch('https://api.resend.com/emails?limit=100', {
        headers: { Authorization: `Bearer ${apiKey}` },
        cache: 'no-store',
      });
      if (res.ok) {
        const data: any = await res.json();
        const rows: any[] = Array.isArray(data?.data) ? data.data : [];
        for (const row of rows) {
          const subject = String(row?.subject || '').toLowerCase();
          const toList: string[] = Array.isArray(row?.to)
            ? row.to
            : typeof row?.to === 'string'
              ? [row.to]
              : [];
          const isVipWelcome = subject.includes('welcome10') || subject.includes('vip');
          const isOrderEmail = subject.includes('order confirmed') || subject.includes('dispatched');
          if (!isVipWelcome && !isOrderEmail) continue;

          for (const raw of toList) {
            const email = String(raw || '').trim().toLowerCase();
            if (!email || !isValidEmail(email) || EXCLUDED_EMAILS.has(email)) continue;
            if (!map.has(email)) {
              map.set(email, {
                email,
                source: isVipWelcome ? 'vip_signup' : 'order_email',
                unsubscribed: false,
                addedAt: row?.created_at || undefined,
              });
            }
          }
        }
      }
    } catch (err) {
      console.warn('[Campaigns] Resend sent-emails scan failed:', err);
    }
  }

  // 3. Stripe paid Checkout Sessions (recovers buyers + customer names)
  if (isStripeConfigured()) {
    try {
      const sessions = await stripeRequest<{ data?: any[] }>(
        'GET',
        '/checkout/sessions?limit=100'
      );
      for (const s of sessions?.data || []) {
        if (s?.payment_status !== 'paid') continue;
        const email = String(s?.customer_details?.email || s?.customer_email || '')
          .trim()
          .toLowerCase();
        if (!email || !isValidEmail(email) || EXCLUDED_EMAILS.has(email)) continue;
        const name = String(s?.customer_details?.name || '').trim() || undefined;
        const existing = map.get(email);
        if (!existing) {
          map.set(email, {
            email,
            name,
            source: 'stripe_buyer',
            unsubscribed: false,
            addedAt: s?.created ? new Date(s.created * 1000).toISOString() : undefined,
          });
        } else if (!existing.name && name) {
          existing.name = name;
        }
      }
    } catch (err) {
      console.warn('[Campaigns] Stripe sessions scan failed:', err);
    }
  }

  const contacts = Array.from(map.values()).sort((a, b) =>
    (b.addedAt || '').localeCompare(a.addedAt || '')
  );

  return { audienceId, contacts };
}

/**
 * GET /api/admin/campaigns
 * Returns all deduplicated VIP contacts (active + unsubscribed) from Resend & Stripe.
 */
export async function GET(req: Request) {
  const authError = checkAdminAuth(req);
  if (authError) return authError;

  const { audienceId, contacts } = await collectAllVipContacts();
  const active = contacts.filter((c) => !c.unsubscribed);
  const unsubscribed = contacts.filter((c) => c.unsubscribed);

  return NextResponse.json({
    ok: true,
    audienceId,
    totalActive: active.length,
    totalUnsubscribed: unsubscribed.length,
    contacts,
  });
}

/**
 * POST /api/admin/campaigns
 * Actions:
 *  - preview: returns exact HTML for live preview
 *  - add_contact: adds 1+ manual emails into the Resend VIP Audience
 *  - test: sends a single [TEST] campaign email to testEmail
 *  - send: sends campaign to all active VIPs (+ optional extraEmails) via Resend Batch API
 */
export async function POST(req: Request) {
  const authError = checkAdminAuth(req);
  if (authError) return authError;

  const apiKey = (process.env.RESEND_API_KEY || '').trim();
  const body: any = await req.json();
  const action = String(body?.action || '').trim();

  if (action === 'add_contact') {
    const rawList: string[] = Array.isArray(body?.emails)
      ? body.emails
      : String(body?.emails || '')
          .split(/[\s,;]+/)
          .filter(Boolean);

    const added: string[] = [];
    const failed: string[] = [];
    for (const raw of rawList) {
      const email = String(raw || '').trim().toLowerCase();
      if (!isValidEmail(email) || EXCLUDED_EMAILS.has(email)) {
        if (email) failed.push(email);
        continue;
      }
      const ok = await upsertResendVipContact(email, { unsubscribed: false });
      if (ok) added.push(email);
      else failed.push(email);
    }
    return NextResponse.json({ ok: true, added, failed });
  }

  const payload: CampaignPayload = body?.campaign;
  if (!payload || !payload.subject || !payload.headline) {
    return NextResponse.json(
      { error: 'Campaign subject and headline are required.' },
      { status: 400 }
    );
  }

  if (action === 'preview') {
    const unsub = await buildUnsubscribeUrl('preview@swpamerch.uk');
    const html = buildCampaignEmailHtml(payload, unsub);
    return NextResponse.json({ ok: true, html });
  }

  if (!apiKey || apiKey === 're_test') {
    return NextResponse.json(
      { error: 'RESEND_API_KEY is not configured in Cloudflare environment variables.' },
      { status: 503 }
    );
  }

  if (action === 'test') {
    const testEmail = String(body?.testEmail || '').trim().toLowerCase();
    if (!isValidEmail(testEmail)) {
      return NextResponse.json({ error: 'Please enter a valid test email address.' }, { status: 400 });
    }
    const unsub = await buildUnsubscribeUrl(testEmail);
    const html = buildCampaignEmailHtml(payload, unsub);

    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: 'SWPA Official Store <sales@swpamerch.uk>',
        to: [testEmail],
        reply_to: 'sales@swpamerch.uk',
        subject: `[TEST] ${payload.subject}`,
        html,
        headers: {
          'List-Unsubscribe': `<${unsub}>`,
        },
      }),
    });

    if (!res.ok) {
      const errText = await res.text();
      return NextResponse.json({ ok: false, error: `Resend error: ${errText}` }, { status: 502 });
    }
    const data = await res.json();
    return NextResponse.json({ ok: true, testEmail, data });
  }

  if (action === 'send') {
    const { contacts } = await collectAllVipContacts();
    const unsubscribedSet = new Set(
      contacts.filter((c) => c.unsubscribed).map((c) => c.email.toLowerCase())
    );

    const recipientSet = new Set<string>(
      contacts.filter((c) => !c.unsubscribed).map((c) => c.email.toLowerCase())
    );

    // Also include any extra manually pasted emails (unless unsubscribed)
    const extraRaw: string[] = Array.isArray(body?.extraEmails)
      ? body.extraEmails
      : String(body?.extraEmails || '')
          .split(/[\s,;]+/)
          .filter(Boolean);
    for (const raw of extraRaw) {
      const email = String(raw || '').trim().toLowerCase();
      if (isValidEmail(email) && !EXCLUDED_EMAILS.has(email) && !unsubscribedSet.has(email)) {
        recipientSet.add(email);
      }
    }

    const recipients = Array.from(recipientSet);
    if (recipients.length === 0) {
      return NextResponse.json(
        { error: 'No active VIP recipients found. Add at least one email first.' },
        { status: 400 }
      );
    }

    // Send via Resend Batch API in chunks of 100 (each email gets its own signed 1-click unsubscribe link)
    let sentCount = 0;
    let failedCount = 0;
    const errors: string[] = [];

    for (let i = 0; i < recipients.length; i += 100) {
      const chunk = recipients.slice(i, i + 100);
      const batchPayload = await Promise.all(
        chunk.map(async (email) => {
          const unsub = await buildUnsubscribeUrl(email);
          return {
            from: 'SWPA Official Store <sales@swpamerch.uk>',
            to: [email],
            reply_to: 'sales@swpamerch.uk',
            subject: payload.subject,
            html: buildCampaignEmailHtml(payload, unsub),
            headers: {
              'List-Unsubscribe': `<${unsub}>`,
            },
          };
        })
      );

      const res = await fetch('https://api.resend.com/emails/batch', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${apiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(batchPayload),
      });

      if (res.ok) {
        sentCount += chunk.length;
      } else {
        failedCount += chunk.length;
        errors.push(await res.text());
      }
    }

    return NextResponse.json({
      ok: failedCount === 0,
      totalRecipients: recipients.length,
      sentCount,
      failedCount,
      ...(errors.length > 0 ? { errors } : {}),
    });
  }

  return NextResponse.json({ error: 'Unknown campaign action.' }, { status: 400 });
}
