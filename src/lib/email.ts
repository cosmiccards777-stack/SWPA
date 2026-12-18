// Edge-native Resend Client (Direct REST API, 100% Edge compatible with 0 heavy node dependencies)

const ADMIN_ALERT_EMAILS = ['sales@swpamerch.uk', 'swpamerch@gmail.com'];

function escapeHtml(str: string): string {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

interface OrderConfirmationEmailParams {
  to: string;
  customerName: string;
  orderNumber: string;
  total: number | string;
  shippingAddress: {
    address1: string;
    city: string;
    postcode: string;
  };
  items: Array<{
    title: string;
    size?: string | null;
    color?: string | null;
    quantity: number;
    price: number | string;
  }>;
}

interface DispatchEmailParams {
  to: string;
  customerName: string;
  orderNumber: string;
  carrier?: string;
  trackingNumber?: string;
  trackingUrl?: string;
}

async function sendEmailViaResendRest(params: {
  to: string[];
  bcc?: string[];
  subject: string;
  html: string;
  replyTo?: string;
  scheduledAt?: string;
}) {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey || apiKey === 're_test') {
    console.log('[Email Simulated] RESEND_API_KEY not configured.');
    return { success: true, simulated: true };
  }

  const body: Record<string, unknown> = {
    from: 'SWPA Official Store <sales@swpamerch.uk>',
    to: params.to,
    subject: params.subject,
    html: params.html,
  };
  if (params.bcc && params.bcc.length > 0) body.bcc = params.bcc;
  if (params.replyTo) body.reply_to = params.replyTo;
  if (params.scheduledAt) body.scheduled_at = params.scheduledAt;

  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey.trim()}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(body),
  });

  if (!res.ok) {
    const errorText = await res.text();
    console.error('[Resend REST API Error]', res.status, errorText);
    return { success: false, error: errorText };
  }

  const data = await res.json();
  return { success: true, data };
}

/**
 * Sends official Order Confirmation Email directly after PayPal payment capture
 */
