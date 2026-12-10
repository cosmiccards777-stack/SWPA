import type { Metadata } from 'next';
import { getProductByHandle, isHiddenProduct } from '@/data/products';
import { SITE_URL, absoluteUrl, jsonLd } from '@/lib/site';

interface Props {
  params: { handle: string };
  children: React.ReactNode;
}

function plainText(html: string, max = 160): string {
  const text = String(html || '')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&[a-z#0-9]+;/gi, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  return text.length > max ? `${text.slice(0, max - 1).trimEnd()}…` : text;
}

export function generateMetadata({ params }: { params: { handle: string } }): Metadata {
  const p = getProductByHandle(params.handle);
  if (!p) return {};
  if (isHiddenProduct(p.handle)) {
    return { title: 'SWPA Replacement Order', robots: { index: false, follow: false } };
  }
  const path = `/products/${p.handle}`;
  const title = `${p.title} | Official SWPA Merch`;
  const description = plainText(p.body_html) || `${p.title} – official SWPA merchandise with UK tracked delivery.`;
  const image = absoluteUrl(p.featuredImage);
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: 'website',
      siteName: 'SWPA Merch',
      locale: 'en_GB',
      url: `${SITE_URL}${path}`,
      title,
      description,
      images: [{ url: image, alt: p.title }],
    },
    twitter: { card: 'summary_large_image', title, description, images: [image] },
  };
}

export default function ProductLayout({ params, children }: Props) {
  const p = getProductByHandle(params.handle);
  if (!p) return <>{children}</>;

  const url = `${SITE_URL}/products/${p.handle}`;
  const prices = p.variants.map((v) => parseFloat(v.price)).filter((n) => !isNaN(n) && n > 0);
  const low = prices.length ? Math.min(...prices) : parseFloat(p.startingPrice);
  const high = prices.length ? Math.max(...prices) : low;
  const inStock = p.variants.some((v) => v.available !== false);

  const shippingCost = low >= 60 ? '0.00' : '4.99';
  const baseOffer = {
    '@type': 'Offer',
    url,
    priceCurrency: 'GBP',
    itemCondition: 'https://schema.org/NewCondition',
    availability: inStock ? 'https://schema.org/InStock' : 'https://schema.org/OutOfStock',
    seller: { '@id': `${SITE_URL}/#organization` },
    shippingDetails: {
      '@type': 'OfferShippingDetails',
      shippingRate: { '@type': 'MonetaryAmount', value: shippingCost, currency: 'GBP' },
      shippingDestination: { '@type': 'DefinedRegion', addressCountry: 'GB' },
    },
  };

  const productLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    '@id': `${url}#product`,
    name: p.title,
    description: plainText(p.body_html, 500),
    url,
    image: Array.from(new Set([p.featuredImage, ...(p.images || []).map((i) => i.src)].filter(Boolean)))
      .slice(0, 6)
      .map((src) => absoluteUrl(src)),
    sku: p.variants[0]?.sku || undefined,
    brand: { '@type': 'Brand', name: 'SWPA' },
    category: p.product_type,
    offers:
      low === high
        ? { ...baseOffer, price: low.toFixed(2) }
        : [
            { ...baseOffer, price: low.toFixed(2) },
            { ...baseOffer, price: high.toFixed(2) },
          ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(productLd) }} />
      {children}
    </>
  );
}
