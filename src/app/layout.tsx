import type { Metadata, Viewport } from 'next';
import Script from 'next/script';
import { Inter, Bebas_Neue, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import { CartProvider } from '@/context/CartContext';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import CartDrawer from '@/components/CartDrawer';
import VipSignup from '@/components/VipSignup';
import ReferralCapture from '@/components/ReferralCapture';
import StorefrontOverlays from '@/components/StorefrontOverlays';
import { SITE_URL, OG_IMAGE, jsonLd } from '@/lib/site';

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800', '900'],
  variable: '--font-inter',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '600'],
  variable: '--font-mono',
  display: 'swap',
});

const bebasNeue = Bebas_Neue({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-bebas',
  display: 'swap',
});

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: 'SWPA Merch | Official Store | South West Patriots Alliance',
  description:
    'Official high-grade apparel, Night Patrol hoodies, and supporters gear. Direct UK tracked fulfillment and secure card checkout.',
  openGraph: {
    type: 'website',
    siteName: 'SWPA Merch',
    locale: 'en_GB',
    title: 'SWPA Merch | Official Store | South West Patriots Alliance',
    description:
      'Official Night Patrol hoodies, tees and supporters gear. UK tracked delivery and secure card checkout.',
    images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: 'SWPA Merch – Official South West Patriots Alliance UK Store' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'SWPA Merch | Official Store',
    description: 'Official Night Patrol hoodies, tees and supporters gear.',
    images: [OG_IMAGE],
  },
  icons: {
    icon: '/icon.png',
    shortcut: '/favicon.ico',
    apple: '/apple-icon.png',
  },
};

const SITE_JSON_LD = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': `${SITE_URL}/#organization`,
      name: 'SWPA Merch',
      alternateName: 'South West Patriots Alliance',
      url: SITE_URL,
      logo: `${SITE_URL}/images/products/swpa-crest.jpg`,
      email: 'sales@swpamerch.uk',
      sameAs: [
        'https://g.page/r/CYj49VVbXsrMEBM/review',
        'https://www.google.com/maps/place/SWPAMerch/@51.9239239,-2.1728675,17z/data=!4m8!3m7!1s0x450be4fff0270c57:0xccca5e5b55f5f888!8m2!3d51.9239239!4d-2.1728675!9m1!1b1!16s%2Fg%2F11_1zvddst',
      ],
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      name: 'SWPA Merch',
      url: SITE_URL,
      publisher: { '@id': `${SITE_URL}/#organization` },
      inLanguage: 'en-GB',
      potentialAction: {
        '@type': 'SearchAction',
        target: `${SITE_URL}/?q={search_term_string}`,
        'query-input': 'required name=search_term_string',
      },
    },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`dark overflow-x-hidden ${inter.variable} ${bebasNeue.variable} ${jetbrainsMono.variable}`}>
      <head>
        <link rel="preload" as="image" href="/images/products/swpa-crest.webp" />
        <link rel="dns-prefetch" href="https://checkout.stripe.com" />
        
        <script defer src="/t.js" data-site="swpamerch.uk" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(SITE_JSON_LD) }} />
      </head>
      <body className="bg-[#050505] text-[#ffffff] min-h-screen flex flex-col font-sans antialiased overflow-x-hidden selection:bg-[#d71920] selection:text-white">
        <CartProvider>
          <ReferralCapture />
          <Header />
          <CartDrawer />
          <main className="flex-1 w-full overflow-x-hidden">{children}</main>
          <VipSignup />
          <Footer />
          <StorefrontOverlays />
        </CartProvider>
        <Script
          src="https://static.cloudflareinsights.com/beacon.min.js"
          strategy="afterInteractive"
          type="module"
          data-cf-beacon='{"token": "17a93041d94e438e8346ffc2f0f55d74"}'
        />
      </body>
    </html>
  );
}