export async function sendOrderConfirmationEmail(params: OrderConfirmationEmailParams) {
  const itemsHtml = params.items
    .map(
      (item) => `
        <tr style="border-bottom: 1px solid #2d3137;">
          <td style="padding: 12px 0; color: #ffffff; font-size: 14px;">
            <strong>${item.title}</strong>
            ${item.size || item.color ? `<br><span style="color: #9ca3af; font-size: 12px;">${[item.color, item.size].filter(Boolean).join(' / ')}</span>` : ''}
          </td>
          <td style="padding: 12px 0; text-align: center; color: #ffffff; font-size: 14px;">
            ${item.quantity}
          </td>
          <td style="padding: 12px 0; text-align: right; color: #ffffff; font-size: 14px; font-weight: bold;">
            £${(Number(item.price) * item.quantity).toFixed(2)}
          </td>
        </tr>
      `
    )
    .join('');

  const hasSnood = params.items.some((item) => String(item.title || '').toLowerCase().includes('snood'));
  const snoodNoticeHtml = hasSnood
    ? `
          <div style="background-color: #291d0a; border: 1px solid #92400e; border-radius: 8px; padding: 16px; margin-bottom: 24px; font-size: 13px; color: #fde68a; line-height: 1.6;">
            <strong style="color: #fbbf24; display: block; margin-bottom: 4px; text-transform: uppercase; font-size: 11px; letter-spacing: 1px;">Separate Postage Notice — SWPA Snood</strong>
            Custom dye-sublimation snoods take <strong style="color: #ffffff;">5 working days</strong> to produce and ship from our <strong style="color: #ffffff;">second supplier</strong>. If you ordered hoodies or other items too, your snood will arrive in <strong style="color: #ffffff;">separate postage on a different day later</strong> at no extra cost.
          </div>`
    : '';

  const html = `
    <!DOCTYPE html>
    <html>
      <head>
        <meta charset="utf-8">
        <title>Order Confirmation #${params.orderNumber}</title>
      </head>
      <body style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; background-color: #0b0c0e; color: #ffffff; margin: 0; padding: 40px 20px;">
        <div style="max-width: 600px; margin: 0 auto; background-color: #121418; border: 1px solid #282c34; border-radius: 12px; overflow: hidden; padding: 32px;">
          
          <div style="text-align: center; padding-bottom: 24px; border-bottom: 1px solid #282c34;">
            <h1 style="font-size: 28px; font-weight: 900; letter-spacing: 2px; color: #ffffff; margin: 0 0 6px 0; text-transform: uppercase;">SWPA MERCH</h1>
            <p style="color: #9ca3af; font-size: 12px; margin: 0; text-transform: uppercase; letter-spacing: 1px;">Official South West Patriots Alliance Apparel</p>
          </div>

          <div style="padding: 24px 0;">
            <span style="display: inline-block; background-color: rgba(16, 185, 129, 0.15); color: #10b981; font-weight: 700; font-size: 12px; padding: 4px 10px; border-radius: 9999px; text-transform: uppercase; margin-bottom: 16px;">
              Payment Verified ✓
            </span>
            <h2 style="font-size: 22px; color: #ffffff; margin: 0 0 12px 0;">Thank you for your order, ${params.customerName}!</h2>
            <p style="color: #d1d5db; font-size: 14px; line-height: 1.6; margin: 0;">
              Your order <strong style="color: #ffffff;">#${params.orderNumber}</strong> has been received and securely paid. Your gear is now registered for premium UK printing and tracked dispatch (please allow <strong style="color: #ffffff;">1–2 weeks</strong> currently due to the busy holiday season and supplier breaks).
            </p>
          </div>

          <div style="background-color: #0d0e11; border: 1px solid #23272f; border-radius: 8px; padding: 20px; margin-bottom: 24px;">
            <h3 style="font-size: 13px; font-weight: 700; color: #9ca3af; text-transform: uppercase; letter-spacing: 1px; margin: 0 0 16px 0;">Order Summary</h3>
            <table style="width: 100%; border-collapse: collapse;">
              <thead>
                <tr style="border-bottom: 1px solid #2d3137; text-align: left; color: #9ca3af; font-size: 11px; text-transform: uppercase;">
                  <th style="padding-bottom: 8px;">Item</th>
                  <th style="padding-bottom: 8px; text-align: center;">Qty</th>
                  <th style="padding-bottom: 8px; text-align: right;">Price</th>
                </tr>
              </thead>
              <tbody>
                ${itemsHtml}
              </tbody>
            </table>

            <div style="border-top: 1px solid #2d3137; margin-top: 16px; padding-top: 16px; display: flex; justify-content: space-between; text-align: right;">
              <span style="font-size: 16px; font-weight: 700; color: #ffffff;">Total Paid:</span>
              <span style="font-size: 20px; font-weight: 900; color: #ffffff; margin-left: auto;">£${Number(params.total).toFixed(2)}</span>
            </div>
          </div>

          ${snoodNoticeHtml}

          <div style="background-color: #0d0e11; border: 1px solid #23272f; border-radius: 8px; padding: 16px; margin-bottom: 28px; font-size: 13px;">
            <strong style="color: #ffffff; display: block; margin-bottom: 4px; text-transform: uppercase; font-size: 11px; letter-spacing: 1px;">Delivery Address:</strong>
            <span style="color: #d1d5db;">${params.shippingAddress.address1}, ${params.shippingAddress.city}, ${params.shippingAddress.postcode}</span>
          </div>

          <div style="text-align: center; padding-top: 12px; border-top: 1px solid #282c34; color: #6b7280; font-size: 11px;">
            <p style="margin: 0 0 4px 0;">Questions? Reply directly to this email: <a href="mailto:sales@swpamerch.uk" style="color: #9ca3af;">sales@swpamerch.uk</a></p>
            <p style="margin: 0; text-transform: uppercase; letter-spacing: 1px;">Stand With Steel • swpamerch.uk</p>
          </div>

        </div>
      </body>
    </html>
  `;

  return sendEmailViaResendRest({
    to: [params.to],
    subject: `Order Confirmed: #${params.orderNumber}`,
    html: html,
  });
}

