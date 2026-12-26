const ipHits = new Map<string, { count: number; resetAt: number }>();

const SPAM_PHRASES = [
  'seo agency',
  'marketing agency',
  'boost your sales',
  'increase your sales',
  'rank #1',
  'first page of google',
  'guest post',
  'link building',
  'backlink',
  'klaviyo',
  'shopify expert',
  'tiktok shop',
  'web redesign',
  'virtual assistant',
  'lead generation',
  'cold email',
  'crypto',
  'forex',
  'casino',
  'telegram @',
  'whatsapp +',
];

export function checkFormSpam(req: Request, body: Record<string, unknown>, textToScan: string): {
  blocked: boolean;
  reason?: string;
} {
  // 1. Honeypot trap
  const hp = String(body?.companyWebsite ?? body?.website_hp ?? body?.companyTrap ?? body?.fax ?? '').trim();
  if (hp.length > 0) return { blocked: true, reason: 'honeypot' };

  // 2. Same-origin check (stops direct script/curl bot POSTs from outside the site)
  const origin = (req.headers.get('origin') || req.headers.get('referer') || '').toLowerCase();
  if (origin && !origin.includes('swpamerch.uk') && !origin.includes('.pages.dev') && !origin.includes('localhost')) {
    return { blocked: true, reason: 'bad_origin' };
  }

  // 3. Per-IP burst throttle (max 4 submissions per 10 mins per isolate)
  const ip = req.headers.get('cf-connecting-ip') || req.headers.get('x-forwarded-for') || 'unknown';
  const now = Date.now();
  const entry = ipHits.get(ip);
  if (entry && entry.resetAt > now) {
    entry.count += 1;
    if (entry.count > 4) return { blocked: true, reason: 'rate_limit' };
  } else {
    ipHits.set(ip, { count: 1, resetAt: now + 10 * 60 * 1000 });
  }

  // 4. AI sales-bot / link-spam content check
  const lower = textToScan.toLowerCase();
  if (SPAM_PHRASES.some((p) => lower.includes(p))) {
    return { blocked: true, reason: 'spam_phrase' };
  }
  const urlMatches = lower.match(/https?:\/\/|www\./g) || [];
  if (urlMatches.length >= 2) {
    return { blocked: true, reason: 'multi_url' };
  }

  return { blocked: false };
}
