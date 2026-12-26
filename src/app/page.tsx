import Link from 'next/link';
import type { Metadata } from 'next';
import {
  Star,
  Truck,
  ShieldCheck,
  CreditCard,
  ArrowRight,
  Users,
  PoundSterling,
  Sparkles,
  CheckCircle2,
  Printer,
  PackageCheck,
} from 'lucide-react';
import { PRODUCT_SUMMARIES, ProductSummary } from '@/data/product-summaries';
import { HOME_FAQS } from '@/data/faqs';
import { VERIFIED_GOOGLE_REVIEWS, VERIFIED_GOOGLE_STATS } from '@/data/reviews';
import ProductCard from '@/components/ProductCard';
import GoogleReviewsSection from '@/components/GoogleReviewsSection';
import {
  DropCapsulesSection,
  BundlesStrip,
  RecentlyViewedStrip,
  HomeQuickActionsRow,
  HomeFaqAccordion,
} from '@/components/HomeInteractiveSections';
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
      'Official heavyweight UK-printed hoodies, tees & supporter gear (XS–5XL). 5.0★ Google rated, tracked UK & USA delivery, Free UK delivery over £60.',
    images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: 'Official SWPA Merch UK Store' }],
  },
};

const CARD_BG =
  'linear-gradient(135deg, rgba(200,16,46,.08), transparent 38%), linear-gradient(315deg, rgba(17,63,136,.15), transparent 44%), #101216';

const QUICK_PILLS = [
  { label: 'Best Sellers', href: '#featured' },
  { label: 'Hoodies', href: '/collections/hoodies' },
  { label: 'Tees & Polos', href: '/collections/tees' },
  { label: "Men's", href: '/collections/mens' },
  { label: "Women's", href: '/collections/womens' },
  { label: 'Kids & Baby', href: '/collections/kids' },
  { label: 'Joggers & Cargo', href: '/collections/bottoms' },
  { label: 'Accessories', href: '/collections/accessories' },
];

const GENDER_CARDS = [
  {
    slug: 'mens',
    title: "MEN'S & UNISEX",
    sub: 'Heavyweight 280gsm & 440gsm hoodies, tees, polos & stretch cargos (XS–5XL)',
    handle: 'awdis-college-hoodie-black-night-patrol-hoodie-mens',
    alt: "SWPA Men's Black Night Patrol Heavyweight Pullover Hoodie",
  },
  {
    slug: 'womens',
    title: "WOMEN'S LIONESS",
    sub: "Women's-fit Lioness hoodies in Black, Pink & Lavender, fitted tees & cargos",
    handle: 'awdis-college-hoodie-7691-7691',
    alt: "SWPA Women's Lioness Crest Hoodie in Candyfloss Pink and Black",
  },
];

const CATEGORY_CARDS = [
  { slug: 'hoodies', title: 'HOODIES', sub: '280gsm & 440gsm UK-printed hoodies (XS–5XL)' },
  { slug: 'tees', title: 'TEES & POLOS', sub: '180gsm ringspun crest tees & heavyweight polos' },
  { slug: 'bottoms', title: 'JOGGERS & CARGO', sub: 'Printed leg joggers & 4-way stretch cargos' },
  { slug: 'kids', title: 'KIDS & BABY', sub: 'Zero-VAT hoodies, sweats, tees & organic bodysuits' },
  { slug: 'accessories', title: 'ACCESSORIES', sub: 'Pitch-black snoods, car stickers, mugs & keyrings' },
];

/** Ordered by real GSC clicks & UK conversion winners (mixed brands upfront, not 6 identical SKUs) */
const FEATURED_HANDLES = [
  'swpa-printed-zip-up-hoodie',
  'swpa-classic-t-shirt',
  'defund-bbc-t-shirt',
  'defund-bbc-hoodie',
  'original-swpa-night-patrol-hoodie',
  'swpa-heavyweight-440gsm-hoodie',
  'awdis-college-hoodie-7691-7691',
  'swpa-snood',
];