/**
 * Sends official Dispatch & Tracking Email when Inkthreadable ships
 */
export async function sendDispatchEmail(params: DispatchEmailParams) {
  const trackingLink = params.trackingUrl || `https://www.royalmail.com/track-your-item#/tracking-results/${params.trackingNumber || ''}`;

  const html = `
    <!DOCTYPE html>
    <html>
      <head>
        <meta charset="utf-8">
        <title>Your SWPA gear is on its way!</title>
      </head>
      <body style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; background-color: #0b0c0e; color: #ffffff; margin: 0; padding: 40px 20px;">
        <div style="max-width: 600px; margin: 0 auto; background-color: #121418; border: 1px solid #282c34; border-radius: 12px; overflow: hidden; padding: 32px;">
          
          <div style="text-align: center; padding-bottom: 24px; border-bottom: 1px solid #282c34;">
            <h1 style="font-size: 28px; font-weight: 900; letter-spacing: 2px; color: #ffffff; margin: 0 0 6px 0; text-transform: uppercase;">SWPA MERCH</h1>
            <p style="color: #9ca3af; font-size: 12px; margin: 0; text-transform: uppercase; letter-spacing: 1px;">Official South West Patriots Alliance Apparel</p>
          </div>

          <div style="padding: 24px 0; text-align: center;">
            <span style="display: inline-block; background-color: rgba(0, 112, 186, 0.2); color: #38bdf8; font-weight: 700; font-size: 12px; padding: 4px 12px; border-radius: 9999px; text-transform: uppercase; margin-bottom: 16px;">
              Dispatched &amp; Tracked 🚚
            </span>
            <h2 style="font-size: 24px; color: #ffffff; margin: 0 0 12px 0;">Your SWPA gear is on its way!</h2>
            <p style="color: #d1d5db; font-size: 15px; line-height: 1.6; margin: 0 auto; max-width: 480px;">
              Great news, ${params.customerName}! Your order <strong style="color: #ffffff;">#${params.orderNumber}</strong> has been printed, quality-checked, and dispatched via ${params.carrier || 'Royal Mail Tracked'}.
            </p>
          </div>

          <div style="background-color: #0d0e11; border: 1px solid #23272f; border-radius: 8px; padding: 24px; text-align: center; margin: 20px 0 28px 0;">
            ${params.trackingNumber ? `
              <p style="color: #9ca3af; font-size: 12px; text-transform: uppercase; letter-spacing: 1px; margin: 0 0 6px 0;">Tracking Number</p>
              <p style="color: #ffffff; font-size: 18px; font-weight: 800; font-family: monospace; letter-spacing: 1px; margin: 0 0 20px 0;">${params.trackingNumber}</p>
            ` : ''}

            <a href="${trackingLink}" style="display: inline-block; background-color: #ffffff; color: #000000; font-weight: 800; text-decoration: none; padding: 14px 28px; border-radius: 9999px; text-transform: uppercase; font-size: 14px; letter-spacing: 1px;">
              Track here: [Royal Mail Link]
            </a>
          </div>

          <div style="text-align: center; padding-top: 16px; border-top: 1px solid #282c34; color: #6b7280; font-size: 11px;">
            <p style="margin: 0 0 4px 0;">Need help with your parcel? Reply to <a href="mailto:sales@swpamerch.uk" style="color: #9ca3af;">sales@swpamerch.uk</a></p>
            <p style="margin: 0; text-transform: uppercase; letter-spacing: 1px;">Stand With Steel • swpamerch.uk</p>
          </div>

        </div>
      </body>
    </html>
  `;

  return sendEmailViaResendRest({
    to: [params.to],
    subject: `Your SWPA gear is on its way! #${params.orderNumber}`,
    html: html,
  });
}

/**
 * Sends instant New Order Alert to store owner (sales@swpamerch.uk) with full customer details and fulfillment status
 */
