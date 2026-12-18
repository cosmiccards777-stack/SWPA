'use client';

export const runtime = 'edge';

import React, { useState, useMemo, useEffect, Suspense } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { useCart } from '@/context/CartContext';
import { calculateShipping, SupportedCountry } from '@/lib/shipping';
import { isStorePaused, isHolidayScheduleActive, STORE_REOPEN_LABEL, MAX_ORDER_TOTAL_GBP } from '@/lib/store-status';
import {
  ALLOWED_BOOST_AMOUNTS,
  calculateDiscounts,
  lookupPromoCode,
} from '@/lib/promos';
import {
  ShieldCheck,
  Truck,
  Lock,
  ArrowLeft,
  Loader2,
  AlertCircle,
  Globe,
  Tag,
  HeartHandshake,
  CreditCard,
  ChevronDown,
  ChevronUp,
  ShoppingBag,
} from 'lucide-react';

function CheckoutContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const wasCanceled = searchParams.get('canceled') === 'true';

  const { items, subtotal } = useCart();

  const [countryCode, setCountryCode] = useState<SupportedCountry>('GB');
  const [promoInput, setPromoInput] = useState('');
  const [appliedPromo, setAppliedPromo] = useState<string | null>(null);
  const [promoError, setPromoError] = useState<string | null>(null);
  const [supporterBoost, setSupporterBoost] = useState<number>(0);
  const [referralCode, setReferralCode] = useState<string | null>(null);
  const [mobileSummaryOpen, setMobileSummaryOpen] = useState(false);

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    address1: '',
    address2: '',
    city: '',
    county: '',
    postcode: '',
  });

  // Auto-apply saved promo / ambassador referral code from VIP signup or ?code= / ?ref= link
  useEffect(() => {
    try {
      const savedCode = localStorage.getItem('swpa_promo_code');
      const savedRef = localStorage.getItem('swpa_ref');
      if (savedRef) setReferralCode(savedRef);
      if (savedCode && lookupPromoCode(savedCode)) {
        setAppliedPromo(savedCode.toUpperCase());
        setPromoInput(savedCode.toUpperCase());
      }
    } catch {}
  }, []);

  const discounts = useMemo(
    () =>
      calculateDiscounts(
        items.map((it) => ({
          handle: it.handle,
          sku: it.sku,
          price: it.price,
          quantity: it.quantity,
        })),
        appliedPromo
      ),
    [items, appliedPromo]
  );

  const shippingQuote = useMemo(
    () =>
      calculateShipping({
        countryCode,
        subtotal: discounts.netGoodsSubtotal,
        items: items.map((it) => ({
          sku: it.sku,
          handle: it.handle,
          quantity: it.quantity,
        })),
      }),
    [countryCode, discounts.netGoodsSubtotal, items]
  );

  const activeShippingFee = shippingQuote.cost;
  const activeTotalPrice = Number((discounts.netGoodsSubtotal + supporterBoost + activeShippingFee).toFixed(2));

  const handleApplyPromo = () => {
    const clean = promoInput.trim().toUpperCase();
    if (!clean) {
      setAppliedPromo(null);
      setPromoError(null);
      return;
    }
    const found = lookupPromoCode(clean);
    if (!found) {
      setPromoError('Invalid or expired promo code. Try WELCOME10 or STEEL10.');
      setAppliedPromo(null);
      return;
    }
    if (found.singleUse) {
      try {
        const used: string[] = JSON.parse(localStorage.getItem('swpa_used_promos') || '[]');
        if (Array.isArray(used) && used.includes(found.code)) {
          setPromoError(`Code ${found.code} is one-time use and has already been redeemed.`);
          setAppliedPromo(null);
          return;
        }
      } catch {}
    }
    setPromoError(null);
    setAppliedPromo(found.code);
    try {
      localStorage.setItem('swpa_promo_code', found.code);
    } catch {}
  };

  const [isProcessing, setIsProcessing] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(
    wasCanceled ? 'Payment was canceled. No funds were taken. You can try again below.' : null
  );

  const executePayment = async () => {
    if (isProcessing) return; // Prevent double-triggering
    if (
      !formData.fullName.trim() ||
      !formData.email.trim() ||
      !formData.address1.trim() ||
      !formData.city.trim() ||
      !formData.postcode.trim() ||
      (countryCode === 'US' && !formData.county.trim())
    ) {
      setErrorMessage(
        countryCode === 'US'
          ? 'Please fill in all required US shipping fields (including State and ZIP Code) before proceeding.'
          : 'Please fill in all required shipping address fields before proceeding to payment.'
      );
      return;
    }

    setIsProcessing(true);
    setErrorMessage(null);

    try {
      // 1. Save customer info, cart items, promo & boost in both sessionStorage and localStorage (survives mobile PayPal App redirects)
      const pendingPayload = JSON.stringify({
        customer: {
          ...formData,
          countryCode,
        },
        items: items,
        promoCode: discounts.promoCode,
        supporterBoost,
        referralCode,
        shippingFee: activeShippingFee,
        totalPrice: activeTotalPrice,
      });
      sessionStorage.setItem('swpa_pending_order', pendingPayload);
      try {
        localStorage.setItem('swpa_pending_order', pendingPayload);
      } catch {}

      // 2. Request verified Stripe Checkout session from server (server enforces exact UK/US shipping, bundles & promo discounts)
      const createRes = await fetch('/api/stripe/create-session', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          items,
          customer: formData,
          countryCode,
          promoCode: discounts.promoCode,
          supporterBoost,
          referralCode,
        }),
      });

      const orderData = await createRes.json();
      if (!createRes.ok || !orderData.url) {
        throw new Error(orderData.error || 'Failed to initialise secure checkout');
      }

      // 3. Redirect customer to Stripe's secure hosted payment page (Card, Apple Pay, Google Pay)
      window.location.href = orderData.url;
    } catch (err: any) {
      console.error('Checkout error:', err);
      setErrorMessage(err.message || 'Payment initialization failed. Please check your connection and try again.');
      setIsProcessing(false);
    }
  };

  if (isStorePaused()) {
    return (
      <div className="max-w-xl mx-auto px-4 py-16 sm:py-24 text-center">
        <div className="bg-[#141618] border-2 border-[#7f1d1d] rounded-2xl p-6 sm:p-10 space-y-5">
          <div className="inline-flex items-center gap-2 bg-[#c8102e] text-white text-[11px] font-black uppercase tracking-widest px-3 py-1 rounded">
            <Lock className="w-3.5 h-3.5" />
            <span>Supplier Holiday Break</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-normal text-white uppercase font-bebas tracking-wider leading-none">
            ORDERS PAUSED FOR HOLIDAY BREAK
          </h1>
          <p className="text-sm text-[#e5e7eb] font-sans leading-relaxed">
            Our UK printing suppliers are currently closed for the Christmas &amp; New Year holiday break.
            Checkout and payments will reopen automatically on{' '}
            <strong className="text-white">{STORE_REOPEN_LABEL}</strong>.
          </p>
          <p className="text-xs text-[#aeb2b8] font-sans leading-relaxed">
            You can still browse the full collection and join our VIP Dispatch List at the bottom of the page for 10% off when orders reopen.
          </p>
          <div className="pt-2">
            <Link
              href="/"
              className="inline-block bg-white text-black font-bebas text-2xl tracking-wider uppercase px-8 py-3 rounded hover:bg-gray-200 transition-colors"
            >
              BROWSE STORE
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="max-w-xl mx-auto px-4 py-24 text-center space-y-4">
        <h2 className="text-4xl font-normal text-white uppercase font-bebas tracking-wider">
          YOUR CART IS EMPTY
        </h2>
        <p className="text-sm font-semibold text-[#d1d5db]">Add official hoodies or gear before proceeding to checkout.</p>
        <Link
          href="/"
          className="inline-block bg-white text-black font-bebas text-2xl tracking-wider uppercase px-8 py-3 rounded hover:bg-gray-200 transition-colors"
        >
          RETURN TO MERCH STORE
        </Link>
      </div>
    );
  }

  const totalItemCount = items.reduce((s, i) => s + i.quantity, 0);

  const renderOrderSummaryContent = () => (
    <>
      {/* Item List */}
      <div className="space-y-4 max-h-[340px] overflow-y-auto pr-1 scrollbar-thin">
        {items.map((item) => {
          const isSnood =
            item.handle === 'swpa-snood' ||
            item.title.toLowerCase().includes('snood') ||
            (item.sku || '').toUpperCase().startsWith('BB900');

          return (
            <div key={item.id} className="space-y-2">
              <div className="flex gap-3 text-xs">
                <div className="w-14 h-14 sm:w-16 sm:h-16 rounded bg-[#0a0b0d] border border-[#2d3137] p-1 flex-shrink-0">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-contain"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="font-bold text-white line-clamp-1">{item.title}</h4>
                  <p className="text-[#aeb2b8] mt-0.5 truncate">
                    {item.size && `Size: ${item.size}`}
                    {item.size && item.color && ' • '}
                    {item.color && `Colour: ${item.color}`}
                  </p>
                  <div className="flex justify-between items-center mt-1">
                    <span className="text-[#c5c9cf]">Qty: {item.quantity}</span>
                    <span className="text-white font-bold">
                      £{(item.price * item.quantity).toFixed(2)}
                    </span>
                  </div>
                </div>
              </div>

              {isSnood && (
                <div className="rounded-lg border border-amber-500/40 bg-amber-950/30 px-3 py-2 text-[11px] text-amber-100 leading-relaxed font-sans">
                  <strong className="text-amber-300">Separate Postage (Arrives on a Different Day):</strong>{' '}
                  Dye-sublimation snoods take <strong className="text-white">5 working days</strong> to produce and ship from a{' '}
                  <strong className="text-white">second supplier</strong>, so this will arrive separately on a later day to hoodies and other items (no extra postage charged).
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Promo / Ambassador Code */}
      <div className="border-t border-[#2d3137] pt-4 space-y-2">
        <label className="block text-[11px] font-bold uppercase tracking-wider text-[#c5c9cf] font-sans flex items-center gap-1.5">
          <Tag className="w-3.5 h-3.5" />
          <span>Promo or Supporter Code</span>
        </label>
        <div className="flex gap-2">
          <input
            type="text"
            value={promoInput}
            onChange={(e) => setPromoInput(e.target.value.toUpperCase())}
            placeholder="e.g. WELCOME10 or STEEL10"
            className="flex-1 min-w-0 bg-[#0a0b0d] border border-[#454a52] rounded px-3 py-2.5 text-base sm:text-xs text-white placeholder-gray-500 font-mono uppercase focus:outline-none focus:border-white"
          />
          <button
            type="button"
            onClick={handleApplyPromo}
            className="px-4 py-2.5 rounded bg-[#23272f] hover:bg-white hover:text-black text-white text-xs font-bold uppercase tracking-wider border border-[#454a52] transition-colors font-sans shrink-0"
          >
            Apply
          </button>
        </div>
        {promoError && <p className="text-[11px] text-red-400 font-sans">{promoError}</p>}
        {discounts.promoCode && (
          <div className="flex items-center justify-between text-[11px] text-emerald-400 font-sans font-semibold">
            <span>✓ {discounts.promoCode} applied ({discounts.promoLabel})</span>
            <button
              type="button"
              onClick={() => {
                setAppliedPromo(null);
                setPromoInput('');
                try { localStorage.removeItem('swpa_promo_code'); } catch {}
              }}
              className="text-gray-400 hover:text-white underline"
            >
              Remove
            </button>
          </div>
        )}
      </div>

      {/* Calculations */}
      <div className="border-t border-[#2d3137] pt-4 space-y-2 text-xs font-sans">
        <div className="flex justify-between text-[#c5c9cf]">
          <span>Items Subtotal:</span>
          <span className="text-white font-bold">£{subtotal.toFixed(2)}</span>
        </div>
        {discounts.bundleDiscount > 0 && (
          <div className="flex justify-between text-emerald-400 font-semibold">
            <span>{discounts.bundleLabels.join(' + ')}:</span>
            <span>-£{discounts.bundleDiscount.toFixed(2)}</span>
          </div>
        )}
        {discounts.promoDiscount > 0 && (
          <div className="flex justify-between text-emerald-400 font-semibold">
            <span>Promo ({discounts.promoCode}):</span>
            <span>-£{discounts.promoDiscount.toFixed(2)}</span>
          </div>
        )}
        {supporterBoost > 0 && (
          <div className="flex justify-between text-emerald-300 font-semibold">
            <span>SWPA Supporter Boost:</span>
            <span>+£{supporterBoost.toFixed(2)}</span>
          </div>
        )}
        <div className="flex justify-between text-[#c5c9cf] gap-2">
          <span>{shippingQuote.label}:</span>
          <span className={`font-bold shrink-0 ${shippingQuote.isFree ? 'text-emerald-400' : 'text-white'}`}>
            {shippingQuote.isFree ? 'FREE' : `£${activeShippingFee.toFixed(2)}`}
          </span>
        </div>
        <div className="text-[11px] text-[#8f959d] flex justify-between gap-2">
          <span>Estimated delivery:</span>
          <span className="text-right">{shippingQuote.eta}</span>
        </div>
        <div className="border-t border-[#2d3137] pt-3 flex justify-between items-baseline">
          <span className="text-sm font-bold text-white uppercase">Total Due (GBP):</span>
          <span className="text-3xl font-normal text-white font-bebas">
            £{activeTotalPrice.toFixed(2)}
          </span>
        </div>
      </div>

      {/* Stand with Steel pledge */}
      <div className="rounded-lg bg-[#0c0d10] border border-[#2d3137] p-3 text-[11px] text-[#c5c9cf] space-y-1">
        <span className="text-white font-bold block uppercase font-sans">Stand With Steel</span>
        <p>
          {countryCode === 'US'
            ? 'Your order is printed in the UK and dispatched tracked to the United States (please allow 1–2+ weeks during the busy holiday season).'
            : 'Your order is printed, hand-finished, and dispatched tracked across the UK (current delivery: 1–2 weeks due to the busy holiday season & supplier breaks).'}
        </p>
      </div>
    </>
  );

  return (
    <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 py-6 sm:py-12 overflow-x-hidden">
      <div className="mb-5 sm:mb-8">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-[#c5c9cf] hover:text-white transition-colors mb-2.5 uppercase font-sans"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Continue Shopping</span>
        </Link>
        <h1 className="text-3xl sm:text-5xl font-normal text-white uppercase font-bebas tracking-wide leading-none">
          EXPRESS SECURE CHECKOUT
        </h1>
        <p className="text-xs font-semibold text-[#c5c9cf] mt-1 font-sans">
          Pay securely by Debit/Credit Card, Apple Pay or Google Pay. Tracked dispatch to the UK &amp; USA.
        </p>
      </div>

      {/* Mobile Collapsible Order Summary Bar (visible on phones/tablets) */}
      <div className="lg:hidden mb-5 bg-[#141618] border-2 border-[#33373e] rounded-xl overflow-hidden">
        <button
          type="button"
          onClick={() => setMobileSummaryOpen((prev) => !prev)}
          className="w-full px-4 py-3.5 flex items-center justify-between gap-2 text-left bg-[#181b1f] active:bg-[#1e2228] transition-colors"
        >
          <span className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-white font-sans min-w-0">
            <ShoppingBag className="w-4 h-4 text-emerald-400 shrink-0" />
            <span className="truncate">
              {mobileSummaryOpen ? 'Hide' : 'Show'} Order Summary ({totalItemCount} {totalItemCount === 1 ? 'item' : 'items'})
            </span>
          </span>
          <span className="flex items-center gap-2 shrink-0">
            <span className="font-bebas text-2xl text-white leading-none">£{activeTotalPrice.toFixed(2)}</span>
            {mobileSummaryOpen ? (
              <ChevronUp className="w-4 h-4 text-[#c5c9cf]" />
            ) : (
              <ChevronDown className="w-4 h-4 text-[#c5c9cf]" />
            )}
          </span>
        </button>
        {mobileSummaryOpen && (
          <div className="p-4 border-t border-[#2d3137] space-y-5">
            {renderOrderSummaryContent()}
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10">
        {/* Shipping Form */}
        <div className="lg:col-span-7 space-y-5 sm:space-y-6 min-w-0">
          <div className="bg-[#141618] border-2 border-[#33373e] rounded-xl p-4 sm:p-8 space-y-5 sm:space-y-6">
            <div className="flex items-center justify-between gap-2 border-b border-[#2d3137] pb-3.5 sm:pb-4">
              <h2 className="text-xl sm:text-2xl font-normal text-white uppercase tracking-wider font-bebas flex items-center gap-2">
                <Truck className="w-5 h-5 text-white shrink-0" />
                <span>1. DELIVERY ADDRESS ({countryCode === 'GB' ? 'UK' : 'USA'})</span>
              </h2>
              <span className="text-[11px] font-bold text-[#c5c9cf] uppercase shrink-0">* Required</span>
            </div>

            {errorMessage && (
              <div className="p-3.5 rounded bg-red-950/80 border border-red-600 flex items-start gap-2.5 text-white text-xs font-bold">
                <AlertCircle className="w-4 h-4 text-red-400 flex-shrink-0 mt-0.5" />
                <span>{errorMessage}</span>
              </div>
            )}

            <div className="space-y-4 text-xs font-sans">
              {/* Country Selector */}
              <div>
                <label className="block text-white font-bold uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
                  <Globe className="w-3.5 h-3.5 text-[#c5c9cf]" />
                  <span>Delivery Country *</span>
                </label>
                <div className="grid grid-cols-2 gap-2.5 sm:gap-3">
                  <button
                    type="button"
                    onClick={() => setCountryCode('GB')}
                    className={`px-3 py-2.5 sm:px-4 sm:py-3 rounded border text-left transition-all ${
                      countryCode === 'GB'
                        ? 'bg-white text-black border-white font-black'
                        : 'bg-[#0a0b0d] text-white border-[#454a52] hover:border-white font-semibold'
                    }`}
                  >
                    <span className="block text-xs uppercase tracking-wider">United Kingdom</span>
                    <span className={`block text-[10px] mt-0.5 leading-snug ${countryCode === 'GB' ? 'text-gray-700' : 'text-[#aeb2b8]'}`}>
                      FREE over £60 • £4.99 under £60
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setCountryCode('US')}
                    className={`px-3 py-2.5 sm:px-4 sm:py-3 rounded border text-left transition-all ${
                      countryCode === 'US'
                        ? 'bg-white text-black border-white font-black'
                        : 'bg-[#0a0b0d] text-white border-[#454a52] hover:border-white font-semibold'
                    }`}
                  >
                    <span className="block text-xs uppercase tracking-wider">United States</span>
                    <span className={`block text-[10px] mt-0.5 leading-snug ${countryCode === 'US' ? 'text-gray-700' : 'text-[#aeb2b8]'}`}>
                      Tracked UK→US • From £11.99
                    </span>
                  </button>
                </div>
                {countryCode === 'US' && (
                  <p className="mt-2 text-[11px] text-[#c5c9cf] bg-[#0a0b0d] border border-[#2d3137] rounded px-3 py-2">
                    <strong className="text-white">USA Delivery Note:</strong> Orders ship tracked from the UK ({shippingQuote.eta}). Any US import duties or customs fees are the buyer&apos;s responsibility. Your card issuer converts GBP to USD automatically.
                  </p>
                )}
                {isHolidayScheduleActive() && (
                  <p className="mt-2 text-[11px] text-[#fde68a] bg-[#2a090d]/70 border border-[#7f1d1d]/70 rounded px-3 py-2.5 leading-relaxed">
                    <strong className="text-white">Holiday Delivery Notice (1–2 Weeks):</strong> Due to the busy holiday season and UK supplier breaks, delivery is currently{' '}
                    <strong className="text-white">1–2 weeks</strong>. You can place orders 24/7 — our UK printing suppliers close{' '}
                    <strong className="text-white">23rd Dec (12pm)</strong> and are{' '}
                    <strong className="text-white">CLOSED 24th–28th Dec &amp; 1st Jan</strong> (limited production 29th–31st Dec; normal production &amp; dispatch resume{' '}
                    <strong className="text-white">Monday 4th January</strong>). Orders placed now will arrive after Christmas.
                  </p>
                )}
              </div>
              <div>
                <label className="block text-white font-bold uppercase tracking-wider mb-1">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  autoComplete="name"
                  placeholder="e.g. John Smith"
                  value={formData.fullName}
                  onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                  className="w-full bg-[#0a0b0d] border border-[#454a52] rounded px-3.5 py-3 text-base sm:text-sm text-white placeholder-gray-500 font-medium focus:outline-none focus:border-white"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-white font-bold uppercase tracking-wider mb-1">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    autoComplete="email"
                    placeholder="john@example.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full bg-[#0a0b0d] border border-[#454a52] rounded px-3.5 py-3 text-base sm:text-sm text-white placeholder-gray-500 font-medium focus:outline-none focus:border-white"
                  />
                </div>
                <div>
                  <label className="block text-white font-bold uppercase tracking-wider mb-1">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    autoComplete="tel"
                    placeholder="07123 456789"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full bg-[#0a0b0d] border border-[#454a52] rounded px-3.5 py-3 text-base sm:text-sm text-white placeholder-gray-500 font-medium focus:outline-none focus:border-white"
                  />
                </div>
              </div>

              <div>
                <label className="block text-white font-bold uppercase tracking-wider mb-1">
                  Address Line 1 *
                </label>
                <input
                  type="text"
                  required
                  autoComplete="address-line1"
                  placeholder="House number and street name"
                  value={formData.address1}
                  onChange={(e) => setFormData({ ...formData, address1: e.target.value })}
                  className="w-full bg-[#0a0b0d] border border-[#454a52] rounded px-3.5 py-3 text-base sm:text-sm text-white placeholder-gray-500 font-medium focus:outline-none focus:border-white"
                />
              </div>

              <div>
                <label className="block text-white font-bold uppercase tracking-wider mb-1">
                  Address Line 2 (Optional)
                </label>
                <input
                  type="text"
                  autoComplete="address-line2"
                  placeholder="Apartment, suite, unit, etc."
                  value={formData.address2}
                  onChange={(e) => setFormData({ ...formData, address2: e.target.value })}
                  className="w-full bg-[#0a0b0d] border border-[#454a52] rounded px-3.5 py-3 text-base sm:text-sm text-white placeholder-gray-500 font-medium focus:outline-none focus:border-white"
                />
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4">
                <div>
                  <label className="block text-white font-bold uppercase tracking-wider mb-1">
                    Town / City *
                  </label>
                  <input
                    type="text"
                    required
                    autoComplete="address-level2"
                    placeholder="City"
                    value={formData.city}
                    onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                    className="w-full bg-[#0a0b0d] border border-[#454a52] rounded px-3.5 py-3 text-base sm:text-sm text-white placeholder-gray-500 font-medium focus:outline-none focus:border-white"
                  />
                </div>
                <div>
                  <label className="block text-white font-bold uppercase tracking-wider mb-1">
                    {countryCode === 'US' ? 'State *' : 'County'}
                  </label>
                  <input
                    type="text"
                    required={countryCode === 'US'}
                    autoComplete="address-level1"
                    placeholder={countryCode === 'US' ? 'e.g. TX, FL, NY' : 'County'}
                    value={formData.county}
                    onChange={(e) => setFormData({ ...formData, county: e.target.value })}
                    className="w-full bg-[#0a0b0d] border border-[#454a52] rounded px-3.5 py-3 text-base sm:text-sm text-white placeholder-gray-500 font-medium focus:outline-none focus:border-white"
                  />
                </div>
                <div className="col-span-2 sm:col-span-1">
                  <label className="block text-white font-bold uppercase tracking-wider mb-1">
                    {countryCode === 'US' ? 'ZIP Code *' : 'Postcode *'}
                  </label>
                  <input
                    type="text"
                    required
                    autoComplete="postal-code"
                    placeholder={countryCode === 'US' ? 'e.g. 10001' : 'e.g. SW1A 1AA'}
                    value={formData.postcode}
                    onChange={(e) => setFormData({ ...formData, postcode: e.target.value })}
                    className="w-full bg-[#0a0b0d] border border-[#454a52] rounded px-3.5 py-3 text-base sm:text-sm text-white placeholder-gray-500 font-medium focus:outline-none focus:border-white"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Payment Section */}
          <div className="bg-[#141618] border-2 border-[#33373e] rounded-xl p-4 sm:p-8 space-y-5 sm:space-y-6">
            <div className="flex items-center justify-between border-b border-[#2d3137] pb-4">
              <h2 className="text-2xl font-normal text-white uppercase tracking-wider font-bebas flex items-center gap-2">
                <Lock className="w-5 h-5 text-white" />
                <span>2. SECURE PAYMENT</span>
              </h2>
              <span className="text-xs font-semibold text-emerald-400 flex items-center gap-1">
                <ShieldCheck className="w-4 h-4" />
                <span>Protected</span>
              </span>
            </div>

            {/* Accepted payment methods */}
            <div className="rounded-lg bg-emerald-950/35 border border-emerald-500/40 p-4 space-y-2.5 font-sans">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-extrabold uppercase tracking-wider text-emerald-300 flex items-center gap-1.5">
                  <CreditCard className="w-4 h-4 text-emerald-400" />
                  <span>Card, Apple Pay &amp; Google Pay — No Account Needed</span>
                </span>
                <div className="flex items-center gap-1.5 text-[10px] font-black uppercase tracking-wider">
                  <span className="px-2 py-0.5 rounded bg-white text-[#1a1f71]">VISA</span>
                  <span className="px-2 py-0.5 rounded bg-white text-[#eb001b]">Mastercard</span>
                  <span className="px-2 py-0.5 rounded bg-white text-[#016fd0]">AMEX</span>
                </div>
              </div>
              <p className="text-xs text-[#e5e7eb] leading-relaxed">
                Guest checkout — no account or sign-up required. On the next secure screen pay with any{' '}
                <strong className="text-white">Debit or Credit Card</strong>, <strong className="text-white">Apple Pay</strong> or{' '}
                <strong className="text-white">Google Pay</strong>.
              </p>
            </div>

            {/* Optional Supporter Boost */}
            <div className="rounded-lg bg-[#0d0f13] border border-[#2d3137] p-4 space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold text-white uppercase tracking-wider font-sans flex items-center gap-1.5">
                  <HeartHandshake className="w-4 h-4 text-emerald-400" />
                  <span>Optional Supporter Boost</span>
                </span>
                <span className="text-[10px] font-semibold text-[#aeb2b8] font-sans">100% goes to SWPA</span>
              </div>
              <div className="grid grid-cols-4 gap-2 font-sans text-xs">
                {ALLOWED_BOOST_AMOUNTS.map((amt) => (
                  <button
                    key={amt}
                    type="button"
                    onClick={() => setSupporterBoost(amt)}
                    className={`py-2 rounded border font-bold transition-all ${
                      supporterBoost === amt
                        ? 'bg-white text-black border-white'
                        : 'bg-[#141618] text-[#d1d5db] border-[#373c44] hover:border-white'
                    }`}
                  >
                    {amt === 0 ? 'None' : `+£${amt}`}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-3 pt-2">
              {activeTotalPrice > MAX_ORDER_TOTAL_GBP && (
                <div className="rounded-lg border border-[#7f1d1d] bg-[#2a090d]/85 px-4 py-3 text-xs text-[#fca5a5] leading-relaxed font-sans flex items-start gap-2.5">
                  <AlertCircle className="w-4 h-4 text-[#f87171] flex-shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-white">£{MAX_ORDER_TOTAL_GBP} Maximum Order Cap:</strong> Orders are currently capped at{' '}
                    <strong className="text-white">£{MAX_ORDER_TOTAL_GBP.toFixed(2)}</strong> per checkout. Your current total is{' '}
                    <strong className="text-white">£{activeTotalPrice.toFixed(2)}</strong> — please remove{' '}
                    <strong className="text-white">£{(activeTotalPrice - MAX_ORDER_TOTAL_GBP).toFixed(2)}</strong> or split into separate orders.
                  </div>
                </div>
              )}

              <button
                type="button"
                onClick={() => executePayment()}
                disabled={isProcessing || activeTotalPrice > MAX_ORDER_TOTAL_GBP}
                className="w-full h-[56px] px-6 bg-white hover:bg-gray-100 active:bg-gray-200 text-black rounded-full font-extrabold flex items-center justify-center gap-2.5 shadow-[0_2px_6px_rgba(0,0,0,0.25)] transition-all disabled:opacity-50 disabled:pointer-events-none font-sans"
              >
                {activeTotalPrice > MAX_ORDER_TOTAL_GBP ? (
                  <>
                    <Lock className="w-5 h-5 text-black" />
                    <span className="text-[15px] tracking-wide">Order Exceeds £{MAX_ORDER_TOTAL_GBP} Limit</span>
                  </>
                ) : isProcessing ? (
                  <span className="flex items-center gap-2 text-sm font-sans text-black">
                    <Loader2 className="w-5 h-5 animate-spin" />
                    <span>Opening secure checkout...</span>
                  </span>
                ) : (
                  <>
                    <Lock className="w-5 h-5 text-black" />
                    <span className="text-[15px] tracking-wide">Pay £{activeTotalPrice.toFixed(2)} Securely</span>
                    <span className="hidden sm:inline text-[11px] font-bold text-gray-600">
                      (Card • Apple Pay • Google Pay)
                    </span>
                  </>
                )}
              </button>

              <p className="text-[11px] text-center text-[#c5c9cf] font-sans">
                You&apos;ll be taken to our secure payment page powered by <strong className="text-white">Stripe</strong> to enter your card details, then brought straight back here.
              </p>

              <div className="text-[11px] text-center text-[#aeb2b8] flex items-center justify-center gap-1.5 pt-1">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span>256-bit encrypted • We never see or store your card details</span>
              </div>
            </div>
          </div>
        </div>

        {/* Order Summary (Desktop sticky sidebar — mobile uses collapsible bar above) */}
        <div className="hidden lg:block lg:col-span-5">
          <div className="bg-[#141618] border-2 border-[#33373e] rounded-xl p-6 sm:p-8 space-y-6 sticky top-28">
            <h2 className="text-2xl font-normal text-white uppercase tracking-wider font-bebas border-b border-[#2d3137] pb-4">
              ORDER SUMMARY
            </h2>
            {renderOrderSummaryContent()}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function CheckoutPage() {
  return (
    <Suspense fallback={<div className="py-24 text-center text-white font-bebas text-2xl">Loading Checkout...</div>}>
      <CheckoutContent />
    </Suspense>
  );
}
