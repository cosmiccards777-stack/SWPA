import Link from 'next/link';
import type { Metadata } from 'next';
import { ArrowUpRight } from 'lucide-react';
import { PRODUCT_SUMMARIES, ProductSummary } from '@/data/product-summaries';
import { HOME_FAQS } from '@/data/faqs';
import { VERIFIED_GOOGLE_REVIEWS, VERIFIED_GOOGLE_STATS } from '@/data/reviews';
import ProductCard from '@/components/ProductCard';
import GoogleReviewsSection from '@/components/GoogleReviewsSection';
import { SITE_URL, OG_IMAGE, jsonLd } from '@/lib/site';

export const metadata: Metadata = {
  alternates: { canonical: '/' },
  openGraph: {
    url: SITE_URL,
    type: 'website',
    siteName: 'SWPA Merch',
    locale: 'en_GB',
    title: 'SWPA Merch | Official Store | South West Patriots Alliance',
    description:
      'Official UK-printed SWPA hoodies, tees and supporters gear. Tracked UK & USA delivery.',
    images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: 'Official SWPA Merch UK Store' }],
  },
};

const EDITORIAL_SPLIT = [
  {
    slug: 'mens',
    label: "Men's",
    handle: 'awdis-college-hoodie-black-night-patrol-hoodie-mens',
    alt: "Men's Night Patrol Hoodie",
  },
  {
    slug: 'womens',
    label: "Women's",
    handle: 'awdis-college-hoodie-7691-7691',
    alt: "Women's Lioness Crest Hoodie",
  },
];

const CATEGORIES = [
  { slug: 'hoodies', label: 'Hoodies' },
  { slug: 'tees', label: 'Tees' },
  { slug: 'bottoms', label: 'Bottoms' },
  { slug: 'kids', label: 'Kids' },
  { slug: 'accessories', label: 'Accessories' },
];

const FEATURED_HANDLES = [
  'swpa-printed-zip-up-hoodie',
  'defund-bbc-hoodie',
  'original-swpa-night-patrol-hoodie',
  'swpa-heavyweight-440gsm-hoodie',
];