export async function sendAdminOrderAlertEmail(params: {
  orderNumber: string;
  total: number | string;
  customerName: string;
  customerEmail: string;
  customerPhone?: string;
  shippingAddress: {
    address1: string;
    address2?: string;
    city: string;
    county?: string;
    postcode: string;
  };
  items: Array<{
    title: string;
    sku?: string;
    size?: string | null;
    color?: string | null;
    quantity: number;
    price: number | string;
  }>;
  fulfillmentStatus: string;
  promoCode?: string | null;
  referralCode?: string | null;
  discountAmount?: number;
  supporterBoost?: number;
}) {
  const rows = params.items
    .map(
      (i) => `
      <tr style="border-bottom: 1px solid #e5e7eb;">
        <td style="padding: 8px 4px;"><strong>${i.title}</strong><br><span style="color:#6b7280;font-size:12px;">${[i.color, i.size].filter(Boolean).join(' / ')} | SKU: ${i.sku || 'N/A'}</span></td>
        <td style="padding: 8px 4px; text-align:center;">${i.quantity}</td>
        <td style="padding: 8px 4px; text-align:right;">£${(Number(i.price) * i.quantity).toFixed(2)}</td>
      </tr>`
    )
    .join('');

  const extrasHtml = [
    params.supporterBoost && params.supporterBoost > 0
      ? `<p style="margin: 0 0 8px 0; padding: 8px 12px; background: #ecfdf5; border: 1px solid #a7f3d0; border-radius: 6px; font-size: 13px; color: #065f46;"><strong>Supporter Boost Included:</strong> +£${params.supporterBoost.toFixed(2)} (100% pure profit)</p>`
      : '',
    params.discountAmount && params.discountAmount > 0
      ? `<p style="margin: 0 0 8px 0; font-size: 13px; color: #374151;"><strong>Discounts Applied:</strong> -£${params.discountAmount.toFixed(2)}${params.promoCode ? ` (Promo: ${params.promoCode})` : ''}</p>`
      : '',
    params.referralCode
      ? `<p style="margin: 0 0 8px 0; font-size: 13px; color: #1d4ed8;"><strong>Ambassador / Referral Attribution:</strong> ${params.referralCode}</p>`
      : '',
  ].join('');

  const html = `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 600px; margin: 0 auto; padding: 24px; color: #111827;">
      <h2 style="margin: 0 0 8px 0;">New Order Paid: #${params.orderNumber} (£${Number(params.total).toFixed(2)})</h2>
      <p style="margin: 0 0 12px 0; padding: 10px 14px; background: #f3f4f6; border-radius: 6px; font-size: 13px;">
        <strong>Fulfillment Status:</strong> ${params.fulfillmentStatus}
      </p>
      ${extrasHtml}
      <h3 style="margin: 16px 0 8px 0; font-size: 14px; text-transform: uppercase;">Customer &amp; Shipping</h3>
      <p style="margin: 0 0 16px 0; font-size: 14px; line-height: 1.5;">
        <strong>${params.customerName}</strong><br>
        ${params.shippingAddress.address1}${params.shippingAddress.address2 ? ', ' + params.shippingAddress.address2 : ''}<br>
        ${params.shippingAddress.city}${params.shippingAddress.county ? ', ' + params.shippingAddress.county : ''}, ${params.shippingAddress.postcode}<br>
        Email: ${params.customerEmail}${params.customerPhone ? ' | Phone: ' + params.customerPhone : ''}
      </p>
      <h3 style="margin: 16px 0 8px 0; font-size: 14px; text-transform: uppercase;">Items Ordered</h3>
      <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
        <thead>
          <tr style="border-bottom: 2px solid #111827; text-align:left;">
            <th style="padding: 6px 4px;">Item</th>
            <th style="padding: 6px 4px; text-align:center;">Qty</th>
            <th style="padding: 6px 4px; text-align:right;">Subtotal</th>
          </tr>
        </thead>
        <tbody>${rows}</tbody>
      </table>
    </div>
  `;

  return sendEmailViaResendRest({
    to: ADMIN_ALERT_EMAILS,
    subject: `[NEW SALE £${Number(params.total).toFixed(2)}] Order #${params.orderNumber} — ${params.customerName}`,
    html,
  });
}

