'use client';

import React, { useState } from 'react';
import { CheckCircle2, Loader2 } from 'lucide-react';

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
      setMessage('WELCOME10 (10% off) unlocked.');
      setEmail('');
    } catch (err: any) {
      setStatus('error');
      setMessage(err.message || 'Please try again.');
    }
  };

  return (
    <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 mt-14">
      <div className="border-t border-white/10 pt-10 pb-2 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-1">
          <h3 className="text-2xl sm:text-3xl font-normal text-white uppercase font-bebas tracking-wider leading-none">
            VIP Drop List
          </h3>
          <p className="text-xs text-[#9ca3af] font-sans">
            Early access to limited drops + 10% off your first order.
          </p>
        </div>

        <div className="w-full md:w-auto md:min-w-[380px]">
          {status === 'success' ? (
            <div className="flex items-center gap-2 text-xs text-emerald-400 font-sans font-medium">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>{message}</span>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-1.5">
              <div className="flex gap-2">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email address"
                  className="flex-1 min-w-0 bg-[#0d0e11] border border-white/15 focus:border-white rounded-md px-3.5 py-2.5 text-base sm:text-xs text-white placeholder-[#7c838d] font-sans outline-none"
                />
                <button
                  type="submit"
                  disabled={status === 'loading'}
                  className="px-5 py-2.5 rounded-md bg-white hover:bg-gray-200 text-black font-sans text-xs font-bold uppercase tracking-wider transition-colors flex items-center justify-center shrink-0 disabled:opacity-60"
                >
                  {status === 'loading' ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Join'}
                </button>
              </div>
              {status === 'error' && (
                <p className="text-[11px] text-red-400 font-sans">{message}</p>
              )}
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
