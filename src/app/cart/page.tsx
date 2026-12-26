import type { Metadata } from 'next';
import Link from 'next/link';
import { ShoppingBag, ArrowRight } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Your Cart | SWPA Merch',
  robots: { index: false, follow: false },
  alternates: { canonical: '/cart' },
};

export default function CartPage() {
  return (
    <div className="max-w-xl mx-auto px-4 py-20 text-center space-y-5">
      <div className="w-14 h-14 mx-auto rounded-full bg-[#141618] border border-[#33373e] flex items-center justify-center text-white">
        <ShoppingBag className="w-6 h-6" />
      </div>
      <h1 className="text-4xl sm:text-5xl font-normal text-white uppercase font-bebas tracking-wider leading-none">
        Your Shopping Cart
      </h1>
      <p className="text-sm text-[#c5c9cf] font-sans leading-relaxed">
        Open your cart from the bag icon in the top-right corner, or head straight to secure checkout when you&apos;re ready.
      </p>
      <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
        <Link
          href="/checkout"
          className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-white hover:bg-gray-200 text-black font-sans text-xs font-extrabold uppercase tracking-wider transition-colors"
        >
          <span>Go to Checkout</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
        <Link
          href="/collections/all"
          className="inline-flex items-center gap-2 px-7 py-3 rounded-full border border-[#454a52] hover:border-white text-white font-sans text-xs font-bold uppercase tracking-wider transition-colors"
        >
          Browse Store
        </Link>
      </div>
    </div>
  );
}