/**
 * Schedules a 14-day (2-week) post-purchase thank-you & STEEL10 (10% off) referral email via Resend scheduled_at.
 * Complements Google Customer Reviews (which sends the official verified Google survey automatically after opt-in on /order-success).
 */
export async function schedulePostPurchaseReviewEmail(params: {
  to: string;
  customerName: string;
  orderNumber: string;
  daysDelay?: number;
}) {
  const delayDays = params.daysDelay ?? 14;
  const scheduledAt = new Date(Date.now() + delayDays * 24 * 60 * 60 * 1000).toISOString();

  const html = `
    <!DOCTYPE html>
    <html>
      <head>
        <meta charset="utf-8">
        <title>Hope you're loving your SWPA gear — 10% Off Inside!</title>
      </head>
      <body style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; background-color: #0b0c0e; color: #ffffff; margin: 0; padding: 40px 20px;">
        <div style="max-width: 600px; margin: 0 auto; background-color: #121418; border: 1px solid #282c34; border-radius: 12px; overflow: hidden; padding: 32px;">
          <div style="text-align: center; padding-bottom: 20px; border-bottom: 1px solid #282c34;">
            <h1 style="font-size: 28px; font-weight: 900; letter-spacing: 2px; color: #ffffff; margin: 0 0 6px 0; text-transform: uppercase;">SWPA MERCH</h1>
            <p style="color: #9ca3af; font-size: 12px; margin: 0; text-transform: uppercase; letter-spacing: 1px;">Stand With Steel • swpamerch.uk</p>
          </div>

          <div style="padding: 24px 0;">
            <h2 style="font-size: 22px; color: #ffffff; margin: 0 0 12px 0;">Hope you&apos;re loving your SWPA gear, ${params.customerName}!</h2>
            <p style="color: #d1d5db; font-size: 14px; line-height: 1.6; margin: 0 0 18px 0;">
              Thank you again for backing us with order <strong style="color: #ffffff;">#${params.orderNumber}</strong>! As a thank you for supporting SWPA Merch, here&apos;s <strong style="color: #ffffff;">10% off</strong> your next order — or feel free to pass the code to a mate:
            </p>

            <div style="background-color: #0d0e11; border: 1px solid #2d3137; border-radius: 10px; padding: 20px; text-align: center; margin: 24px 0;">
              <p style="color: #9ca3af; font-size: 11px; text-transform: uppercase; letter-spacing: 1.5px; margin: 0 0 6px 0;">10% Off Your Next Order (Or Share With a Mate!)</p>
              <p style="color: #ffffff; font-size: 26px; font-weight: 900; font-family: monospace; letter-spacing: 3px; margin: 0 0 10px 0;">STEEL10</p>
              <a href="https://swpamerch.uk/?code=STEEL10" style="display: inline-block; background-color: #ffffff; color: #000000; font-weight: 800; text-decoration: none; padding: 12px 24px; border-radius: 9999px; font-size: 13px; text-transform: uppercase; letter-spacing: 0.5px;">
                Shop With 10% Off →
              </a>
            </div>

            <div style="background-color: #0d0e11; border: 1px solid #2d3137; border-radius: 10px; padding: 20px; text-align: center; margin: 20px 0;">
              <p style="color: #9ca3af; font-size: 11px; text-transform: uppercase; letter-spacing: 1.5px; margin: 0 0 8px 0;">Loving Your SWPA Gear?</p>
              <p style="color: #d1d5db; font-size: 13px; margin: 0 0 14px 0;">A quick 10-second Google review (with a photo if you have one!) massively helps our small UK brand grow:</p>
              <a href="https://g.page/r/CYj49VVbXsrMEBM/review" style="display: inline-block; background-color: #10b981; color: #000000; font-weight: 800; text-decoration: none; padding: 12px 24px; border-radius: 9999px; font-size: 13px; text-transform: uppercase; letter-spacing: 0.5px;">
                Leave a Quick Google Review →
              </a>
            </div>

            <p style="color: #9ca3af; font-size: 13px; line-height: 1.6; margin: 0;">
              Got a photo wearing your SWPA hoodie or with a car sticker on? Reply to this email or tag us on socials — we love sharing supporter photos!
            </p>
          </div>

          <div style="text-align: center; padding-top: 16px; border-top: 1px solid #282c34; color: #6b7280; font-size: 11px;">
            <p style="margin: 0 0 4px 0;">Questions? Reply directly to <a href="mailto:sales@swpamerch.uk" style="color: #9ca3af;">sales@swpamerch.uk</a></p>
            <p style="margin: 0; text-transform: uppercase; letter-spacing: 1px;">Stand With Steel • swpamerch.uk</p>
          </div>
        </div>
      </body>
    </html>
  `;

  return sendEmailViaResendRest({
    to: [params.to],
    subject: `Thank you ${params.customerName} — 10% Off Your Next SWPA Order Inside!`,
    html,
    scheduledAt,
  });
}

