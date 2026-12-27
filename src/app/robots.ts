import type { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  const disallow = ['/api/', '/checkout', '/cart', '/order-success'];
  return {
    rules: [
      { userAgent: 'GPTBot', allow: '/', disallow },
      { userAgent: 'ChatGPT-User', allow: '/', disallow },
      { userAgent: 'OAI-SearchBot', allow: '/', disallow },
      { userAgent: 'ClaudeBot', allow: '/', disallow },
      { userAgent: 'PerplexityBot', allow: '/', disallow },
      { userAgent: 'Google-Extended', allow: '/', disallow },
      { userAgent: 'Applebot-Extended', allow: '/', disallow },
      { userAgent: 'Bingbot', allow: '/', disallow },
      { userAgent: '*', allow: '/', disallow },
    ],
    sitemap: 'https://swpamerch.uk/sitemap.xml',
  };
}
