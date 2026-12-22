import { PRODUCTS, Product } from '@/data/products';

export interface CampaignPayload {
  subject: string;
  preheader: string;
  badgeText: string;
  headline: string;
  introCopy: string;
  productHandles: string[];
  promoCode?: string;
  promoLabel?: string;
  ctaLabel: string;
  ctaUrl: string;
  urgencyNote?: string;
}

export interface CampaignPreset {
  id: string;
  name: string;
  description: string;
  payload: CampaignPayload;
}

export interface VipContact {
  email: string;
  name?: string;
  source: 'resend_audience' | 'vip_signup' | 'stripe_buyer' | 'order_email' | 'manual';
  unsubscribed: boolean;
  addedAt?: string;
}

export interface CampaignAnalyticsRow {
  subject: string;
  lastSentAt: string;
  sent: number;
  delivered: number;
  opened: number;
  clicked: number;
  bounced: number;
  complained: number;
  openRatePct: number;
  clickRatePct: number;
}

export const CAMPAIGN_PRESETS: CampaignPreset[] = [
  {
    id: 'farmers-and-free-speech-drop',
    name: 'NEW DROP: Back English Farmers + Free Speech',
    description: 'High-converting launch email showcasing both new St George’s red & white collections.',
    payload: {
      subject: 'JUST DROPPED: Back English Farmers & Free Speech Collections',
      preheader: 'Bold English flag red & white heavyweight hoodies, tees, DTF caps, joggers & mugs — UK printed & tracked.',
      badgeText: 'VIP EARLY ACCESS • 2 NEW DROPS LIVE',
      headline: 'BACK ENGLISH FARMERS & FREE SPEECH',
      introCopy:
        'Two brand-new independent collections just landed — featuring bold St George’s red & white heritage artwork on heavyweight 280gsm hoodies, 180gsm ringspun tees, DTF surf caps, unisex joggers, and pitch-black ceramic mugs. Printed right here in the UK and dispatched tracked.',
      productHandles: [
        'back-english-farmers-hoodie',
        'free-speech-hoodie',
        'back-english-farmers-t-shirt',
        'free-speech-t-shirt',
        'back-english-farmers-cap',
        'free-speech-cap',
      ],
      promoCode: 'WELCOME10',
      promoLabel: 'VIP 10% OFF YOUR ORDER — PLUS FREE UK DELIVERY OVER £60',
      ctaLabel: 'SHOP THE NEW DROPS →',
      ctaUrl: 'https://swpamerch.uk/collections/all',
      urgencyNote: 'Orders over £60 automatically unlock FREE Royal Mail 24 Tracked UK delivery.',
    },
  },
  {
    id: 'defund-bbc-drop',
    name: 'NEW DROP: Defund The BBC (6 Pieces)',
    description: 'High-converting launch email showcasing the full 6-piece Defund The BBC collection.',
    payload: {
      subject: 'JUST DROPPED: The Defund The BBC Collection (Limited First Run)',
      preheader: 'Heavyweight 2-sided hoodies, tees, DTF surf caps, joggers & ceramic mugs — UK printed & tracked.',
      badgeText: 'VIP EARLY ACCESS • NEW DROP LIVE',
      headline: 'THE DEFUND THE BBC DROP IS HERE',
      introCopy:
        'You asked for it — we built the full 6-piece collection. Heavyweight 280gsm fleece hoodies, 180gsm combed cotton tees, crisp DTF surf caps (no embroidery delays), unisex heavyweight & cuffed joggers, and pitch-black ceramic mugs. Printed right here in the UK and dispatched tracked.',
      productHandles: [
        'defund-bbc-hoodie',
        'defund-bbc-t-shirt',
        'defund-bbc-cap',
        'defund-bbc-mug',
        'defund-bbc-leg-joggers',
        'defund-bbc-cuffed-joggers',
      ],
      promoCode: 'WELCOME10',
      promoLabel: 'VIP 10% OFF YOUR ORDER — PLUS FREE UK DELIVERY OVER £60',
      ctaLabel: 'SHOP THE FULL COLLECTION →',
      ctaUrl: 'https://swpamerch.uk/collections/all',
      urgencyNote: 'Orders over £60 automatically unlock FREE Royal Mail 24 Tracked UK delivery.',
    },
  },
  {
    id: 'vip-bestsellers',
    name: 'VIP Bestsellers & Restock Spotlight',
    description: 'Proven social-proof email highlighting our #1 Night Patrol hoodies, tees, and snood.',
    payload: {
      subject: 'Our Most Wanted Gear (Back & Ready for UK Dispatch)',
      preheader: 'Heavyweight Night Patrol hoodies, classic crest tees & pitch-black snoods — free UK delivery over £60.',
      badgeText: 'VIP EXCLUSIVE • BESTSELLERS',
      headline: 'BUILT HEAVY. PRINTED IN THE UK.',
      introCopy:
        'No thin blanks, no cheap peeling vinyl. Every SWPA hoodie and tee is printed to order on heavyweight cotton-rich garments with crisp front-and-back artwork and tracked Royal Mail delivery straight to your door.',
      productHandles: [
        'original-swpa-night-patrol-hoodie',
        'awdis-college-hoodie-swpa-womens-night-patrol-hoodie',
        'swpa-classic-t-shirt',
        'swpa-snood',
      ],
      promoCode: 'WELCOME10',
      promoLabel: 'USE CODE WELCOME10 AT CHECKOUT FOR 10% OFF',
      ctaLabel: 'SHOP ALL BESTSELLERS →',
      ctaUrl: 'https://swpamerch.uk/collections/all',
      urgencyNote: 'Spend £60+ for FREE UK Tracked Delivery • Apple Pay, Google Pay & Card accepted.',
    },
  },
  {
    id: 'google-review-request',
    name: 'Google Review + 10% Off Thank You',
    description: 'Ask past buyers & VIPs for a 30-second Google review (boosts SEO & trust) with a 10% thank-you code.',
    payload: {
      subject: 'Quick favour? Leave us a 30-second Google review (+ 10% off next order)',
      preheader: 'Your review helps a small UK brand grow — grab 10% off your next order as a thank you.',
      badgeText: 'THANK YOU FOR SUPPORTING US',
      headline: 'HOW WAS YOUR GEAR?',
      introCopy:
        'As an independent UK brand, every single Google review makes a massive difference and helps other supporters shop with confidence. If you loved your order, tap below to leave a quick 30-second review — and use code WELCOME10 for 10% off your next drop!',
      productHandles: [],
      promoCode: 'WELCOME10',
      promoLabel: 'THANK YOU — 10% OFF YOUR NEXT ORDER',
      ctaLabel: 'LEAVE A 5-STAR GOOGLE REVIEW →',
      ctaUrl: 'https://g.page/r/CYj49VVbXsrMEBM/review',
      urgencyNote: 'Got feedback or need help with an order? Just hit Reply to this email and we will sort it personally.',
    },
  },
  {
    id: 'custom-drop',
    name: 'Custom VIP Campaign',
    description: 'Start from a clean conversion template and pick any products from your catalog.',
    payload: {
      subject: 'VIP Update from SWPA Merch — New Gear Just Landed',
      preheader: 'First look for our VIP list — heavyweight UK-printed apparel & accessories.',
      badgeText: 'VIP LIST EXCLUSIVE',
      headline: 'FRESH GEAR JUST LANDED',
      introCopy:
        'As a member of our VIP Dispatch List, you get first access before anyone else. Check out our latest picks below and grab free UK tracked delivery on orders over £60.',
      productHandles: ['defund-bbc-hoodie', 'defund-bbc-t-shirt'],
      promoCode: '',
      promoLabel: '',
      ctaLabel: 'VISIT THE STORE →',
      ctaUrl: 'https://swpamerch.uk/',
      urgencyNote: 'Free UK Tracked Delivery on all orders over £60.',
    },
  },
];