/**
 * Sends instant VIP Dispatch List welcome email with WELCOME10 code + notifies sales@swpamerch.uk
 */
export async function sendVipSignupEmails(email: string) {
  const subscriberHtml = `
    <!DOCTYPE html>
    <html>
      <body style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; background-color: #0b0c0e; color: #ffffff; margin: 0; padding: 40px 20px;">
        <div style="max-width: 560px; margin: 0 auto; background-color: #121418; border: 1px solid #282c34; border-radius: 12px; padding: 32px; text-align: center;">
          <h1 style="font-size: 24px; font-weight: 800; letter-spacing: 1.5px; margin: 0 0 10px 0; text-transform: uppercase;">WELCOME TO THE SWPA DISPATCH LIST</h1>
          <p style="color: #d1d5db; font-size: 14px; line-height: 1.6; margin: 0 0 22px 0;">
            You're in! You will be the first to know whenever new SWPA gear, night patrol drops, and restocks arrive. Here is your welcome code for <strong>10% off your first order</strong>:
          </p>
          <div style="background-color: #0d0e11; border: 1px solid #2d3137; border-radius: 10px; padding: 18px; margin-bottom: 22px;">
            <span style="color: #9ca3af; font-size: 11px; text-transform: uppercase; letter-spacing: 1.5px; display: block; margin-bottom: 4px;">Welcome Code</span>
            <strong style="font-size: 28px; font-family: monospace; letter-spacing: 3px; color: #ffffff;">WELCOME10</strong>
          </div>
          <a href="https://swpamerch.uk/?code=WELCOME10" style="display: inline-block; background-color: #ffffff; color: #000000; font-weight: 800; text-decoration: none; padding: 14px 28px; border-radius: 9999px; text-transform: uppercase; font-size: 13px; letter-spacing: 1px; margin-bottom: 20px;">
            Claim 10% Off Now →
          </a>
          <p style="color: #6b7280; font-size: 11px; line-height: 1.5; margin: 0;">
            Tip: Move this email to your Primary tab or add sales@swpamerch.uk to your contacts so you never miss limited member announcements.
          </p>
        </div>
      </body>
    </html>
  `;

  await Promise.allSettled([
    sendEmailViaResendRest({
      to: [email],
      subject: 'Your SWPA Welcome Code',
      html: subscriberHtml,
    }),
    sendEmailViaResendRest({
      to: ADMIN_ALERT_EMAILS,
      subject: `[VIP SUBSCRIBER] ${email}`,
      html: `<p style="font-family:sans-serif;">New VIP subscriber saved for future drop broadcasts: <strong>${escapeHtml(email)}</strong><br>Code dispatched: <code>WELCOME10</code></p>`,
    }),
  ]);
}

/**
 * Forwards Bulk / Group Order (10+ items) inquiries straight to sales@swpamerch.uk
 */
