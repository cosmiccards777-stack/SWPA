import { PRODUCTS, Product } from '@/data/products';
import { lookupPromoCode } from '@/lib/promos';
import { rasterFallbackUrl } from '@/lib/site';

export type CampaignTheme = 'festive_crimson' | 'dark_steel' | 'patriot_navy';

export interface CampaignPayload {
  subject: string;
  preheader: string;
  badgeText: string;
  greetingLine?: string;
  headline: string;
  introCopy: string;
  personalNote?: string;
  productHandles: string[];
  promoCode?: string;
  promoLabel?: string;
  ctaLabel: string;
  ctaUrl: string;
  urgencyNote?: string;
  theme?: CampaignTheme;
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
    id: 'christmas-defund-bbc-vip-drop',
    name: 'CHRISTMAS VIP DROP: Defund The BBC (14% OFF)',
    description: 'Ready-to-send Christmas greeting + full 6-piece Defund The BBC drop with auto-applied 14% code VIPDROP14.',
    payload: {
      theme: 'festive_crimson',
      subject: 'Merry Christmas VIPs! 14% OFF Our Brand-New Defund The BBC Merch',
      preheader:
        'Happy Christmas from SWPA Merch — unlock an exclusive 14% VIP discount on our new 6-piece Defund The BBC drop (code VIPDROP14).',
      badgeText: 'MERRY CHRISTMAS VIPS • 14% OFF NEW DROP',
      greetingLine: 'Hi {{first_name}},',
      headline: 'MERRY CHRISTMAS + THE NEW DEFUND THE BBC DROP',
      introCopy:
        'First of all — wishing you and your family a very Happy Christmas from everyone at SWPA Merch! Thank you for backing an independent UK store this year. To celebrate Christmas and thank our VIP list first, we are unlocking an exclusive 14% OFF our brand-new 6-piece Defund The BBC collection: heavyweight 280gsm double-sided hoodies, 180gsm combed ringspun tees, structured DTF surf caps, 11oz pitch-black ceramic mugs, and unisex joggers — all printed right here in the UK.',
      personalNote:
        'P.S. Tap any item below and your 14% VIP New Drop discount (VIPDROP14) applies automatically at checkout — no code typing needed. Wishing you a brilliant Christmas and a strong New Year!',
      productHandles: [
        'defund-bbc-hoodie',
        'defund-bbc-t-shirt',
        'defund-bbc-cap',
        'defund-bbc-mug',
        'defund-bbc-leg-joggers',
        'defund-bbc-cuffed-joggers',
      ],
      promoCode: 'VIPDROP14',
      promoLabel: 'VIP NEW DROP EXCLUSIVE — 14% OFF AUTO-APPLIED AT CHECKOUT',
      ctaLabel: 'CLAIM 14% OFF DEFUND THE BBC DROP →',
      ctaUrl: 'https://swpamerch.uk/collections/all',
      urgencyNote:
        'Orders are open 24/7 over Christmas! Spend £60+ for FREE Royal Mail 24 Tracked UK delivery (normal supplier dispatch resumes Monday 4th January).',
    },
  },
  {
    id: 'vip-drop-14-bestsellers',
    name: 'VIP 14% New Drop & Bestsellers',
    description: 'Showcase top heavyweight hoodies, tees & snood with 14% VIP drop savings.',
    payload: {
      theme: 'dark_steel',
      subject: 'VIP Early Access: 14% OFF Heavyweight SWPA Hoodies & Gear',
      preheader: '280gsm & 440gsm UK-printed hoodies, classic crest tees & pitch-black snoods — 14% off with VIPDROP14.',
      badgeText: 'VIP EXCLUSIVE • 14% OFF',
      greetingLine: 'Hi {{first_name}},',
      headline: 'BUILT HEAVY. PRINTED IN THE UK.',
      introCopy:
        'No thin blanks, no cheap peeling vinyl. Every SWPA hoodie and tee is printed to order on heavyweight cotton-rich garments with crisp front-and-back artwork and tracked Royal Mail delivery straight to your door.',
      personalNote: 'Use code VIPDROP14 at checkout — or tap any item above to auto-apply 14% off.',
      productHandles: [
        'swpa-heavyweight-440gsm-hoodie',
        'original-swpa-night-patrol-hoodie',
        'swpa-printed-zip-up-hoodie',
        'swpa-classic-t-shirt',
        'awdis-college-hoodie-swpa-womens-night-patrol-hoodie',
        'swpa-snood',
      ],
      promoCode: 'VIPDROP14',
      promoLabel: 'VIP 14% OFF NEW DROP DISCOUNT — PLUS FREE UK DELIVERY OVER £60',
      ctaLabel: 'SHOP BESTSELLERS (14% OFF) →',
      ctaUrl: 'https://swpamerch.uk/collections/all',
      urgencyNote: 'Spend £60+ for FREE UK Tracked Delivery • Apple Pay, Google Pay & Card accepted.',
    },
  },
  {
    id: 'google-review-request',
    name: 'Google Photo Review + 10% Thank You',
    description: 'Ask past buyers & VIPs for a 30-second Google photo review (boosts SEO & trust) with WELCOME10.',
    payload: {
      theme: 'patriot_navy',
      subject: 'Quick favour? Drop a 30-second Google photo review (+ 10% off next order)',
      preheader: 'Your review & fit photo help an independent UK brand grow — grab 10% off your next order as a thank you.',
      badgeText: 'THANK YOU FOR SUPPORTING US',
      greetingLine: 'Hi {{first_name}},',
      headline: 'HOW WAS YOUR SWPA GEAR?',
      introCopy:
        'As an independent UK brand, every single Google review — especially with a quick photo of your hoodie, tee or mug — makes a massive difference and helps other supporters shop with confidence. Tap below to leave a 30-second Google review, and use code WELCOME10 for 10% off your next drop!',
      personalNote: 'Customer photos uploaded to Google Reviews now appear directly on our store!',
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
    name: 'Custom VIP Drop Builder',
    description: 'Start clean with 14% VIPDROP14 ready and pick any items from the live catalogue.',
    payload: {
      theme: 'dark_steel',
      subject: 'VIP Early Access from SWPA Merch — New Drop Just Landed',
      preheader: 'First look for our VIP list — heavyweight UK-printed apparel with 14% VIP drop savings.',
      badgeText: 'VIP EARLY ACCESS • 14% OFF',
      greetingLine: 'Hi {{first_name}},',
      headline: 'FRESH GEAR JUST LANDED',
      introCopy:
        'As a member of our VIP Dispatch List, you get first access before anyone else. Check out our latest picks below and grab 14% off with VIPDROP14 plus free UK tracked delivery on orders over £60.',
      personalNote: '',
      productHandles: ['defund-bbc-hoodie', 'defund-bbc-t-shirt'],
      promoCode: 'VIPDROP14',
      promoLabel: 'VIP 14% OFF NEW PRODUCT DROP',
      ctaLabel: 'SHOP NOW WITH 14% OFF →',
      ctaUrl: 'https://swpamerch.uk/collections/all',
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

/** Email clients (Outlook/Apple Mail) prefer PNG/JPG over WebP; convert local .webp paths to .jpg/.png */
function emailSafeImageUrl(src: string | undefined): string {
  if (!src) return 'https://swpamerch.uk/icon.jpg';
  return rasterFallbackUrl(src);
}

function getProductTagline(p: Product): string {
  const type = p.product_type.toLowerCase();
  if (p.handle.includes('440gsm')) return '440gsm Ultra-Heavy • Free UK Delivery';
  if (type.includes('hoodie')) return '280gsm Heavyweight • Front & Back Print';
  if (type.includes('t-shirt')) return '100% Ringspun Cotton • Front & Back Print';
  if (type.includes('jogger')) return 'Unisex M/W • Crisp Front Leg Print';
  if (p.handle.includes('cap')) return 'Structured 5-Panel • Crisp DTF Print';
  if (p.handle.includes('mug')) return '11oz Gloss Ceramic • Double-Sided Wrap';
  if (p.handle.includes('snood')) return 'Full-Bleed Dye Sublimation • Pitch Black';
  return 'Premium UK Printed • Tracked Delivery';
}

function appendEmailTracking(rawUrl: string, promoCode?: string): string {
  const base = rawUrl || 'https://swpamerch.uk/collections/all';
  const isInternal = base.startsWith('https://swpamerch.uk') || base.startsWith('/');
  if (!isInternal) return base;
  const sep = base.includes('?') ? '&' : '?';
  const cleanCode = (promoCode || '').trim().toUpperCase();
  const codeParam = cleanCode ? `&code=${encodeURIComponent(cleanCode)}` : '';
  return `${base}${sep}utm_source=vip_email&utm_medium=email&utm_campaign=vip_drop${codeParam}`;
}

const THEME_STYLES: Record<
  CampaignTheme,
  {
    topBar: string;
    cardBg: string;
    badgeBg: string;
    badgeBorder: string;
    badgeText: string;
    ctaBg: string;
    promoBg: string;
    promoBorder: string;
    accentColor: string;
  }
> = {
  festive_crimson: {
    topBar: 'linear-gradient(90deg, #b91c1c 0%, #f59e0b 50%, #b91c1c 100%)',
    cardBg: '#110d0f',
    badgeBg: '#330c12',
    badgeBorder: '#d97706',
    badgeText: '#fde68a',
    ctaBg: '#c8102e',
    promoBg: '#220c10',
    promoBorder: '#f59e0b',
    accentColor: '#fbbf24',
  },
  dark_steel: {
    topBar: 'linear-gradient(90deg, #c8102e 0%, #ffffff 50%, #113f88 100%)',
    cardBg: '#0e1014',
    badgeBg: '#2a0d12',
    badgeBorder: '#991b1b',
    badgeText: '#fca5a5',
    ctaBg: '#c8102e',
    promoBg: '#1a0d10',
    promoBorder: '#dc2626',
    accentColor: '#f59e0b',
  },
  patriot_navy: {
    topBar: 'linear-gradient(90deg, #113f88 0%, #ffffff 50%, #c8102e 100%)',
    cardBg: '#0c1018',
    badgeBg: '#0f2347',
    badgeBorder: '#3b82f6',
    badgeText: '#bfdbfe',
    ctaBg: '#1d4ed8',
    promoBg: '#0e1a33',
    promoBorder: '#3b82f6',
    accentColor: '#60a5fa',
  },
};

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
 * Builds a high-converting, personalized, mobile-friendly HTML email featuring live
 * VIP discounted pricing, auto-applied promo links (?code=VIPDROP14), and visual themes.
 */
export function buildCampaignEmailHtml(
  payload: CampaignPayload,
  unsubscribeUrl: string,
  recipientFirstName?: string
): string {
  const theme = THEME_STYLES[payload.theme || 'dark_steel'] || THEME_STYLES.dark_steel;
  const promoCodeClean = (payload.promoCode || '').trim().toUpperCase();
  const promoDef = promoCodeClean ? lookupPromoCode(promoCodeClean) : null;
  const discountPct = promoDef ? promoDef.percentOff : 0;

  const firstNameSafe = (recipientFirstName || '').trim() || 'Patriot';
  const resolvedGreeting = (payload.greetingLine || '')
    .replace(/\{\{\s*first_name\s*\}\}/gi, firstNameSafe)
    .trim();

  const selectedProducts: Product[] = (payload.productHandles || [])
    .map((h) => PRODUCTS.find((p) => p.handle === h))
    .filter((p): p is Product => Boolean(p));

  const productRows: string[] = [];
  for (let i = 0; i < selectedProducts.length; i += 2) {
    const left = selectedProducts[i];
    const right = selectedProducts[i + 1];

    const renderCard = (p: Product) => {
      const imgUrl = emailSafeImageUrl(p.featuredImage || p.images?.[0]?.src);
      const productUrl = appendEmailTracking(`https://swpamerch.uk/products/${p.handle}`, promoCodeClean);
      const basePrice = Number(p.startingPrice || p.variants?.[0]?.price || 0);
      const vipPrice = discountPct > 0 ? basePrice * (1 - discountPct / 100) : basePrice;
      const tagline = getProductTagline(p);

      const priceHtml =
        discountPct > 0
          ? `
            <div style="margin-bottom: 12px;">
              <span style="font-size: 13px; color: #9ca3af; text-decoration: line-through; margin-right: 6px;">&pound;${basePrice.toFixed(2)}</span>
              <span style="font-size: 20px; font-weight: 900; color: #34d399;">&pound;${vipPrice.toFixed(2)}</span>
              <div style="font-size: 10px; font-weight: 800; text-transform: uppercase; letter-spacing: 0.08em; color: #6ee7b7; margin-top: 2px;">
                VIP ${discountPct}% OFF WITH ${escapeHtml(promoCodeClean)}
              </div>
            </div>
          `
          : `
            <div style="font-size: 20px; font-weight: 900; color: #ffffff; margin-bottom: 12px;">
              &pound;${basePrice.toFixed(2)}
            </div>
          `;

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
                <div style="font-size: 10px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.08em; color: ${theme.accentColor}; margin-bottom: 5px;">
                  ${escapeHtml(tagline)}
                </div>
                <a href="${productUrl}" style="font-size: 15px; font-weight: 800; color: #ffffff; text-decoration: none; line-height: 1.3; display: block; margin-bottom: 8px;">
                  ${escapeHtml(p.title)}
                </a>
                ${priceHtml}
                <a href="${productUrl}" style="display: block; text-align: center; background-color: #ffffff; color: #090a0c; font-size: 12px; font-weight: 900; text-transform: uppercase; letter-spacing: 0.08em; text-decoration: none; padding: 11px 12px; border-radius: 6px;">
                  ${discountPct > 0 ? `CLAIM ${discountPct}% OFF &rarr;` : 'SHOP NOW &rarr;'}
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

  const ctaHref = appendEmailTracking(payload.ctaUrl || 'https://swpamerch.uk/collections/all', promoCodeClean);

  const promoBlock =
    promoCodeClean.length > 0
      ? `
        <tr>
          <td style="padding: 0 24px 24px 24px;">
            <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color: ${theme.promoBg}; border: 2px dashed ${theme.promoBorder}; border-radius: 10px;">
              <tr>
                <td align="center" style="padding: 18px 16px;">
                  <div style="font-size: 11px; font-weight: 800; text-transform: uppercase; letter-spacing: 0.14em; color: ${theme.badgeText}; margin-bottom: 6px;">
                    ${escapeHtml(payload.promoLabel || (discountPct ? `VIP EXCLUSIVE — ${discountPct}% OFF YOUR ORDER` : 'VIP EXCLUSIVE DISCOUNT CODE'))}
                  </div>
                  <a href="${ctaHref}" style="display: inline-block; background-color: #090a0c; border: 1px solid #3f3f46; border-radius: 6px; padding: 9px 24px; font-size: 22px; font-weight: 900; letter-spacing: 0.18em; color: #ffffff; font-family: monospace; text-decoration: none;">
                    ${escapeHtml(promoCodeClean)}
                  </a>
                  <div style="font-size: 11px; color: #d1d5db; margin-top: 8px;">
                    Auto-applied when you tap any link in this email &bull; Apple Pay, Google Pay &amp; all UK cards
                  </div>
                </td>
              </tr>
            </table>
          </td>
        </tr>
      `
      : '';

  const personalNoteBlock =
    payload.personalNote && payload.personalNote.trim().length > 0
      ? `
        <tr>
          <td style="padding: 4px 24px 20px 24px;">
            <div style="background-color: #14171f; border-left: 3px solid ${theme.accentColor}; border-radius: 0 8px 8px 0; padding: 12px 16px; font-size: 13px; line-height: 1.6; color: #e5e7eb;">
              ${escapeHtml(payload.personalNote.trim())}
            </div>
          </td>
        </tr>
      `
      : '';

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${escapeHtml(payload.subject)}</title>
</head>
<body style="margin: 0; padding: 0; background-color: #060709; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; color: #ffffff;">
  <div style="display: none; max-height: 0; overflow: hidden; mso-hide: all; font-size: 1px; line-height: 1px; color: #060709;">
    ${escapeHtml(payload.preheader)} &nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;
  </div>

  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color: #060709; padding: 20px 10px;">
    <tr>
      <td align="center">
        <table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0" style="width: 100%; max-width: 600px; background-color: ${theme.cardBg}; border: 1px solid #242830; border-radius: 14px; overflow: hidden;">
          <tr>
            <td style="height: 5px; background: ${theme.topBar}; font-size: 0; line-height: 0;">&nbsp;</td>
          </tr>

          <tr>
            <td align="center" style="background-color: #151820; padding: 10px 16px; border-bottom: 1px solid #242830;">
              <span style="font-size: 10px; font-weight: 800; text-transform: uppercase; letter-spacing: 0.14em; color: #e5e7eb;">
                ${discountPct > 0 ? `VIP CODE ${escapeHtml(promoCodeClean)} (${discountPct}% OFF) &nbsp;&bull;&nbsp; ` : ''}FREE UK TRACKED DELIVERY OVER &pound;60 &nbsp;&bull;&nbsp; PRINTED IN THE UK
              </span>
            </td>
          </tr>

          <tr>
            <td align="center" style="padding: 30px 24px 20px 24px;">
              <div style="display: inline-block; background-color: ${theme.badgeBg}; border: 1px solid ${theme.badgeBorder}; color: ${theme.badgeText}; font-size: 11px; font-weight: 800; text-transform: uppercase; letter-spacing: 0.16em; padding: 5px 14px; border-radius: 999px; margin-bottom: 16px;">
                ${escapeHtml(payload.badgeText || 'VIP EXCLUSIVE DROP')}
              </div>
              <h1 style="margin: 0 0 14px 0; font-size: 30px; line-height: 1.12; font-weight: 900; text-transform: uppercase; letter-spacing: 0.04em; color: #ffffff;">
                ${escapeHtml(payload.headline)}
              </h1>
              ${
                resolvedGreeting
                  ? `<p style="margin: 0 0 10px 0; font-size: 15px; font-weight: 700; color: #ffffff;">${escapeHtml(resolvedGreeting)}</p>`
                  : ''
              }
              <p style="margin: 0; font-size: 15px; line-height: 1.6; color: #d1d5db; max-width: 510px;">
                ${escapeHtml(payload.introCopy)}
              </p>
            </td>
          </tr>

          <tr>
            <td align="center" style="padding: 4px 24px 26px 24px;">
              <a href="${ctaHref}" style="display: inline-block; background-color: ${theme.ctaBg}; color: #ffffff; font-size: 14px; font-weight: 900; text-transform: uppercase; letter-spacing: 0.1em; text-decoration: none; padding: 15px 34px; border-radius: 8px;">
                ${escapeHtml(payload.ctaLabel || 'SHOP NOW →')}
              </a>
            </td>
          </tr>

          ${promoBlock}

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

          ${personalNoteBlock}

          ${
            payload.urgencyNote
              ? `
          <tr>
            <td align="center" style="padding: 4px 24px 22px 24px;">
              <p style="margin: 0; font-size: 12px; color: #fde68a; background-color: #1f190c; border: 1px solid #78350f; border-radius: 8px; padding: 10px 14px; line-height: 1.5;">
                ${escapeHtml(payload.urgencyNote)}
              </p>
            </td>
          </tr>
          `
              : ''
          }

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
                    <div style="color: #ffffff; font-size: 12px; margin-bottom: 2px;">5.0&#9733; ON GOOGLE</div>
                    Stripe &bull; Apple Pay
                  </td>
                </tr>
              </table>
            </td>
          </tr>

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
