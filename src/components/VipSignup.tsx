'use client';

import React, { useState } from 'react';
import { Mail, CheckCircle2, Loader2, Tag } from 'lucide-react';

export default function VipSignup() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || status === 'loading') return;

    setStatus('loading');
    setMessage('');

    try {
      const res = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email.trim() }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || 'Could not subscribe');
      }
      try {
        localStorage.setItem('swpa_promo_code', 'WELCOME10');
        localStorage.setItem('swpa_vip_signed_up', '1');
        window.dispatchEvent(new Event('swpa:promo-updated'));
      } catch {}
      setStatus('success');
      setMessage('You’re in! Code WELCOME10 (10% off) has been emailed and auto-applied for checkout.');
      setEmail('');
    } catch (err: any) {
      setStatus('error');
      setMessage(err.message || 'Something went wrong. Please try again.');
    }
  };

  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mt-16">
      <div className="relative overflow-hidden rounded-xl border border-[#33373e] bg-gradient-to-br from-[#13161d] via-[#0d0f13] to-[#11151d] p-6 sm:p-10 shadow-xl">
        <div className="swpa-patriot-card-top absolute top-0 left-0 right-0" style={{ height: '6px' }} />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-7 space-y-2">
            <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-widest text-emerald-400 font-sans">
              <Tag className="w-3.5 h-3.5" />
              <span>SWPA VIP Drop &amp; Dispatch List</span>
            </div>
            <h3 className="text-3xl sm:text-4xl font-normal text-white uppercase font-bebas tracking-wider leading-none">
              EARLY ACCESS TO LIMITED DROPS + 10% OFF
            </h3>
            <p className="text-xs sm:text-sm text-[#c5c9cf] font-sans leading-relaxed max-w-xl">
              Join our supporter mailing list for instant <strong className="text-white">10% off (WELCOME10)</strong> plus early-access alerts for exclusive releases like the <strong className="text-white">Dover 400 Hoodie</strong> before they sell out.
            </p>
          </div>

          <div className="lg:col-span-5">
            {status === 'success' ? (
              <div className="rounded-lg bg-emerald-950/60 border border-emerald-600/50 p-4 flex items-start gap-3 text-xs text-emerald-200 font-sans">
                <CheckCircle2 className="w-5 h-5 text-emerald-400 flex-shrink-0 mt-0.5" />
                <div>
                  <strong className="text-white block text-sm mb-0.5">Code Unlocked: WELCOME10</strong>
                  <span>{message}</span>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-2.5">
                <div className="flex flex-col sm:flex-row gap-2">
                  <div className="relative flex-1">
                    <Mail className="w-4 h-4 text-[#8f959d] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Enter your email address"
                      className="w-full bg-[#090a0c] border border-[#454a52] rounded pl-10 pr-4 py-3 text-base sm:text-xs text-white placeholder-gray-400 font-sans focus:outline-none focus:border-white"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={status === 'loading'}
                    className="px-6 py-3 rounded bg-white hover:bg-gray-200 text-black font-bebas text-xl tracking-wider uppercase transition-colors flex items-center justify-center gap-2 whitespace-nowrap disabled:opacity-60"
                  >
                    {status === 'loading' ? <Loader2 className="w-4 h-4 animate-spin" /> : 'UNLOCK 10% OFF'}
                  </button>
                </div>
                {status === 'error' && (
                  <p className="text-[11px] text-red-400 font-sans font-semibold">{message}</p>
                )}
                <p className="text-[10px] text-[#8f959d] font-sans">
                  No spam ever. Unsubscribe anytime. Discount applies to merchandise (UK &amp; USA orders).
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
