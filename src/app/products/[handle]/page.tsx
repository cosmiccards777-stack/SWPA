'use client';

export const runtime = 'edge';

import React, { useState, useMemo, useEffect } from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { PRODUCTS, getProductByHandle, ProductVariant } from '@/data/products';
import { isStorePaused, isHolidayScheduleActive, STORE_REOPEN_LABEL } from '@/lib/store-status';
import { getCategory, CATEGORY_LABELS } from '@/data/collections';
import { useCart } from '@/context/CartContext';
import SizeGuideModal from '@/components/SizeGuideModal';
import ProductReviews from '@/components/ProductReviews';
import CompleteYourOrder from '@/components/CompleteYourOrder';
import DropAlertInline from '@/components/DropAlertInline';
import {
  ShieldCheck,
  Truck,
  Ruler,
  ShoppingBag,
  ChevronRight,
  Lock,
  Unlock,
  CreditCard,
} from 'lucide-react';
import { PayPalLogo } from '@/components/PayPalLogo';

interface ProductPageProps {
  params: {
    handle: string;
  };
}

export default function ProductDetailPage({ params }: ProductPageProps) {
  const product = getProductByHandle(params.handle);

  if (!product) {
    notFound();
  }

  const { addToCart } = useCart();
  const [selectedImage, setSelectedImage] = useState(product.featuredImage);
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false);
  const [quantity, setQuantity] = useState(1);
  const [addedAnimation, setAddedAnimation] = useState(false);

  // Save to Recently Viewed for returning visitors on the homepage
  useEffect(() => {
    try {
      const raw = localStorage.getItem('swpa_recently_viewed');
      const prev: string[] = raw ? JSON.parse(raw) : [];
      const next = [product.handle, ...(Array.isArray(prev) ? prev.filter((h) => h !== product.handle) : [])].slice(0, 8);
      localStorage.setItem('swpa_recently_viewed', JSON.stringify(next));
    } catch {}
  }, [product.handle]);

  // Exclusive Attendee-Only Access Gate (Dover 400 — "We Were There")
  const isDoverExclusive = product.handle === 'swpa-dover-400-exclusive-hoodie';
  const isSnood = product.handle === 'swpa-snood';
  const storePaused = isStorePaused();
  const holidayNotice = !storePaused && isHolidayScheduleActive();
  const [accessInput, setAccessInput] = useState('');
  const [accessUnlocked, setAccessUnlocked] = useState(false);
  const [accessError, setAccessError] = useState('');

  const handleUnlockAccess = (e: React.FormEvent) => {
    e.preventDefault();
    if (accessInput.trim().toLowerCase() === 'doverswpa') {
      setAccessUnlocked(true);
      setAccessError('');
    } else {
      setAccessError('Invalid attendee code. This hoodie is strictly reserved for Dover 400 attendees.');
    }
  };

  // Extract unique options
  const colorOption = product.options.find((o) => o.name.toLowerCase().includes('colo'));
  const sizeOption = product.options.find((o) => o.name.toLowerCase().includes('size'));

  const availableColors = colorOption?.values || [];
  const availableSizes = sizeOption?.values || [];

  const [selectedColor, setSelectedColor] = useState<string>(
    availableColors[0] || (product.variants[0]?.option1 ?? '')
  );
  const [selectedSize, setSelectedSize] = useState<string>(
    availableSizes[0] || (product.variants[0]?.option2 ?? '')
  );

  // Match the active variant
  const activeVariant: ProductVariant = useMemo(() => {
    let match = product.variants.find((v) => {
      const matchColor = !colorOption || v.option1 === selectedColor || v.option2 === selectedColor;
      const matchSize = !sizeOption || v.option1 === selectedSize || v.option2 === selectedSize;
      return matchColor && matchSize;
    });

    return match || product.variants[0];
  }, [product, selectedColor, selectedSize, colorOption, sizeOption]);

  const price = activeVariant?.price || product.startingPrice;

  const handleAddToCart = (openDrawer = true) => {
    addToCart(
      {
        productId: product.id,
        variantId: activeVariant.id,
        title: product.title,
        handle: product.handle,
        price: parseFloat(price),
        quantity: quantity,
        sku: activeVariant.sku || 'SWPA-SKU',
        size: selectedSize || null,
        color: selectedColor || null,
        image: activeVariant.featured_image?.src || selectedImage,
      },
      openDrawer
    );

    setAddedAnimation(true);
    setTimeout(() => setAddedAnimation(false), 2000);
  };

  return (
    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      {/* Breadcrumb */}
      <nav className="flex flex-wrap items-center gap-1.5 sm:gap-2 text-[11px] sm:text-xs font-semibold text-[#c5c9cf] mb-5 sm:mb-8 uppercase font-sans">
        <Link href="/" className="hover:text-white transition-colors shrink-0">
          Home
        </Link>
        <ChevronRight className="w-3.5 h-3.5 shrink-0" />
        <Link href={`/collections/${getCategory(product)}`} className="hover:text-white transition-colors shrink-0">
          {CATEGORY_LABELS[getCategory(product)]}
        </Link>
        <ChevronRight className="w-3.5 h-3.5 shrink-0" />
        <span className="text-white font-bold line-clamp-1 min-w-0 break-words">{product.title}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-10">
        {/* Left: Image Gallery */}
        <div className="lg:col-span-7 space-y-3 sm:space-y-4 min-w-0">
          <div className="aspect-square w-full rounded-xl bg-[#f1f2f4] border border-white/15 p-4 sm:p-8 flex items-center justify-center relative overflow-hidden">
            <img
              src={selectedImage}
              alt={product.title}
              className="w-full h-full object-contain mix-blend-multiply"
            />
          </div>

          {/* Thumbnails */}
          {product.images && product.images.length > 1 && (
            <div className="flex gap-2.5 overflow-x-auto pb-2">
              {product.images.map((img) => (
                <button
                  key={img.id}
                  onClick={() => setSelectedImage(img.src)}
                  className={`w-16 h-16 sm:w-20 sm:h-20 rounded-lg bg-[#f1f2f4] border-2 overflow-hidden p-1.5 flex-shrink-0 transition-all ${
                    selectedImage === img.src
                      ? 'border-white ring-2 ring-white'
                      : 'border-white/20 hover:border-white/60'
                  }`}
                >
                  <img
                    src={img.src}
                    alt={img.alt || product.title}
                    className="w-full h-full object-contain mix-blend-multiply"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right: Details & Purchase */}
        <div className="lg:col-span-5 space-y-5 sm:space-y-6 min-w-0">
          <div className="min-w-0">
            <div className="text-xs font-bold text-[#c5c9cf] uppercase tracking-widest mb-1 font-sans">
              {product.vendor || 'SWPA Merch'}
            </div>
            <h1 className="text-3xl sm:text-5xl font-normal text-white uppercase font-bebas leading-tight tracking-wide break-words">
              {product.title}
            </h1>

            {/* Price display */}
            <div className="mt-2.5 sm:mt-3 flex flex-wrap items-baseline gap-x-3 gap-y-1">
              <span className="text-3xl sm:text-4xl font-normal text-white font-bebas tracking-wide leading-none">
                £{price}
              </span>
              <span className="text-xs font-semibold text-[#d1d5db] font-sans">
                Tax included. Direct UK Tracked Fulfillment.
              </span>
            </div>
          </div>

          {/* Color Selector */}
          {availableColors.length > 0 && (
            <div className="space-y-2 pt-2 border-t border-[#2d3137]">
              <div className="text-xs font-bold text-white uppercase tracking-wider font-sans">
                COLOUR: <span className="text-[#e5e7eb] font-normal">{selectedColor}</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {availableColors.map((col) => (
                  <button
                    key={col}
                    onClick={() => {
                      setSelectedColor(col);
                      const matchingVariant = product.variants.find(
                        (v) => v.option1 === col || v.option2 === col
                      );
                      if (matchingVariant?.featured_image?.src) {
                        setSelectedImage(matchingVariant.featured_image.src);
                      }
                    }}
                    className={`px-4 py-2 rounded text-sm font-bold uppercase transition-all font-sans ${
                      selectedColor === col
                        ? 'bg-white text-black font-extrabold'
                        : 'bg-[#181a1d] text-white border border-[#373c44] hover:border-white'
                    }`}
                  >
                    {col}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Size Selector */}
          {availableSizes.length > 0 && (
            <div className="space-y-2 pt-2 border-t border-[#2d3137]">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-white uppercase tracking-wider font-sans">
                  SIZE: <span className="text-[#e5e7eb] font-normal">{selectedSize}</span>
                </span>
                <button
                  onClick={() => setSizeGuideOpen(true)}
                  className="text-xs font-bold text-white hover:underline flex items-center gap-1 font-sans"
                >
                  <Ruler className="w-3.5 h-3.5" />
                  <span>Size guide</span>
                </button>
              </div>

              <div className="flex flex-wrap gap-2">
                {availableSizes.map((sz) => (
                  <button
                    key={sz}
                    onClick={() => setSelectedSize(sz)}
                    className={`min-w-[48px] px-4 py-2.5 rounded text-sm font-bold uppercase transition-all font-sans ${
                      selectedSize === sz
                        ? 'bg-white text-black font-black'
                        : 'bg-[#181a1d] text-white border border-[#373c44] hover:border-white'
                    }`}
                  >
                    {sz}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Quantity Stepper */}
          <div className="space-y-2 pt-2 border-t border-[#2d3137]">
            <span className="text-xs font-bold text-white uppercase tracking-wider font-sans">QUANTITY</span>
            <div className="flex items-center border border-[#454a52] bg-[#141618] rounded w-fit">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="px-4 py-2 text-white hover:bg-[#202326] font-bold text-sm"
              >
                -
              </button>
              <span className="px-4 text-sm font-bold text-white">{quantity}</span>
              <button
                onClick={() => setQuantity(quantity + 1)}
                className="px-4 py-2 text-white hover:bg-[#202326] font-bold text-sm"
              >
                +
              </button>
            </div>
          </div>

          {/* Exclusive Attendee-Only Access Gate */}
          {isDoverExclusive && (
            <div className="border-2 border-[#c8102e] bg-[#16080b] rounded-lg p-4 space-y-3 font-sans">
              <div className="flex items-center gap-2 text-[#ff4d6d] font-bold text-xs uppercase tracking-wider">
                {accessUnlocked ? <Unlock className="w-4 h-4 text-emerald-400" /> : <Lock className="w-4 h-4" />}
                <span>
                  {accessUnlocked
                    ? '✓ Verified Dover 400 Attendee — Unlocked'
                    : 'Exclusive Attendee-Only Release — You Had To Be There'}
                </span>
              </div>
              {!accessUnlocked ? (
                <>
                  <p className="text-xs text-[#e2e5ea] leading-relaxed">
                    This limited-edition <strong>Dover 400 (&ldquo;We Were There — 05.09.26&rdquo;)</strong> hoodie is{' '}
                    <strong>ONLY</strong> available to people who were physically there and received the private attendee code.
                  </p>
                  <form onSubmit={handleUnlockAccess} className="flex gap-2">
                    <input
                      type="text"
                      value={accessInput}
                      onChange={(e) => {
                        setAccessInput(e.target.value);
                        setAccessError('');
                      }}
                      placeholder="Enter Attendee Code..."
                      className="flex-1 bg-[#0b0d11] border border-[#454a52] focus:border-white rounded px-3 py-2 text-xs text-white placeholder-[#7c838d] outline-none"
                    />
                    <button
                      type="submit"
                      className="px-4 py-2 bg-[#c8102e] hover:bg-[#a60d26] text-white text-xs font-bold uppercase tracking-wider rounded transition-colors"
                    >
                      Unlock
                    </button>
                  </form>
                  {accessError && <p className="text-[11px] text-[#ff4d6d] font-semibold">{accessError}</p>}
                </>
              ) : (
                <p className="text-xs text-emerald-400 font-semibold">
                  Attendee access granted — select your size and add to cart below.
                </p>
              )}
            </div>
          )}

          {/* Snood Separate Postage & 5-Day Dye-Sublimation Notice */}
          {isSnood && (
            <div className="border border-amber-500/40 bg-amber-950/30 rounded-lg p-3.5 sm:p-4 space-y-1.5 font-sans text-xs">
              <div className="flex items-center gap-2 text-amber-300 font-bold uppercase tracking-wider">
                <Truck className="w-4 h-4 flex-shrink-0" />
                <span>Separate Postage • 5-Day Dye-Sublimation Production</span>
              </div>
              <p className="text-[#e5e7eb] leading-relaxed">
                Our SWPA Snoods are custom-made using full-coverage <strong className="text-white">dye sublimation</strong>, which takes{' '}
                <strong className="text-white">5 working days</strong> to produce and ships from a{' '}
                <strong className="text-white">second supplier</strong>. If ordered with hoodies or other items, your snood will arrive in{' '}
                <strong className="text-white">separate postage on a different day later</strong> at no extra postage cost.
              </p>
            </div>
          )}

          {/* Holiday Break — Orders Paused Notice */}
          {storePaused && (
            <div className="border-2 border-[#7f1d1d] bg-[#2a090d]/70 rounded-lg p-4 space-y-1.5 font-sans text-xs">
              <div className="text-[#fca5a5] font-extrabold uppercase tracking-wider">
                Orders Paused — Supplier Holiday Break
              </div>
              <p className="text-[#f3f4f6] leading-relaxed">
                Our UK printing suppliers are currently closed for the Christmas &amp; New Year holiday break.
                Ordering &amp; payments will reopen automatically on{' '}
                <strong className="text-white">{STORE_REOPEN_LABEL}</strong>. Feel free to browse and join our VIP
                Dispatch List below for 10% off when we reopen!
              </p>
            </div>
          )}

          {/* Supplier Holiday Closure Notice (while sales are open) */}
          {holidayNotice && (
            <div className="border border-amber-500/45 bg-amber-950/30 rounded-lg p-3.5 sm:p-4 space-y-1.5 font-sans text-xs">
              <div className="text-amber-300 font-extrabold uppercase tracking-wider">
                Holiday Delivery Notice — Currently 1–2 Weeks
              </div>
              <p className="text-[#f3f4f6] leading-relaxed">
                Due to the busy holiday season and UK supplier breaks, <strong className="text-white">delivery is currently 1–2 weeks</strong>. Orders are open 24/7 — our UK printing suppliers close{' '}
                <strong className="text-white">23rd Dec (12pm)</strong> and are{' '}
                <strong className="text-white">closed 24th–28th Dec &amp; 1st Jan</strong> (limited production 29th–31st Dec). Normal production &amp; dispatch resume{' '}
                <strong className="text-white">Monday 4th January</strong>.
              </p>
            </div>
          )}

          {/* Action Buttons */}
          <div className="space-y-3 pt-4">
            <button
              onClick={() => handleAddToCart(true)}
              disabled={storePaused || (isDoverExclusive && !accessUnlocked)}
              className={`w-full border-2 text-white font-bebas text-2xl tracking-wider uppercase py-3.5 rounded transition-all flex items-center justify-center gap-2 ${
                storePaused || (isDoverExclusive && !accessUnlocked)
                  ? 'bg-[#1a1d21] border-[#373c44] text-[#6b7280] cursor-not-allowed'
                  : 'bg-[#272b32] hover:bg-[#343942] border-white'
              }`}
            >
              {storePaused ? (
                <>
                  <Lock className="w-5 h-5" />
                  <span>ORDERS PAUSED — REOPENS 4 JAN 2027</span>
                </>
              ) : isDoverExclusive && !accessUnlocked ? (
                <>
                  <Lock className="w-5 h-5" />
                  <span>ENTER ATTENDEE CODE TO UNLOCK</span>
                </>
              ) : (
                <>
                  <ShoppingBag className="w-5 h-5" />
                  <span>{addedAnimation ? 'ADDED TO CART ✓' : 'ADD TO CART'}</span>
                </>
              )}
            </button>

            {!storePaused && (!isDoverExclusive || accessUnlocked) && (
              <Link
                href="/checkout"
                onClick={() => handleAddToCart(false)}
                className="w-full h-[50px] px-6 bg-[#0070BA] hover:bg-[#005ea6] active:bg-[#004c87] text-white transition-all rounded-full flex items-center justify-center gap-2 shadow-[0_2px_4px_rgba(0,0,0,0.2)] hover:shadow-[0_4px_10px_rgba(0,0,0,0.3)] font-sans"
              >
                <span className="text-sm font-semibold tracking-wide">
                  Buy Now — Card, Apple Pay or Google Pay
                </span>
              </Link>
            )}
          </div>

          {/* Reassurance */}
          <div className="border border-[#33373e] rounded-lg p-3.5 sm:p-4 bg-[#111316] space-y-2.5 text-xs text-[#ffffff] font-medium font-sans">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
              <div className="flex items-start sm:items-center gap-2 min-w-0">
                <CreditCard className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5 sm:mt-0" />
                <span className="leading-snug">
                  <strong className="text-emerald-400">Debit &amp; Credit Cards, Apple Pay &amp; Google Pay</strong> — no account needed
                </span>
              </div>
              <span className="inline-flex items-center gap-1 text-[9px] font-black uppercase tracking-wider pl-6 sm:pl-0 shrink-0">
                <span className="px-1.5 py-0.5 rounded bg-white text-[#1a1f71]">VISA</span>
                <span className="px-1.5 py-0.5 rounded bg-white text-[#eb001b]">Mastercard</span>
                <span className="px-1.5 py-0.5 rounded bg-white text-[#016fd0]">AMEX</span>
              </span>
            </div>
            <div className="flex items-start sm:items-center gap-2.5">
              <Truck className="w-4 h-4 text-white flex-shrink-0 mt-0.5 sm:mt-0" />
              <span className="leading-snug">
                Tracked UK Delivery (<strong className="text-white">3–7 working days</strong>) — <strong className="text-emerald-400">FREE over £60 (UK orders only)</strong> • Tracked USA shipping at checkout
              </span>
            </div>
            <div className="flex items-start sm:items-center gap-2.5">
              <ShieldCheck className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5 sm:mt-0" />
              <span className="leading-snug">100% secure encrypted checkout powered by Stripe</span>
            </div>
          </div>

          {/* Description */}
          {product.body_html && (
            <div className="pt-4 border-t border-[#2d3137] space-y-2 text-sm text-[#ffffff] leading-relaxed font-sans min-w-0 overflow-hidden">
              <h3 className="font-bebas text-2xl text-white uppercase tracking-wider">PRODUCT DESCRIPTION</h3>
              <div
                className="prose prose-invert prose-sm sm:prose-base max-w-none text-white font-medium break-words"
                dangerouslySetInnerHTML={{ __html: product.body_html }}
              />
            </div>
          )}
        </div>
      </div>

      <CompleteYourOrder variant="product" excludeHandles={[product.handle]} />

      <DropAlertInline />

      <ProductReviews productTitle={product.title} handle={product.handle} />

      <SizeGuideModal
        isOpen={sizeGuideOpen}
        onClose={() => setSizeGuideOpen(false)}
        productType={product.product_type}
        productHandle={product.handle}
      />
    </div>
  );
}