/** Zero-impression accessories & gifts under £25 for mobile AOV + homepage PageRank */
const ACCESSORY_SPOTLIGHT_HANDLES = [
  'swpa-weatherproof-car-sticker-3-4in',
  'swpa-stop-the-boats-rectangular-car-sticker',
  'swpa-bottle-opener-keyring',
  'swpa-classic-crest-mug',
  'defund-bbc-mug',
  'swpa-snood',
  'swpa-stainless-travel-mug',
  'swpa-baby-bodysuit',
];

export default function HomePage() {
  const byHandle = (handle: string) => PRODUCT_SUMMARIES.find((p) => p.handle === handle);

  const featured = FEATURED_HANDLES.map(byHandle).filter((p): p is ProductSummary => Boolean(p));
  const accessories = ACCESSORY_SPOTLIGHT_HANDLES.map(byHandle).filter(
    (p): p is ProductSummary => Boolean(p)
  );

  const heroItems = [
    byHandle('swpa-heavyweight-440gsm-hoodie'),
    byHandle('defund-bbc-hoodie'),
    byHandle('original-swpa-night-patrol-hoodie'),
  ].filter((p): p is ProductSummary => Boolean(p));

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
    <div className="space-y-12 sm:space-y-14 pb-16">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(homeJsonLd) }} />

      {/* 1. MOBILE-FIRST APPAREL HERO (Real Hoodies + 5.0★ Proof + High-Contrast CTA Above the Fold) */}
      <section className="!mt-0 relative overflow-hidden border-b border-white/10 bg-gradient-to-b from-[#06070a] via-[#0c0f15] to-[#060709] pt-5 pb-7 sm:pt-10 sm:pb-12">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[780px] h-[420px] bg-[#113f88]/20 blur-[130px] pointer-events-none rounded-full" />

        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
            {/* Left Copy & CTAs */}
            <div className="lg:col-span-7 space-y-4 text-center lg:text-left">
              {/* Brand Emblem + 5.0★ Google Rating Pill */}
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2.5">
                <div className="inline-flex items-center gap-2 rounded-full bg-[#14171f] border border-white/15 px-3 py-1">
                  <img
                    src="/images/products/swpa-crest.webp"
                    alt="South West Patriots Alliance official crest"
                    width={22}
                    height={22}
                    loading="eager"
                    className="w-5 h-5 rounded-full object-cover bg-black"
                  />
                  <span className="text-[10px] sm:text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#e5e7eb] font-sans">
                    Official UK Store
                  </span>
                </div>

                <a
                  href="#google-reviews"
                  className="inline-flex items-center gap-1.5 rounded-full bg-emerald-950/50 border border-emerald-500/35 px-3 py-1 text-[11px] font-bold text-emerald-200 hover:border-emerald-400 transition-colors font-sans"
                >
                  <span className="flex items-center gap-0.5 text-[#fbbc04]" aria-hidden="true">
                    <Star className="w-3 h-3 fill-[#fbbc04]" />
                    <Star className="w-3 h-3 fill-[#fbbc04]" />
                    <Star className="w-3 h-3 fill-[#fbbc04]" />
                    <Star className="w-3 h-3 fill-[#fbbc04]" />
                    <Star className="w-3 h-3 fill-[#fbbc04]" />
                  </span>
                  <span>
                    {VERIFIED_GOOGLE_STATS.rating.toFixed(1)}/5 Google ({VERIFIED_GOOGLE_STATS.userRatingCount})
                  </span>
                </a>
              </div>

              <h1 className="text-3xl sm:text-5xl lg:text-[54px] font-normal text-white uppercase tracking-wider font-bebas leading-[1.06]">
                Official SWPA Merch — South West Patriots Alliance UK Store
              </h1>

              <p className="text-xs sm:text-base text-[#d1d5db] font-sans max-w-xl mx-auto lg:mx-0 leading-relaxed">
                Heavyweight <strong className="text-white">280gsm &amp; 440gsm</strong> UK-printed hoodies, crest tees, joggers &amp; supporter gear in sizes <strong className="text-white">XS–5XL</strong>. Tracked UK &amp; USA delivery — <strong className="text-emerald-400">FREE UK delivery over £60</strong>.
              </p>

              {/* High-Contrast Primary & Secondary CTAs */}
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2.5 pt-1">
                <Link
                  href="/collections/hoodies"
                  className="inline-flex items-center justify-center gap-2 min-h-[48px] px-7 py-3 rounded-lg bg-[#c8102e] hover:bg-[#a60d26] text-white font-sans text-xs sm:text-sm font-black tracking-[0.08em] uppercase transition-all shadow-lg shadow-[#c8102e]/25"
                >
                  <span>Shop Heavyweight Hoodies</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/collections/all"
                  className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3 rounded-lg bg-white hover:bg-gray-200 text-black font-sans text-xs sm:text-sm font-black tracking-[0.08em] uppercase transition-all"
                >
                  <span>Shop All {PRODUCT_SUMMARIES.length} Items</span>
                </Link>
              </div>

              {/* Micro-Trust + Visible Payment Methods Row */}
              <div className="pt-2 space-y-2.5">
                <div className="flex flex-wrap items-center justify-center lg:justify-start gap-x-4 gap-y-1.5 text-[11px] font-semibold text-[#c5c9cf] font-sans">
                  <span className="inline-flex items-center gap-1.5">
                    <Truck className="w-3.5 h-3.5 text-emerald-400" />
                    <span>Free UK Delivery £60+</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                    <span>30-Day UK Returns</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <CreditCard className="w-3.5 h-3.5 text-white" />
                    <span>No Account Needed</span>
                  </span>
                </div>

                <div className="flex flex-wrap items-center justify-center lg:justify-start gap-1.5 text-[9px] font-black uppercase tracking-wider font-sans">
                  <span className="px-2 py-0.5 rounded bg-white text-[#1a1f71]">VISA</span>
                  <span className="px-2 py-0.5 rounded bg-white text-[#eb001b]">Mastercard</span>
                  <span className="px-2 py-0.5 rounded bg-white text-[#016fd0]">AMEX</span>
                  <span className="px-2 py-0.5 rounded bg-white text-black">Apple Pay</span>
                  <span className="px-2 py-0.5 rounded bg-white text-black">Google Pay</span>
                </div>
              </div>
            </div>

            {/* Right Visual Showcase: 3 Flagship Hoodies Visible Immediately Above the Fold */}
            <div className="lg:col-span-5">
              <div className="grid grid-cols-3 gap-2 sm:gap-3">
                {heroItems.map((item, idx) => (
                  <Link
                    key={item.id}
                    href={`/products/${item.handle}`}
                    className={`group relative rounded-xl bg-[#101319] border ${
                      idx === 0 ? 'border-[#c8102e]/60' : 'border-white/15'
                    } hover:border-white/60 p-2 sm:p-2.5 flex flex-col justify-between transition-all shadow-xl overflow-hidden`}
                  >
                    <div className="aspect-[4/5] w-full rounded-lg bg-[#08090c] p-1.5 flex items-center justify-center overflow-hidden">
                      <img
                        src={item.featuredImage}
                        alt={`${item.title} — Official SWPA Merch`}
                        width={260}
                        height={325}
                        loading="eager"
                        fetchPriority={idx === 0 ? 'high' : 'auto'}
                        decoding="async"
                        className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <div className="pt-2 text-left font-sans">
                      <p className="text-[10px] sm:text-[11px] font-bold text-white line-clamp-1 leading-tight">
                        {item.title.replace(/^Original\s+/i, '').replace(/^SWPA\s+/i, '')}
                      </p>
                      <div className="flex items-center justify-between gap-1 mt-0.5">
                        <span className="text-xs sm:text-sm font-black text-emerald-400">£{item.startingPrice}</span>
                        {item.freeUkDelivery && (
                          <span className="hidden sm:inline text-[9px] font-extrabold uppercase text-amber-300">
                            Free UK
                          </span>
                        )}
                      </div>
                    </div>
                  </Link>
                ))}
              </div>

              {/* Dover 400 Exclusive Drop Teaser Pill */}
              <div className="mt-3 rounded-lg bg-[#140d10] border border-[#c8102e]/40 px-3 py-2 flex items-center justify-between gap-2 text-[11px] font-sans">
                <span className="text-[#f3f4f6] truncate">
                  <strong className="text-[#ff6b81]">Dover 400 Attendee?</strong> Unlock your exclusive hoodie
                </span>
                <Link
                  href="/products/swpa-dover-400-exclusive-hoodie"
                  className="text-white hover:text-[#ff6b81] font-extrabold uppercase tracking-wider whitespace-nowrap shrink-0 underline underline-offset-2"
                >
                  Open Gate →
                </Link>
              </div>
            </div>
          </div>

          {/* Mobile Thumb-Zone Quick Category Pill Strip */}
          <div className="mt-5 pt-4 border-t border-white/10 flex gap-2 overflow-x-auto pb-1 -mx-4 px-4 sm:mx-0 sm:px-0">
            {QUICK_PILLS.map((pill) => (
              <Link
                key={pill.label}
                href={pill.href}
                className="min-h-[38px] inline-flex items-center px-3.5 py-1.5 rounded-full bg-[#13161e] hover:bg-white hover:text-black border border-white/15 text-[11px] font-extrabold uppercase tracking-wider text-[#e5e7eb] whitespace-nowrap transition-colors font-sans"
              >
                {pill.label}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 2. FEATURED BEST SELLERS (Ordered by Real GSC Click & Conversion Winners) */}
      <section id="featured" className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-24">
        <div className="flex flex-wrap items-end justify-between gap-3 pb-4 border-b border-white/10 mb-6">
          <div>
            <p className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-amber-300 font-sans">
              Most Popular UK Gear
            </p>
            <h2 className="text-3xl sm:text-4xl font-normal text-white uppercase font-bebas tracking-wider leading-none mt-1">
              Featured Best Sellers
            </h2>
          </div>
          <Link
            href="/collections/all"
            className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#d1d5db] hover:text-white font-sans whitespace-nowrap"
          >
            <span>View all {PRODUCT_SUMMARIES.length} products</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
          {featured.map((product, idx) => (
            <ProductCard key={product.id} product={product} priority={idx < 2} />
          ))}
        </div>
      </section>

      {/* 3. AUTOMATIC BUNDLES & MULTI-BUY DEALS STRIP */}
      <BundlesStrip />

      {/* 4. SHOP THE DROP INTERACTIVE CAPSULES */}
      <DropCapsulesSection />

      {/* 5. RECENTLY VIEWED (Returning Mobile Visitors) */}
      <RecentlyViewedStrip />

      {/* 6. SHOP BY CATEGORY (Including Women's Lioness + Zero-VAT Kids & Baby!) */}
      <section id="categories" className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-24">
        <div className="text-center mb-6">
          <p className="text-[11px] font-extrabold tracking-[0.22em] text-[#aeb5bf] uppercase font-sans">
            Shop By Range
          </p>
          <h2 className="text-3xl sm:text-4xl font-normal text-white uppercase font-bebas tracking-wider mt-1">
            Official SWPA Collections
          </h2>
        </div>

        {/* Men's / Women's Lioness Split */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
          {GENDER_CARDS.map((c) => {
            const img = byHandle(c.handle)?.featuredImage;
            return (
              <Link
                key={c.slug}
                href={`/collections/${c.slug}`}
                className="group relative min-h-[220px] sm:min-h-[280px] rounded-xl border border-white/15 hover:border-white/55 transition-all overflow-hidden shadow-lg flex items-end"
                style={{ background: CARD_BG }}
              >
                <div className="swpa-patriot-card-top absolute top-0 left-0 right-0 z-10" style={{ height: '6px' }} />
                {img && (
                  <img
                    src={img}
                    alt={c.alt}
                    width={320}
                    height={320}
                    loading="lazy"
                    decoding="async"
                    className="absolute right-0 bottom-0 h-full w-[46%] sm:w-[52%] object-contain p-3 sm:p-5 opacity-95 group-hover:scale-105 transition-transform duration-300 pointer-events-none"
                  />
                )}
                <div className="relative z-10 max-w-[60%] sm:max-w-[56%] p-5 sm:p-6">
                  <h3 className="text-3xl sm:text-5xl font-normal text-white uppercase font-bebas tracking-wider leading-none">
                    {c.title}
                  </h3>
                  <p className="text-xs text-[#d1d5db] mt-2 font-sans leading-snug">{c.sub}</p>
                  <span className="inline-flex items-center gap-1 mt-3 sm:mt-4 text-[11px] font-extrabold uppercase tracking-wider text-white border-b-2 border-[#c8102e] pb-0.5 font-sans">
                    <span>Shop now</span>
                    <ArrowRight className="w-3 h-3" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>

        {/* 5 Product Categories Including Zero-VAT Kids & Baby */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4">
          {CATEGORY_CARDS.map((c) => (
            <Link
              key={c.slug}
              href={`/collections/${c.slug}`}
              className="group relative text-left min-h-[145px] sm:min-h-[165px] p-4 sm:p-5 rounded-xl border border-white/15 hover:border-white/55 hover:-translate-y-0.5 transition-all overflow-hidden shadow-lg flex flex-col justify-end"
              style={{ background: CARD_BG }}
            >
              <div className="swpa-patriot-card-top absolute top-0 left-0 right-0" style={{ height: '5px' }} />
              <h3 className="text-2xl sm:text-3xl font-normal text-white uppercase font-bebas tracking-wider leading-none">
                {c.title}
              </h3>
              <p className="text-[11px] sm:text-xs text-[#c5c9cf] mt-1.5 font-sans leading-snug">{c.sub}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* 7. STOCKING FILLERS & ZERO-IMPRESSION ACCESSORIES SPOTLIGHT */}
      <section className="bg-[#0a0c10] border-y border-white/10 py-10 sm:py-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-emerald-400 font-sans">
                From £4.99 • Add With 1 Tap
              </p>
              <h2 className="text-3xl sm:text-4xl font-normal text-white uppercase font-bebas tracking-wider leading-none mt-1">
                Car Stickers, Mugs, Snoods &amp; Supporter Gifts
              </h2>
            </div>
            <Link
              href="/collections/accessories"
              className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#d1d5db] hover:text-white font-sans whitespace-nowrap"
            >
              <span>Shop all accessories</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
            {accessories.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* 8. VERIFIED GOOGLE REVIEWS + UK/USA MILESTONES BAR */}
      <div id="google-reviews" className="scroll-mt-24 space-y-6">
        <GoogleReviewsSection />

        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 text-center font-sans">
            <div className="rounded-xl bg-[#0e1015] border border-white/10 p-4">
              <div className="text-2xl sm:text-3xl font-bebas text-white tracking-wider">5.0 ★</div>
              <div className="text-[11px] text-[#c5c9cf] font-semibold">Verified Google Rating</div>
            </div>
            <div className="rounded-xl bg-[#0e1015] border border-white/10 p-4">
              <div className="text-2xl sm:text-3xl font-bebas text-white tracking-wider">XS – 5XL</div>
              <div className="text-[11px] text-[#c5c9cf] font-semibold">Inclusive UK Fit + Zero-VAT Kids</div>
            </div>
            <div className="rounded-xl bg-[#0e1015] border border-white/10 p-4">
              <div className="text-2xl sm:text-3xl font-bebas text-emerald-400 tracking-wider">UK &amp; USA</div>
              <div className="text-[11px] text-[#c5c9cf] font-semibold">Tracked Delivery Worldwide</div>
            </div>
            <div className="rounded-xl bg-[#0e1015] border border-white/10 p-4">
              <div className="text-2xl sm:text-3xl font-bebas text-white tracking-wider">30 DAYS</div>
              <div className="text-[11px] text-[#c5c9cf] font-semibold">No-Fuss Returns &amp; Exchanges</div>
            </div>
          </div>
        </div>
      </div>

      {/* 9. WHY BUY OFFICIAL SWPA MERCH + 3-STEP UK PRINT-TO-DISPATCH TIMELINE */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="rounded-2xl border border-white/15 bg-gradient-to-br from-[#10131a] via-[#0c0e13] to-[#111216] p-6 sm:p-10 space-y-6">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <p className="text-xs font-extrabold text-emerald-400 uppercase tracking-[0.2em] font-sans">
              Stand With Steel • Official Merchandise
            </p>
            <h2 className="text-3xl sm:text-5xl font-normal text-white uppercase font-bebas tracking-wider leading-none">
              Why Buy Official SWPA Merch?
            </h2>
            <p className="text-xs sm:text-sm text-[#d1d5db] font-sans leading-relaxed">
              Every official SWPA garment is printed to order in the UK on heavy <strong className="text-white">280gsm &amp; 440gsm</strong> cotton-rich fleece and <strong className="text-white">180gsm ringspun cotton</strong> — never thin drop-shipped knockoffs. Backed by tracked Royal Mail UK &amp; USA delivery, 60-second guest Stripe checkout, and 30-day £0-restocking-fee returns.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs font-sans">
            <div className="rounded-xl bg-[#0a0c10] border border-white/10 p-5 space-y-2">
              <Printer className="w-5 h-5 text-[#ff6b81]" />
              <h3 className="text-xl font-bebas uppercase text-white tracking-wider">1. Printed To Order In The UK</h3>
              <p className="text-[#c5c9cf] leading-relaxed">
                High-definition DTG &amp; DTF front-and-back prints engineered to hold deep black tones and crisp crest detail wash after wash.
              </p>
            </div>
            <div className="rounded-xl bg-[#0a0c10] border border-white/10 p-5 space-y-2">
              <PackageCheck className="w-5 h-5 text-amber-300" />
              <h3 className="text-xl font-bebas uppercase text-white tracking-wider">2. Quality Checked &amp; Packed</h3>
              <p className="text-[#c5c9cf] leading-relaxed">
                Every hoodie, tee, mug, and sticker is inspected before dispatch — with free replacements if anything ever arrives damaged.
              </p>
            </div>
            <div className="rounded-xl bg-[#0a0c10] border border-white/10 p-5 space-y-2">
              <CheckCircle2 className="w-5 h-5 text-emerald-400" />
              <h3 className="text-xl font-bebas uppercase text-white tracking-wider">3. Tracked To Your Door</h3>
              <p className="text-[#c5c9cf] leading-relaxed">
                Royal Mail Tracked UK dispatch (Free over £60) plus tracked UK-to-USA delivery. Direct UK support within 24 hours at sales@swpamerch.uk.
              </p>
            </div>
          </div>

          <HomeQuickActionsRow />
        </div>
      </section>

      {/* 10. BULK ORDERS & AMBASSADOR PROGRAMME DUAL CALLOUTS */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 font-sans">
          <Link
            href="/bulk-orders"
            className="group rounded-xl bg-[#111318] border border-white/15 hover:border-emerald-400/60 p-6 flex items-start gap-4 transition-colors"
          >
            <div className="w-11 h-11 rounded-xl bg-emerald-500/15 border border-emerald-500/35 flex items-center justify-center shrink-0">
              <Users className="w-5 h-5 text-emerald-400" />
            </div>
            <div className="space-y-1.5">
              <span className="text-[10px] font-black uppercase tracking-widest text-emerald-400">
                Local Branches, Rallies &amp; Events
              </span>
              <h2 className="text-2xl sm:text-3xl font-bebas uppercase text-white tracking-wider leading-none">
                Group &amp; Bulk Orders (10+ Items)
              </h2>
              <p className="text-xs text-[#c5c9cf] leading-relaxed">
                Need 10+ hoodies, tees, snoods or car stickers? Get tiered group pricing and a 24-hour quote directly from our UK team.
              </p>
              <span className="inline-flex items-center gap-1 text-xs font-extrabold uppercase tracking-wider text-white pt-1 group-hover:text-emerald-300">
                <span>Request Bulk Quote</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </div>
          </Link>

          <Link
            href="/ambassadors"
            className="group rounded-xl bg-[#111318] border border-white/15 hover:border-amber-400/60 p-6 flex items-start gap-4 transition-colors"
          >
            <div className="w-11 h-11 rounded-xl bg-amber-500/15 border border-amber-500/35 flex items-center justify-center shrink-0">
              <PoundSterling className="w-5 h-5 text-amber-300" />
            </div>
            <div className="space-y-1.5">
              <span className="text-[10px] font-black uppercase tracking-widest text-amber-300">
                TikTok • X • Facebook • Community Organisers
              </span>
              <h2 className="text-2xl sm:text-3xl font-bebas uppercase text-white tracking-wider leading-none">
                SWPA Ambassador Programme — Earn 10%
              </h2>
              <p className="text-xs text-[#c5c9cf] leading-relaxed">
                Share your tracked SWPA Merch link in your bio or supporter group and earn 10% cash commission paid monthly via PayPal or UK Bank Transfer.
              </p>
              <span className="inline-flex items-center gap-1 text-xs font-extrabold uppercase tracking-wider text-white pt-1 group-hover:text-amber-300">
                <span>Apply In 60 Seconds</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </div>
          </Link>
        </div>
      </section>

      {/* 11. SIZING, DELIVERY & RETURNS FAQ ACCORDION */}
      <HomeFaqAccordion />

      {/* 12. UK SEMANTIC BRAND & COLLECTION SEO SUMMARY */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-xl bg-[#0b0d12] border border-white/10 p-5 sm:p-6 space-y-2 text-xs text-[#aeb5bf] font-sans leading-relaxed">
          <h2 className="text-xl font-bebas uppercase text-white tracking-wider flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-[#ff6b81]" />
            <span>Official South West Patriots Alliance UK Apparel &amp; Supporters Store</span>
          </h2>
          <p>
            SWPA Merch is the official online store for <strong className="text-[#e5e7eb]">South West Patriots Alliance</strong> clothing, heavyweight UK hoodies, slogan t-shirts, joggers, stretch cargo trousers, and everyday supporters gear. Popular picks include our{' '}
            <Link href="/products/swpa-printed-zip-up-hoodie" className="text-white underline underline-offset-2 hover:text-[#ff6b81]">
              SWPA Printed Zip-Up Hoodie
            </Link>
            ,{' '}
            <Link href="/products/defund-bbc-t-shirt" className="text-white underline underline-offset-2 hover:text-[#ff6b81]">
              Defund The BBC T-Shirt
            </Link>
            ,{' '}
            <Link href="/products/swpa-heavyweight-440gsm-hoodie" className="text-white underline underline-offset-2 hover:text-[#ff6b81]">
              440gsm Ultra-Heavyweight Winter Hoodie
            </Link>
            ,{' '}
            <Link href="/products/swpa-stop-the-boats-rectangular-car-sticker" className="text-white underline underline-offset-2 hover:text-[#ff6b81]">
              Stop The Boats Weatherproof Car Stickers
            </Link>
            , and pitch-black{' '}
            <Link href="/products/swpa-snood" className="text-white underline underline-offset-2 hover:text-[#ff6b81]">
              SWPA Snood
            </Link>
            . Every item is printed in the UK with fast tracked Royal Mail delivery and free UK shipping on orders over £60.
          </p>
        </div>
      </section>
    </div>
  );
}