export default function HomePage() {
  const byHandle = (handle: string) => PRODUCT_SUMMARIES.find((p) => p.handle === handle);
  const featured = FEATURED_HANDLES.map(byHandle).filter((p): p is ProductSummary => Boolean(p));

  const homeJsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'ClothingStore',
        '@id': `${SITE_URL}/#store`,
        name: 'SWPA Merch',
        alternateName: 'South West Patriots Alliance Official Store',
        url: SITE_URL,
        image: OG_IMAGE,
        email: 'sales@swpamerch.uk',
        priceRange: '£4.99 - £62.99',
        areaServed: ['GB', 'US'],
        aggregateRating: {
          '@type': 'AggregateRating',
          ratingValue: VERIFIED_GOOGLE_STATS.rating.toFixed(1),
          reviewCount: VERIFIED_GOOGLE_STATS.userRatingCount,
          bestRating: 5,
          worstRating: 1,
        },
        review: VERIFIED_GOOGLE_REVIEWS.map((r) => ({
          '@type': 'Review',
          author: { '@type': 'Person', name: r.authorName },
          reviewRating: { '@type': 'Rating', ratingValue: r.rating, bestRating: 5 },
          reviewBody: r.text,
        })),
      },
      {
        '@type': 'ItemList',
        name: 'Featured Official SWPA Merch',
        numberOfItems: featured.length,
        itemListElement: featured.map((p, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          url: `${SITE_URL}/products/${p.handle}`,
          name: p.title,
        })),
      },
      {
        '@type': 'FAQPage',
        mainEntity: HOME_FAQS.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
      },
    ],
  };

  return (
    <div className="space-y-14 sm:space-y-20 pb-12">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(homeJsonLd) }} />

      {/* Minimalist Editorial Hero */}
      <section className="!mt-0 border-b border-white/10 bg-[#07080a] pt-10 pb-12 sm:pt-16 sm:pb-20 px-4">
        <div className="max-w-4xl mx-auto text-center space-y-5">
          <img
            src="/images/products/swpa-crest.webp"
            alt="SWPA Crest"
            width={100}
            height={100}
            loading="eager"
            fetchPriority="high"
            className="w-20 h-20 sm:w-[100px] sm:h-[100px] mx-auto rounded-lg object-cover bg-black border border-white/15"
          />

          <h1 className="text-4xl sm:text-6xl font-normal text-white uppercase tracking-[0.06em] font-bebas leading-[1.02] max-w-3xl mx-auto">
            Official SWPA Merch — South West Patriots Alliance UK Store
          </h1>

          <div className="pt-2 flex items-center justify-center gap-3">
            <Link
              href="/collections/all"
              className="inline-flex items-center justify-center min-h-[46px] px-8 py-2.5 rounded-md bg-white hover:bg-gray-200 text-black font-sans text-xs font-bold uppercase tracking-[0.14em] transition-colors"
            >
              Shop All
            </Link>
            <Link
              href="/collections/hoodies"
              className="inline-flex items-center justify-center min-h-[46px] px-8 py-2.5 rounded-md border border-white/20 hover:border-white text-white font-sans text-xs font-bold uppercase tracking-[0.14em] transition-colors"
            >
              Hoodies
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Gallery (4 curated studio cards) */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex items-end justify-between border-b border-white/10 pb-3.5">
          <h2 className="text-2xl sm:text-3xl font-normal text-white uppercase font-bebas tracking-wider leading-none">
            Featured
          </h2>
          <Link
            href="/collections/all"
            className="inline-flex items-center gap-1 text-[11px] font-medium uppercase tracking-[0.12em] text-[#c5c9cf] hover:text-white transition-colors font-sans"
          >
            <span>View All</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-7">
          {featured.map((product, idx) => (
            <ProductCard key={product.id} product={product} priority={idx < 2} />
          ))}
        </div>
      </section>

      {/* Clean Editorial Collections */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 lg:gap-7">
          {EDITORIAL_SPLIT.map((item) => {
            const img = byHandle(item.handle)?.featuredImage;
            return (
              <Link
                key={item.slug}
                href={`/collections/${item.slug}`}
                className="group rounded-lg overflow-hidden border border-white/15 hover:border-white/40 bg-[#121419] transition-colors flex flex-col"
              >
                <div className="aspect-[5/4] w-full bg-[#f1f2f4] p-4 sm:p-5 flex items-center justify-center overflow-hidden">
                  {img && (
                    <img
                      src={img}
                      alt={item.alt}
                      width={520}
                      height={416}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-contain mix-blend-multiply group-hover:scale-[1.03] transition-transform duration-300"
                    />
                  )}
                </div>
                <div className="px-5 py-4 border-t border-white/10 flex items-center justify-between">
                  <span className="text-2xl sm:text-3xl font-normal text-white uppercase font-bebas tracking-wider leading-none">
                    {item.label}
                  </span>
                  <ArrowUpRight className="w-4 h-4 text-[#9ca3af] group-hover:text-white transition-colors" />
                </div>
              </Link>
            );
          })}
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 sm:gap-4">
          {CATEGORIES.map((c) => (
            <Link
              key={c.slug}
              href={`/collections/${c.slug}`}
              className="group rounded-lg border border-white/15 hover:border-white/40 bg-[#121419] px-4 py-4 flex items-center justify-between transition-colors"
            >
              <span className="text-lg sm:text-xl font-normal text-white uppercase font-bebas tracking-wider leading-none">
                {c.label}
              </span>
              <ArrowUpRight className="w-3.5 h-3.5 text-[#9ca3af] group-hover:text-white transition-colors" />
            </Link>
          ))}
        </div>
      </section>

      {/* Clean Minimalist Google Reviews */}
      <GoogleReviewsSection />
    </div>
  );
}
