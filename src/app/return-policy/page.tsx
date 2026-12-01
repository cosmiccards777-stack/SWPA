import type { Metadata } from 'next';
import Link from 'next/link';
import { RotateCcw, ShieldCheck, Mail, Clock, PackageCheck } from 'lucide-react';
import { SITE_URL, OG_IMAGE } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Return & Refund Policy | Official SWPA Merch',
  description:
    'SWPA Merch 30-day UK & USA return, exchange and refund policy. Free replacements for defective items, no restocking fees, and fast PayPal refunds.',
  alternates: { canonical: '/return-policy' },
  openGraph: {
    type: 'website',
    siteName: 'SWPA Merch',
    locale: 'en_GB',
    url: `${SITE_URL}/return-policy`,
    title: 'Return & Refund Policy | Official SWPA Merch',
    description:
      '30-day returns and exchanges on unworn SWPA merchandise. Free replacements for damaged or faulty items and zero restocking fees.',
    images: [{ url: OG_IMAGE, width: 1200, height: 1200, alt: 'SWPA Merch Return Policy' }],
  },
};

export default function ReturnPolicyPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 space-y-10">
      {/* Header */}
      <div className="space-y-3 border-b border-[#23262a] pb-8">
        <div className="swpa-patriot-accent mb-4" style={{ width: '120px', height: '6px' }} />
        <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#aeb2b8] font-sans">
          Customer Care • SWPA Merch
        </p>
        <h1 className="text-4xl sm:text-6xl font-normal text-white uppercase font-bebas tracking-wider leading-none">
          Return, Exchange &amp; Refund Policy
        </h1>
        <p className="text-sm text-[#c5c9cf] font-sans max-w-2xl leading-relaxed">
          We stand behind the quality of every SWPA garment and accessory. If something isn&apos;t right — or you simply need a different size — we make returns and exchanges straightforward.
        </p>
      </div>

      {/* Quick Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 font-sans text-xs">
        <div className="bg-[#111318] border border-[#252932] rounded-xl p-5 space-y-1.5">
          <Clock className="w-5 h-5 text-emerald-400" />
          <h2 className="text-white font-bold uppercase tracking-wider">30-Day Window</h2>
          <p className="text-[#c5c9cf] leading-relaxed">
            Return or exchange eligible items within <strong className="text-white">30 days</strong> of delivery.
          </p>
        </div>
        <div className="bg-[#111318] border border-[#252932] rounded-xl p-5 space-y-1.5">
          <RotateCcw className="w-5 h-5 text-white" />
          <h2 className="text-white font-bold uppercase tracking-wider">Returns &amp; Exchanges</h2>
          <p className="text-[#c5c9cf] leading-relaxed">
            We accept returns for both <strong className="text-white">defective</strong> and <strong className="text-white">non-defective</strong> items, plus size exchanges.
          </p>
        </div>
        <div className="bg-[#111318] border border-[#252932] rounded-xl p-5 space-y-1.5">
          <ShieldCheck className="w-5 h-5 text-emerald-400" />
          <h2 className="text-white font-bold uppercase tracking-wider">£0 Restocking Fee</h2>
          <p className="text-[#c5c9cf] leading-relaxed">
            Zero restocking fees. Refunds issued back to your original PayPal or card payment within <strong className="text-white">5–7 working days</strong>.
          </p>
        </div>
      </div>

      {/* Detailed Sections */}
      <div className="space-y-8 text-sm text-[#d1d5db] font-sans leading-relaxed">
        <section className="space-y-2">
          <h2 className="text-2xl font-normal text-white uppercase font-bebas tracking-wider">
            1. Return &amp; Exchange Eligibility (30 Days)
          </h2>
          <p>
            You may request a return or exchange within <strong className="text-white">30 calendar days</strong> of receiving your order (this exceeds the UK Consumer Contracts Regulations 14-day statutory cooling-off period).
          </p>
          <ul className="list-disc pl-5 space-y-1.5 text-[#c5c9cf]">
            <li>
              <strong className="text-white">Defective, damaged, misprinted, or incorrect items:</strong> Eligible for a free replacement or full refund (including original delivery cost) at no expense to you.
            </li>
            <li>
              <strong className="text-white">Non-defective items (change of mind or size exchange):</strong> Eligible for a refund or size exchange provided the item is returned in <strong className="text-white">new, unworn, unwashed condition</strong> with original tags and packaging intact.
            </li>
          </ul>
        </section>

        <section className="space-y-2">
          <h2 className="text-2xl font-normal text-white uppercase font-bebas tracking-wider">
            2. How to Start a Return or Exchange (By Mail)
          </h2>
          <p>All returns are handled by post/mail. To start a return or exchange:</p>
          <ol className="list-decimal pl-5 space-y-1.5 text-[#c5c9cf]">
            <li>
              Email <a href="mailto:sales@swpamerch.uk" className="text-white underline hover:text-[#d71920]">sales@swpamerch.uk</a> within 30 days of delivery with your <strong className="text-white">Order Reference</strong> (e.g. <code className="text-white">SWPA-XXXXXXXX</code>) and whether you would like a refund or size exchange.
            </li>
            <li>
              If the item arrived damaged, misprinted, or incorrect, please attach a clear photo so we can arrange an immediate free replacement or refund without making you wait.
            </li>
            <li>
              Our team will reply within 1–2 working days with return instructions and our UK return address.
            </li>
          </ol>
        </section>

        <section className="space-y-2">
          <h2 className="text-2xl font-normal text-white uppercase font-bebas tracking-wider">
            3. Return Shipping Costs &amp; Fees
          </h2>
          <ul className="list-disc pl-5 space-y-1.5 text-[#c5c9cf]">
            <li>
              <strong className="text-white">Faulty, damaged, or wrong item:</strong> <strong className="text-emerald-400">£0.00 return cost</strong> — we cover the full cost of replacement or refund.
            </li>
            <li>
              <strong className="text-white">Change of mind / size exchange:</strong> Customers are responsible for return postage costs. We recommend using a tracked postal service (e.g. Royal Mail Tracked) and keeping proof of postage.
            </li>
            <li>
              <strong className="text-white">Restocking fee:</strong> <strong className="text-white">£0.00</strong> (we never charge restocking fees).
            </li>
          </ul>
        </section>

        <section className="space-y-2">
          <h2 className="text-2xl font-normal text-white uppercase font-bebas tracking-wider">
            4. Refund Processing Time
          </h2>
          <p>
            Once your return is received and inspected (or once a defective item claim is verified), we will notify you by email and process your refund back to your <strong className="text-white">original payment method (PayPal / Debit or Credit Card)</strong> within <strong className="text-white">5–7 working days</strong>.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-2xl font-normal text-white uppercase font-bebas tracking-wider">
            5. Exchanges
          </h2>
          <p>
            Need a different size? Email <a href="mailto:sales@swpamerch.uk" className="text-white underline hover:text-[#d71920]">sales@swpamerch.uk</a> with your order number and the size you need. Once your unworn item is returned, we will dispatch your replacement size via tracked UK delivery.
          </p>
        </section>

        <section className="bg-[#111318] border border-[#252932] rounded-xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-white font-bold uppercase text-xs tracking-wider">
              <PackageCheck className="w-4 h-4 text-emerald-400" />
              <span>Need help with an order?</span>
            </div>
            <p className="text-xs text-[#c5c9cf]">
              Contact SWPA Merch Support in the United Kingdom — we reply to every message promptly.
            </p>
          </div>
          <a
            href="mailto:sales@swpamerch.uk?subject=SWPA%20Merch%20Return%20or%20Exchange"
            className="inline-flex items-center justify-center gap-2 bg-white text-black font-bold uppercase text-xs tracking-wider px-5 py-3 rounded hover:bg-gray-200 transition-colors whitespace-nowrap"
          >
            <Mail className="w-4 h-4" />
            <span>sales@swpamerch.uk</span>
          </a>
        </section>

        <div className="pt-2">
          <Link href="/collections/all" className="text-xs font-bold uppercase tracking-wider text-[#aeb2b8] hover:text-white transition-colors">
            ← Back to Shop
          </Link>
        </div>
      </div>
    </div>
  );
}
