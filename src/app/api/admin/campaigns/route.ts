import { NextResponse } from 'next/server';
import {
  CampaignAnalyticsRow,
  CampaignPayload,
  VipContact,
  buildCampaignEmailHtml,
  buildUnsubscribeUrl,
  deleteResendVipContact,
  getOrCreateVipAudienceId,
  upsertResendVipContact,
} from '@/lib/campaign-email';
import { stripeRequest, isStripeConfigured } from '@/lib/stripe';

export const runtime = 'edge';

const NO_CACHE_HEADERS = {
  'Cache-Control': 'no-store, private, max-age=0',
  Pragma: 'no-cache',
};

const EXCLUDED_EMAILS = new Set([
  'sales@swpamerch.uk',
  'swpamerch@gmail.com',
  'noreply@swpamerch.uk',
]);

function jsonPrivate(data: unknown, status = 200) {
  return NextResponse.json(data, { status, headers: NO_CACHE_HEADERS });
}

function checkAdminAuth(req: Request): NextResponse | null {
  const configuredPassword = (process.env.ADMIN_DASHBOARD_PASSWORD || '').trim();
  if (!configuredPassword) {
    return jsonPrivate(
      { error: 'ADMIN_DASHBOARD_PASSWORD is not configured in Cloudflare environment variables.' },
      503
    );
  }
  const headerPw = (req.headers.get('x-admin-password') || '').trim();
  if (!headerPw || headerPw !== configuredPassword) {
    return jsonPrivate({ error: 'Invalid admin password.' }, 401);
  }
  return null;
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function isTransactionalSubject(subject: string): boolean {
  const s = subject.toLowerCase();
  return (
    s.includes('order confirmed') ||
    s.includes('dispatched') ||
    s.includes('new order #') ||
    s.includes('new stripe order') ||
    s.includes('welcome10') ||
    s.includes('new vip signup') ||
    s.includes('return / refund request') ||
    s.startsWith('[test]')
  );
}

/**
 * Harvests and deduplicates all VIP emails + computes live open/click analytics from Resend.
 */
async function collectAudienceAndAnalytics(): Promise<{
  audienceId: string | null;
  contacts: VipContact[];
  analytics: CampaignAnalyticsRow[];
}> {
  const map = new Map<string, VipContact>();
  const analyticsMap = new Map<string, CampaignAnalyticsRow>();
  const apiKey = (process.env.RESEND_API_KEY || '').trim();
  const audienceId = await getOrCreateVipAudienceId();

  // 1. Resend Audience contacts (authoritative for unsubscribed status & explicit opt-ins)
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

  // 2. Resend sent emails history (recovers historical VIP signups, buyers & live campaign open/click stats)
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
          const subjectRaw = String(row?.subject || '').trim();
          const subject = subjectRaw.toLowerCase();
          const toList: string[] = Array.isArray(row?.to)
            ? row.to
            : typeof row?.to === 'string'
              ? [row.to]
              : [];

          // A) Track campaign analytics (delivered / opened / clicked / bounced / complained)
          if (subjectRaw && !isTransactionalSubject(subjectRaw)) {
            const event = String(row?.last_event || '').toLowerCase();
            let stat = analyticsMap.get(subjectRaw);
            if (!stat) {
              stat = {
                subject: subjectRaw,
                lastSentAt: String(row?.created_at || ''),
                sent: 0,
                delivered: 0,
                opened: 0,
                clicked: 0,
                bounced: 0,
                complained: 0,
                openRatePct: 0,
                clickRatePct: 0,
              };
              analyticsMap.set(subjectRaw, stat);
            }
            stat.sent += 1;
            if (row?.created_at && String(row.created_at) > stat.lastSentAt) {
              stat.lastSentAt = String(row.created_at);
            }
            if (event === 'clicked') {
              stat.clicked += 1;
              stat.opened += 1;
              stat.delivered += 1;
            } else if (event === 'opened') {
              stat.opened += 1;
              stat.delivered += 1;
            } else if (event === 'delivered') {
              stat.delivered += 1;
            } else if (event === 'bounced' || event === 'delivery_delayed') {
              stat.bounced += 1;
            } else if (event === 'complained') {
              stat.complained += 1;
            }
          }

          // B) Recover historical VIP signups & buyers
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

  // 3. Stripe paid Checkout Sessions (UK PECR Soft Opt-In buyers)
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

  const analytics = Array.from(analyticsMap.values())
    .map((a) => {
      const denom = a.delivered > 0 ? a.delivered : a.sent;
      return {
        ...a,
        openRatePct: denom > 0 ? Math.round((a.opened / denom) * 1000) / 10 : 0,
        clickRatePct: denom > 0 ? Math.round((a.clicked / denom) * 1000) / 10 : 0,
      };
    })
    .sort((a, b) => b.lastSentAt.localeCompare(a.lastSentAt));

  return { audienceId, contacts, analytics };
}

/**
 * GET /api/admin/campaigns
 * Returns authenticated-only VIP contacts + live campaign open/click analytics (no-store, private).
 */
export async function GET(req: Request) {
  const authError = checkAdminAuth(req);
  if (authError) return authError;

  const { audienceId, contacts, analytics } = await collectAudienceAndAnalytics();
  const active = contacts.filter((c) => !c.unsubscribed);
  const vipOnlyActive = active.filter(
    (c) => c.source === 'resend_audience' || c.source === 'vip_signup' || c.source === 'manual'
  );
  const unsubscribed = contacts.filter((c) => c.unsubscribed);

  return jsonPrivate({
    ok: true,
    audienceId,
    totalActive: active.length,
    totalVipOptInOnly: vipOnlyActive.length,
    totalUnsubscribed: unsubscribed.length,
    contacts,
    analytics,
  });
}

/**
 * POST /api/admin/campaigns
 * Actions: preview | add_contact | forget_contact | test | send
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
    return jsonPrivate({ ok: true, added, failed });
  }

  // GDPR Article 17: Right to Erasure (marks unsubscribed + deletes from Resend Audience)
  if (action === 'forget_contact') {
    const email = String(body?.email || '').trim().toLowerCase();
    if (!isValidEmail(email)) {
      return jsonPrivate({ error: 'Valid email is required.' }, 400);
    }
    await upsertResendVipContact(email, { unsubscribed: true });
    await deleteResendVipContact(email);
    return jsonPrivate({ ok: true, erased: email });
  }

  const payload: CampaignPayload = body?.campaign;
  if (!payload || !payload.subject || !payload.headline) {
    return jsonPrivate({ error: 'Campaign subject and headline are required.' }, 400);
  }

  if (action === 'preview') {
    const unsub = await buildUnsubscribeUrl('preview@swpamerch.uk');
    const html = buildCampaignEmailHtml(payload, unsub, 'Jack');
    return jsonPrivate({ ok: true, html });
  }

  if (!apiKey || apiKey === 're_test') {
    return jsonPrivate(
      { error: 'RESEND_API_KEY is not configured in Cloudflare environment variables.' },
      503
    );
  }

  if (action === 'test') {
    const testEmail = String(body?.testEmail || '').trim().toLowerCase();
    if (!isValidEmail(testEmail)) {
      return jsonPrivate({ error: 'Please enter a valid test email address.' }, 400);
    }
    const unsub = await buildUnsubscribeUrl(testEmail);
    const html = buildCampaignEmailHtml(payload, unsub, 'Jack');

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
          'List-Unsubscribe-Post': 'List-Unsubscribe=One-Click',
        },
      }),
    });

    if (!res.ok) {
      const errText = await res.text();
      return jsonPrivate({ ok: false, error: `Resend error: ${errText}` }, 502);
    }
    const data = await res.json();
    return jsonPrivate({ ok: true, testEmail, data });
  }

  if (action === 'send') {
    const audienceMode: 'vip_only' | 'all_pecr' =
      body?.audienceMode === 'vip_only' ? 'vip_only' : 'all_pecr';
    const rawSchedule = typeof body?.scheduledAt === 'string' ? body.scheduledAt.trim() : '';
    const scheduledAtIso =
      rawSchedule && !Number.isNaN(Date.parse(rawSchedule)) && Date.parse(rawSchedule) > Date.now() + 60_000
        ? new Date(rawSchedule).toISOString()
        : undefined;

    const { contacts } = await collectAudienceAndAnalytics();
    const unsubscribedSet = new Set(
      contacts.filter((c) => c.unsubscribed).map((c) => c.email.toLowerCase())
    );
    const firstNameByEmail = new Map<string, string>();
    for (const c of contacts) {
      if (c.name) {
        const first = c.name.trim().split(/\s+/)[0];
        if (first) firstNameByEmail.set(c.email.toLowerCase(), first);
      }
    }

    const eligible = contacts.filter((c) => {
      if (c.unsubscribed) return false;
      if (audienceMode === 'vip_only') {
        return c.source === 'resend_audience' || c.source === 'vip_signup' || c.source === 'manual';
      }
      return true;
    });

    const recipientSet = new Set<string>(eligible.map((c) => c.email.toLowerCase()));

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
      return jsonPrivate(
        { error: 'No eligible active recipients found for the selected GDPR audience mode.' },
        400
      );
    }

    let sentCount = 0;
    let failedCount = 0;
    const errors: string[] = [];

    for (let i = 0; i < recipients.length; i += 100) {
      const chunk = recipients.slice(i, i + 100);
      const batchPayload = await Promise.all(
        chunk.map(async (email) => {
          const unsub = await buildUnsubscribeUrl(email);
          const firstName = firstNameByEmail.get(email);
          return {
            from: 'SWPA Official Store <sales@swpamerch.uk>',
            to: [email],
            reply_to: 'sales@swpamerch.uk',
            subject: payload.subject,
            html: buildCampaignEmailHtml(payload, unsub, firstName),
            ...(scheduledAtIso ? { scheduled_at: scheduledAtIso } : {}),
            headers: {
              'List-Unsubscribe': `<${unsub}>`,
              'List-Unsubscribe-Post': 'List-Unsubscribe=One-Click',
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

    return jsonPrivate({
      ok: failedCount === 0,
      audienceMode,
      scheduledAt: scheduledAtIso || null,
      totalRecipients: recipients.length,
      sentCount,
      failedCount,
      ...(errors.length > 0 ? { errors } : {}),
    });
  }

  return jsonPrivate({ error: 'Unknown campaign action.' }, 400);
}
