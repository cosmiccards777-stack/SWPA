import type { Metadata } from 'next';
import { SITE_URL, OG_IMAGE } from '@/lib/site';

const TITLE = 'SWPA Ambassador Programme — Promote Official Merch | SWPA Merch';
const DESCRIPTION =
  'Join the official SWPA Ambassador Programme and earn 10% cash commission promoting South West Patriots Alliance hoodies, tees and supporters gear with tracked referral links.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: '/ambassadors' },
  openGraph: {
    type: 'website',
    siteName: 'SWPA Merch',
    locale: 'en_GB',
    url: `${SITE_URL}/ambassadors`,
    title: TITLE,
    description: DESCRIPTION,
    images: [{ url: OG_IMAGE, width: 1200, height: 1200, alt: 'SWPA Ambassador Programme' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
    images: [OG_IMAGE],
  },
};

export default function AmbassadorsLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