export async function sendBulkOrderInquiryEmail(params: {
  name: string;
  email: string;
  phone?: string;
  quantity: string;
  items: string;
  notes?: string;
}) {
  const html = `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 600px; margin: 0 auto; padding: 24px; color: #111827;">
      <h2 style="margin: 0 0 12px 0;">New Group / Bulk Order Enquiry (${params.quantity} items)</h2>
      <p style="font-size: 14px; line-height: 1.6;">
        <strong>Name:</strong> ${params.name}<br>
        <strong>Email:</strong> ${params.email}<br>
        <strong>Phone:</strong> ${params.phone || 'Not provided'}<br>
        <strong>Estimated Quantity:</strong> ${params.quantity}<br>
        <strong>Items Interested In:</strong> ${params.items}
      </p>
      ${params.notes ? `<div style="background:#f3f4f6;padding:12px 16px;border-radius:8px;font-size:14px;"><strong>Notes:</strong><br>${params.notes}</div>` : ''}
      <p style="font-size: 12px; color: #6b7280; margin-top: 16px;">Reply directly to this email to quote the customer.</p>
    </div>
  `;

  return sendEmailViaResendRest({
    to: ADMIN_ALERT_EMAILS,
    replyTo: params.email,
    subject: `[BULK QUOTE ${params.quantity} ITEMS] ${params.name} — SWPA Merch`,
    html,
  });
}

/**
 * Forwards Ambassador Programme applications straight to sales@swpamerch.uk
 */
export async function sendAmbassadorApplicationEmail(params: {
  name: string;
  email: string;
  handle: string;
  platform: string;
  audience: string;
  desiredCode?: string;
  notes?: string;
}) {
  const html = `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 600px; margin: 0 auto; padding: 24px; color: #111827;">
      <h2 style="margin: 0 0 12px 0;">New SWPA Ambassador Application — ${params.name}</h2>
      <p style="font-size: 14px; line-height: 1.6;">
        <strong>Name:</strong> ${params.name}<br>
        <strong>Email:</strong> ${params.email}<br>
        <strong>Primary Platform:</strong> ${params.platform}<br>
        <strong>Social Handle / Page Link:</strong> ${params.handle}<br>
        <strong>Audience Size:</strong> ${params.audience}<br>
        <strong>Preferred Referral Tag (?ref=):</strong> ${params.desiredCode || 'Not specified'}
      </p>
      ${params.notes ? `<div style="background:#f3f4f6;padding:12px 16px;border-radius:8px;font-size:14px;"><strong>How they plan to promote SWPA Merch:</strong><br>${params.notes}</div>` : ''}
      <p style="font-size: 12px; color: #6b7280; margin-top: 16px;">Reply directly to approve them and send their personal link: <code>https://swpamerch.uk/?ref=${(params.desiredCode || params.name).replace(/[^a-zA-Z0-9]/g, '').toLowerCase()}</code></p>
    </div>
  `;

  return sendEmailViaResendRest({
    to: ADMIN_ALERT_EMAILS,
    replyTo: params.email,
    subject: `[AMBASSADOR APPLICATION] ${params.name} (${params.platform})`,
    html,
  });
}

/**
 * Sends customer Return / Exchange / Refund request to sales@swpamerch.uk + swpamerch@gmail.com
 * and sends an instant acknowledgement email to the customer (so they can reply with photos if needed).
 */
