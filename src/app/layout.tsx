import type { Metadata } from 'next';
import Script from 'next/script';
import { Inter, Bebas_Neue } from 'next/font/google';
import './globals.css';
import { CartProvider } from '@/context/CartContext';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import CartDrawer from '@/components/CartDrawer';
import VipSignup from '@/components/VipSignup';
import ReferralCapture from '@/components/ReferralCapture';

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800', '900'],
  variable: '--font-inter',
  display: 'swap',
});

const bebasNeue = Bebas_Neue({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-bebas',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'SWPA Merch | Official Store | South West Patriots Alliance',
  description:
    'Official high-grade apparel, Night Patrol hoodies, and supporters gear. Direct UK tracked fulfillment and PayPal express checkout.',
  icons: {
    icon: '/icon.png',
    shortcut: '/favicon.ico',
    apple: '/apple-icon.png',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`dark ${inter.variable} ${bebasNeue.variable}`}>
      <head>
        <link rel="preconnect" href="https://cdn.shopify.com" crossOrigin="" />
        <link rel="dns-prefetch" href="https://www.paypal.com" />
        <link rel="dns-prefetch" href="https://www.paypalobjects.com" />
        <script defer src="https://clearrank.uk/t.js" data-site="swpamerch.uk" />
      </head>
      <body className="bg-[#050505] text-[#ffffff] min-h-screen flex flex-col font-sans antialiased selection:bg-[#d71920] selection:text-white">
        <CartProvider>
          <ReferralCapture />
          <Header />
          <CartDrawer />
          <main className="flex-1">{children}</main>
          <VipSignup />
          <Footer />
        </CartProvider>
        <Script
          src="https://static.cloudflareinsights.com/beacon.min.js"
          strategy="afterInteractive"
          type="module"
          data-cf-beacon='{"token": "17a93041d94e438e8346ffc2f0f55d74"}'
        />
        <Script
          src="https://widget.trustpilot.com/bootstrap/v5/tp.widget.bootstrap.min.js"
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}