function escapeHtml(str: string): string {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/** Email clients (Outlook/Apple Mail) prefer PNG/JPG over WebP; convert local .webp paths to .png */
function emailSafeImageUrl(src: string | undefined): string {
  if (!src) return 'https://swpamerch.uk/icon.jpg';
  const cleaned = src.replace(/\.webp(\?.*)?$/i, '.png');
  if (cleaned.startsWith('http://') || cleaned.startsWith('https://')) return cleaned;
  return `https://swpamerch.uk${cleaned.startsWith('/') ? '' : '/'}${cleaned}`;
}

function getProductTagline(p: Product): string {
  const type = p.product_type.toLowerCase();
  if (type.includes('hoodie')) return '280gsm Heavyweight • Front & Back Print';
  if (type.includes('t-shirt')) return '100% Ringspun Cotton • Front & Back Print';
  if (type.includes('jogger')) return 'Unisex M/W • Crisp Front Leg Print';
  if (p.handle.includes('cap')) return 'Structured 5-Panel • Crisp DTF Print';
  if (p.handle.includes('mug')) return '11oz Gloss Ceramic • Double-Sided Wrap';
  if (p.handle.includes('snood')) return 'Full-Bleed Dye Sublimation • Pitch Black';
  return 'Premium UK Printed • Tracked Delivery';
}

export async function signUnsubscribeToken(email: string): Promise<string> {
  const secret = (
    process.env.ADMIN_DASHBOARD_PASSWORD ||
    process.env.RESEND_API_KEY ||
    'swpa-unsub-fallback'
  ).trim();
  const data = new TextEncoder().encode(`${email.trim().toLowerCase()}|${secret}`);
  const hashBuffer = await crypto.subtle.digest('SHA-256', data);
  return Array.from(new Uint8Array(hashBuffer))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('')
    .slice(0, 32);
}

export async function verifyUnsubscribeToken(email: string, token: string): Promise<boolean> {
  if (!email || !token) return false;
  const expected = await signUnsubscribeToken(email);
  return expected === token.trim().toLowerCase();
}

export async function buildUnsubscribeUrl(email: string): Promise<string> {
  const clean = email.trim().toLowerCase();
  const token = await signUnsubscribeToken(clean);
  return `https://swpamerch.uk/api/newsletter/unsubscribe?email=${encodeURIComponent(clean)}&token=${token}`;
}

/**
 * Builds a high-converting, dark-luxury, mobile-friendly HTML email featuring selected products.
 */
export function buildCampaignEmailHtml(
  payload: CampaignPayload,
  unsubscribeUrl: string
): string {
  const selectedProducts: Product[] = (payload.productHandles || [])
    .map((h) => PRODUCTS.find((p) => p.handle === h))
    .filter((p): p is Product => Boolean(p));

  // Build 2-column table rows for products (stacks gracefully on mobile via max-width)
  const productRows: string[] = [];
  for (let i = 0; i < selectedProducts.length; i += 2) {
    const left = selectedProducts[i];
    const right = selectedProducts[i + 1];

    const renderCard = (p: Product) => {
      const imgUrl = emailSafeImageUrl(p.featuredImage || p.images?.[0]?.src);
      const productUrl = `https://swpamerch.uk/products/${p.handle}?utm_source=vip_email&utm_medium=email&utm_campaign=drop`;
      const price = Number(p.startingPrice || p.variants?.[0]?.price || 0).toFixed(2);
      const tagline = getProductTagline(p);

      return `
        <td width="50%" valign="top" style="padding: 8px;">
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color: #14171c; border: 1px solid #2b3038; border-radius: 10px; overflow: hidden;">
            <tr>
              <td align="center" style="background-color: #0b0d10; padding: 12px;">
                <a href="${productUrl}" style="text-decoration: none; display: block;">
                  <img src="${imgUrl}" alt="${escapeHtml(p.title)}" width="240" style="width: 100%; max-width: 240px; height: auto; display: block; border-radius: 6px; border: 0;" />
                </a>
              </td>
            </tr>
            <tr>
              <td style="padding: 14px 14px 16px 14px;">
                <div style="font-size: 10px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.08em; color: #f59e0b; margin-bottom: 5px;">
                  ${escapeHtml(tagline)}
                </div>
                <a href="${productUrl}" style="font-size: 15px; font-weight: 800; color: #ffffff; text-decoration: none; line-height: 1.3; display: block; margin-bottom: 8px;">
                  ${escapeHtml(p.title)}
                </a>
                <div style="font-size: 20px; font-weight: 900; color: #ffffff; margin-bottom: 12px;">
                  &pound;${price}
                </div>
                <a href="${productUrl}" style="display: block; text-align: center; background-color: #ffffff; color: #090a0c; font-size: 12px; font-weight: 900; text-transform: uppercase; letter-spacing: 0.08em; text-decoration: none; padding: 11px 12px; border-radius: 6px;">
                  SHOP NOW &rarr;
                </a>
              </td>
            </tr>
          </table>
        </td>
      `;
    };

    productRows.push(`
      <tr>
        ${renderCard(left)}
        ${right ? renderCard(right) : '<td width="50%" style="padding: 8px;">&nbsp;</td>'}
      </tr>
    `);
  }

  const promoBlock =
    payload.promoCode && payload.promoCode.trim().length > 0
      ? `
        <tr>
          <td style="padding: 0 24px 24px 24px;">
            <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color: #1a0d10; border: 2px dashed #dc2626; border-radius: 10px;">
              <tr>
                <td align="center" style="padding: 18px 16px;">
                  <div style="font-size: 11px; font-weight: 800; text-transform: uppercase; letter-spacing: 0.14em; color: #fca5a5; margin-bottom: 6px;">
                    ${escapeHtml(payload.promoLabel || 'VIP EXCLUSIVE DISCOUNT CODE')}
                  </div>
                  <div style="display: inline-block; background-color: #090a0c; border: 1px solid #3f3f46; border-radius: 6px; padding: 8px 22px; font-size: 22px; font-weight: 900; letter-spacing: 0.18em; color: #ffffff; font-family: monospace;">
                    ${escapeHtml(payload.promoCode.trim().toUpperCase())}
                  </div>
                  <div style="font-size: 11px; color: #d1d5db; margin-top: 8px;">
                    Enter at checkout &bull; Works with Apple Pay, Google Pay &amp; all UK cards
                  </div>
                </td>
              </tr>
            </table>
          </td>
        </tr>
      `
      : '';

  const ctaHref = `${payload.ctaUrl || 'https://swpamerch.uk/collections/all'}${
    (payload.ctaUrl || '').includes('?') ? '&' : '?'
  }utm_source=vip_email&utm_medium=email&utm_campaign=drop`;

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${escapeHtml(payload.subject)}</title>
</head>
<body style="margin: 0; padding: 0; background-color: #060709; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; color: #ffffff;">
  <!-- Hidden Preheader Text -->
  <div style="display: none; max-height: 0; overflow: hidden; mso-hide: all; font-size: 1px; line-height: 1px; color: #060709;">
    ${escapeHtml(payload.preheader)} &nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;
  </div>

  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color: #060709; padding: 20px 10px;">
    <tr>
      <td align="center">
        <table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0" style="width: 100%; max-width: 600px; background-color: #0e1014; border: 1px solid #242830; border-radius: 14px; overflow: hidden;">
          <!-- Top Accent Bar -->
          <tr>
            <td style="height: 5px; background: linear-gradient(90deg, #c8102e 0%, #ffffff 50%, #113f88 100%); font-size: 0; line-height: 0;">&nbsp;</td>
          </tr>

          <!-- Top Announcement Strip -->
          <tr>
            <td align="center" style="background-color: #151820; padding: 10px 16px; border-bottom: 1px solid #242830;">
              <span style="font-size: 10px; font-weight: 800; text-transform: uppercase; letter-spacing: 0.14em; color: #e5e7eb;">
                FREE UK TRACKED DELIVERY OVER &pound;60 &nbsp;&bull;&nbsp; PRINTED IN THE UK
              </span>
            </td>
          </tr>

          <!-- Hero Header -->
          <tr>
            <td align="center" style="padding: 32px 24px 20px 24px;">
              <div style="display: inline-block; background-color: #2a0d12; border: 1px solid #991b1b; color: #fca5a5; font-size: 11px; font-weight: 800; text-transform: uppercase; letter-spacing: 0.16em; padding: 5px 14px; border-radius: 999px; margin-bottom: 16px;">
                ${escapeHtml(payload.badgeText || 'VIP EXCLUSIVE DROP')}
              </div>
              <h1 style="margin: 0 0 14px 0; font-size: 32px; line-height: 1.1; font-weight: 900; text-transform: uppercase; letter-spacing: 0.04em; color: #ffffff;">
                ${escapeHtml(payload.headline)}
              </h1>
              <p style="margin: 0; font-size: 15px; line-height: 1.6; color: #d1d5db; max-width: 500px;">
                ${escapeHtml(payload.introCopy)}
              </p>
            </td>
          </tr>

          <!-- Primary Above-the-Fold CTA -->
          <tr>
            <td align="center" style="padding: 4px 24px 26px 24px;">
              <a href="${ctaHref}" style="display: inline-block; background-color: #c8102e; color: #ffffff; font-size: 14px; font-weight: 900; text-transform: uppercase; letter-spacing: 0.1em; text-decoration: none; padding: 15px 34px; border-radius: 8px;">
                ${escapeHtml(payload.ctaLabel || 'SHOP NOW →')}
              </a>
            </td>
          </tr>

          <!-- Optional VIP Promo Code -->
          ${promoBlock}

          <!-- Featured Products Grid -->
          ${
            productRows.length > 0
              ? `
          <tr>
            <td style="padding: 0 16px 16px 16px;">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
                ${productRows.join('')}
              </table>
            </td>
          </tr>
          `
              : ''
          }

          <!-- Urgency / Shipping Note -->
          ${
            payload.urgencyNote
              ? `
          <tr>
            <td align="center" style="padding: 6px 24px 22px 24px;">
              <p style="margin: 0; font-size: 12px; color: #fde68a; background-color: #1f190c; border: 1px solid #78350f; border-radius: 8px; padding: 10px 14px; line-height: 1.5;">
                ${escapeHtml(payload.urgencyNote)}
              </p>
            </td>
          </tr>
          `
              : ''
          }

          <!-- UK Merchant Trust Strip -->
          <tr>
            <td style="padding: 18px 20px; background-color: #13161b; border-top: 1px solid #242830; border-bottom: 1px solid #242830;">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
                <tr>
                  <td align="center" width="33%" style="padding: 4px; font-size: 11px; color: #d1d5db; font-weight: 700;">
                    <div style="color: #ffffff; font-size: 12px; margin-bottom: 2px;">UK PRINTED</div>
                    Heavyweight Garments
                  </td>
                  <td align="center" width="33%" style="padding: 4px; font-size: 11px; color: #d1d5db; font-weight: 700; border-left: 1px solid #262b33; border-right: 1px solid #262b33;">
                    <div style="color: #ffffff; font-size: 12px; margin-bottom: 2px;">ROYAL MAIL 24</div>
                    Tracked UK Dispatch
                  </td>
                  <td align="center" width="33%" style="padding: 4px; font-size: 11px; color: #d1d5db; font-weight: 700;">
                    <div style="color: #ffffff; font-size: 12px; margin-bottom: 2px;">SECURE PAY</div>
                    Stripe &bull; Apple Pay
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Footer & 1-Click Unsubscribe -->
          <tr>
            <td align="center" style="padding: 22px 24px 28px 24px; font-size: 11px; color: #8f959d; line-height: 1.6;">
              <p style="margin: 0 0 8px 0;">
                You&rsquo;re receiving this email because you joined our VIP Dispatch List or ordered from <a href="https://swpamerch.uk" style="color: #d1d5db; text-decoration: underline;">swpamerch.uk</a>.
              </p>
              <p style="margin: 0 0 10px 0;">
                SWPAMERCH LTD &bull; Need help? Reply to <a href="mailto:sales@swpamerch.uk" style="color: #d1d5db; text-decoration: underline;">sales@swpamerch.uk</a>
              </p>
              <p style="margin: 0;">
                <a href="${unsubscribeUrl}" style="color: #9ca3af; text-decoration: underline;">Unsubscribe in 1 click</a>
              </p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

// ==============================================================================
// RESEND AUDIENCE HELPERS (Zero-database persistent VIP list in Resend)
// ==============================================================================
const VIP_AUDIENCE_NAME = 'SWPA VIPs';

export async function getOrCreateVipAudienceId(): Promise<string | null> {
  const apiKey = (process.env.RESEND_API_KEY || '').trim();
  if (!apiKey || apiKey === 're_test') return null;

  try {
    const listRes = await fetch('https://api.resend.com/audiences', {
      headers: { Authorization: `Bearer ${apiKey}` },
      cache: 'no-store',
    });
    if (listRes.ok) {
      const listData: any = await listRes.json();
      const audiences: any[] = Array.isArray(listData?.data) ? listData.data : [];
      const existing = audiences.find(
        (a) => String(a?.name || '').toLowerCase() === VIP_AUDIENCE_NAME.toLowerCase()
      );
      if (existing?.id) return String(existing.id);
      // Resend free tier allows 1 audience — reuse the first existing audience if one exists
      if (audiences[0]?.id) return String(audiences[0].id);
    }

    const createRes = await fetch('https://api.resend.com/audiences', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ name: VIP_AUDIENCE_NAME }),
    });
    if (createRes.ok) {
      const created: any = await createRes.json();
      if (created?.id) return String(created.id);
    }
  } catch (err) {
    console.warn('[Resend Audience] Could not get/create audience:', err);
  }
  return null;
}

export async function upsertResendVipContact(
  email: string,
  opts?: { firstName?: string; unsubscribed?: boolean }
): Promise<boolean> {
  const apiKey = (process.env.RESEND_API_KEY || '').trim();
  if (!apiKey || apiKey === 're_test') return false;

  const audienceId = await getOrCreateVipAudienceId();
  if (!audienceId) return false;

  try {
    const res = await fetch(`https://api.resend.com/audiences/${audienceId}/contacts`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        email: email.trim().toLowerCase(),
        ...(opts?.firstName ? { first_name: opts.firstName } : {}),
        unsubscribed: Boolean(opts?.unsubscribed),
      }),
    });
    return res.ok;
  } catch {
    return false;
  }
}

export async function deleteResendVipContact(email: string): Promise<boolean> {
  const apiKey = (process.env.RESEND_API_KEY || '').trim();
  if (!apiKey || apiKey === 're_test') return false;

  const audienceId = await getOrCreateVipAudienceId();
  if (!audienceId) return false;

  try {
    const res = await fetch(
      `https://api.resend.com/audiences/${audienceId}/contacts/${encodeURIComponent(email.trim().toLowerCase())}`,
      {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${apiKey}` },
      }
    );
    return res.ok;
  } catch {
    return false;
  }
}