export async function sendReturnRequestEmail(params: {
  name: string;
  email: string;
  orderNumber: string;
  requestType: string;
  itemDetails: string;
  reason: string;
}) {
  const safeName = escapeHtml(params.name);
  const safeEmail = escapeHtml(params.email);
  const safeOrder = escapeHtml(params.orderNumber);
  const safeType = escapeHtml(params.requestType);
  const safeItem = escapeHtml(params.itemDetails);
  const safeReason = escapeHtml(params.reason).replace(/\n/g, '<br>');

  const adminHtml = `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 600px; margin: 0 auto; padding: 24px; color: #111827;">
      <h2 style="margin: 0 0 12px 0;">${safeType} — Order ${safeOrder}</h2>
      <p style="font-size: 14px; line-height: 1.6; margin: 0 0 16px 0;">
        <strong>Customer:</strong> ${safeName}<br>
        <strong>Email:</strong> ${safeEmail}<br>
        <strong>Order Reference:</strong> ${safeOrder}<br>
        <strong>Request Type:</strong> ${safeType}<br>
        <strong>Item(s) Affected:</strong> ${safeItem}
      </p>
      <div style="background:#f3f4f6;padding:14px 16px;border-radius:8px;font-size:14px;line-height:1.6;">
        <strong>Customer Details / Notes:</strong><br>${safeReason}
      </div>
      <p style="font-size: 12px; color: #6b7280; margin-top: 16px;">Hit Reply in Gmail to respond directly to ${safeEmail}.</p>
    </div>
  `;

  const customerHtml = `
    <!DOCTYPE html>
    <html>
      <body style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; background-color: #0b0c0e; color: #ffffff; margin: 0; padding: 40px 20px;">
        <div style="max-width: 580px; margin: 0 auto; background-color: #121418; border: 1px solid #282c34; border-radius: 12px; padding: 32px;">
          <div style="text-align: center; padding-bottom: 18px; border-bottom: 1px solid #282c34;">
            <h1 style="font-size: 26px; font-weight: 900; letter-spacing: 2px; color: #ffffff; margin: 0 0 4px 0; text-transform: uppercase;">SWPA MERCH</h1>
            <p style="color: #9ca3af; font-size: 11px; margin: 0; text-transform: uppercase; letter-spacing: 1px;">Customer Support • United Kingdom</p>
          </div>
          <div style="padding: 22px 0;">
            <h2 style="font-size: 20px; color: #ffffff; margin: 0 0 12px 0;">We&apos;ve received your request, ${safeName}</h2>
            <p style="color: #d1d5db; font-size: 14px; line-height: 1.6; margin: 0 0 16px 0;">
              Thank you for getting in touch about order <strong style="color: #ffffff;">${safeOrder}</strong>. Our UK support team has received your <strong style="color: #ffffff;">${safeType}</strong> request and will reply within <strong style="color: #ffffff;">1–2 working days</strong>.
            </p>
            <div style="background-color: #0d0e11; border: 1px solid #23272f; border-radius: 8px; padding: 16px; margin-bottom: 18px; font-size: 13px; color: #d1d5db; line-height: 1.6;">
              <strong style="color: #ffffff;">Summary:</strong><br>
              Order: ${safeOrder}<br>
              Request: ${safeType}<br>
              Item(s): ${safeItem}
            </div>
            <p style="color: #c5c9cf; font-size: 13px; line-height: 1.6; margin: 0;">
              <strong style="color: #ffffff;">Have a photo of a damaged or misprinted item?</strong> Just reply directly to this email with your photo attached so we can sort out a free replacement or refund as quickly as possible.
            </p>
          </div>
          <div style="text-align: center; padding-top: 14px; border-top: 1px solid #282c34; color: #6b7280; font-size: 11px;">
            <p style="margin: 0; text-transform: uppercase; letter-spacing: 1px;">Stand With Steel • swpamerch.uk</p>
          </div>
        </div>
      </body>
    </html>
  `;

  const adminRes = await sendEmailViaResendRest({
    to: ADMIN_ALERT_EMAILS,
    replyTo: params.email,
    subject: `[${params.requestType.toUpperCase()}] Order ${params.orderNumber} — ${params.name}`,
    html: adminHtml,
  });

  // Fire customer acknowledgement without failing the request if customer confirmation has an issue
  try {
    await sendEmailViaResendRest({
      to: [params.email],
      replyTo: 'sales@swpamerch.uk',
      subject: `We've received your ${params.requestType.toLowerCase()} request (${params.orderNumber}) — SWPA Merch`,
      html: customerHtml,
    });
  } catch (err) {
    console.error('[Return Request Customer Ack Error]', err);
  }

  return adminRes;
}
