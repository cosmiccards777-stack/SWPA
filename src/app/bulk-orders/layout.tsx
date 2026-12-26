import type { Metadata } from 'next';
import { SITE_URL, OG_IMAGE } from '@/lib/site';

const TITLE = 'Group & Bulk Merch Orders (10+ Items) | Official SWPA Merch';
const DESCRIPTION =
  'Order 10+ official SWPA hoodies, t-shirts, snoods or car stickers for your local branch, event or group. Tiered savings, 24-hour quotes and tracked UK & USA delivery.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: '/bulk-orders' },
  openGraph: {
    type: 'website',
    siteName: 'SWPA Merch',
    locale: 'en_GB',
    url: `${SITE_URL}/bulk-orders`,
    title: TITLE,
    description: DESCRIPTION,
    images: [{ url: OG_IMAGE, width: 1200, height: 1200, alt: 'SWPA Group & Bulk Merch Orders' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
    images: [OG_IMAGE],
  },
};

export default function BulkOrdersLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
