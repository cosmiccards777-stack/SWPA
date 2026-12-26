'use client';

import React, { useState } from 'react';
import { Bell, CheckCircle2, Loader2 } from 'lucide-react';

export default function DropAlertInline() {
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
        throw new Error(data.error || 'Could not join drop list');
      }
      try {
        localStorage.setItem('swpa_promo_code', 'WELCOME10');
      } catch {}
      setStatus('success');
      setMessage('You’re on the early-access drop list! Code WELCOME10 (10% off) is ready for checkout.');
      setEmail('');
    } catch (err: any) {
      setStatus('error');
      setMessage(err.message || 'Something went wrong. Please try again.');
    }
  };

  return (
    <section className="mt-8 rounded-xl border border-[#33373e] bg-gradient-to-r from-[#14171f] via-[#0e1015] to-[#171014] p-4 sm:p-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1">
          <p className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-widest text-[#ff6b81] font-sans">
            <Bell className="w-3.5 h-3.5" />
            <span>VIP Early-Access Drops</span>
          </p>
          <p className="text-xl sm:text-2xl font-normal text-white uppercase font-bebas tracking-wider leading-none">
            Don&apos;t Miss Exclusive Releases Like The Dover 400 Hoodie
          </p>
          <p className="text-xs text-[#c5c9cf] font-sans leading-relaxed max-w-xl">
            Get early-access alerts before limited-run drops sell out, plus instant{' '}
            <strong className="text-emerald-400">10% off (WELCOME10)</strong> on your order.
          </p>
        </div>

        <div className="w-full md:w-auto md:min-w-[340px]">
          {status === 'success' ? (
            <div className="rounded-lg bg-emerald-950/60 border border-emerald-600/50 p-3 flex items-start gap-2.5 text-xs text-emerald-200 font-sans">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
              <span>{message}</span>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-1.5">
              <div className="flex flex-col sm:flex-row gap-2">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email for VIP drop access"
                  className="flex-1 min-w-0 bg-[#090a0c] border border-[#454a52] rounded-lg px-3.5 py-2.5 text-base sm:text-xs text-white placeholder-gray-500 font-sans focus:outline-none focus:border-white"
                />
                <button
                  type="submit"
                  disabled={status === 'loading'}
                  className="px-5 py-2.5 rounded-lg bg-[#c8102e] hover:bg-[#a60d26] text-white font-sans text-xs font-extrabold uppercase tracking-wider whitespace-nowrap transition-colors flex items-center justify-center gap-1.5 disabled:opacity-60"
                >
                  {status === 'loading' ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Get Early Access'}
                </button>
              </div>
              {status === 'error' && (
                <p className="text-[11px] text-red-400 font-sans font-semibold">{message}</p>
              )}
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
