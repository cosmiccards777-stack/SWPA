'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, CheckCircle2, Loader2, Share2, PoundSterling, ShieldCheck, Sparkles } from 'lucide-react';

export default function AmbassadorsPage() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    platform: 'TikTok',
    handle: '',
    audience: '1,000 – 10,000',
    desiredCode: '',
    notes: '',
  });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (status === 'loading') return;
    setStatus('loading');
    setMessage('');

    try {
      const res = await fetch('/api/ambassador-apply', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok || !data.success) throw new Error(data.error || 'Could not send application');
      setStatus('success');
      setMessage(data.message);
    } catch (err: any) {
      setStatus('error');
      setMessage(err.message || 'Error submitting application.');
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
      <Link
        href="/"
        className="inline-flex items-center gap-1.5 text-xs font-bold text-[#c5c9cf] hover:text-white uppercase font-sans mb-6"
      >
        <ArrowLeft className="w-3.5 h-3.5" />
        <span>Back to Store</span>
      </Link>

      <div className="swpa-patriot-accent mb-4" style={{ width: '120px', height: '6px' }} />
      <h1 className="text-4xl sm:text-6xl font-normal text-white uppercase font-bebas tracking-wider leading-none">
        SWPA AMBASSADOR PROGRAMME
      </h1>
      <p className="mt-3 text-sm text-[#c5c9cf] font-sans max-w-2xl leading-relaxed">
        Got an active TikTok, X (Twitter), Facebook group, YouTube channel, or local supporter network? Share your personal <strong className="text-white">SWPA Merch</strong> link and earn <strong className="text-emerald-400">10% cash commission</strong> on every verified merchandise sale you refer.
      </p>

      {/* How it works */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 my-8 text-xs font-sans">
        <div className="rounded-lg bg-[#141618] border border-[#2d3137] p-5 space-y-2">
          <Share2 className="w-5 h-5 text-white" />
          <strong className="text-white block uppercase tracking-wider">1. Get Your Personal Link</strong>
          <p className="text-[#aeb2b8] leading-relaxed">
            Once approved, you receive a tracked link (<code className="text-white">swpamerch.uk/?ref=yourname</code>) to put in your bio, posts, or group.
          </p>
        </div>
        <div className="rounded-lg bg-[#141618] border border-[#2d3137] p-5 space-y-2">
          <Sparkles className="w-5 h-5 text-[#ffc439]" />
          <strong className="text-white block uppercase tracking-wider">2. Followers Shop Easy</strong>
          <p className="text-[#aeb2b8] leading-relaxed">
            Your audience gets Free UK Delivery over £60, automatic multi-buy deals (2+ Hoodies Save £5 &amp; 4-Sticker Packs), and UK &amp; USA tracked shipping.
          </p>
        </div>
        <div className="rounded-lg bg-[#141618] border border-[#2d3137] p-5 space-y-2">
          <PoundSterling className="w-5 h-5 text-emerald-400" />
          <strong className="text-white block uppercase tracking-wider">3. Earn 10% Paid Monthly</strong>
          <p className="text-[#aeb2b8] leading-relaxed">
            Earn <strong className="text-white">10% on net merchandise value</strong> of every completed order through your link, paid monthly via PayPal or UK Bank Transfer.
          </p>
        </div>
      </div>

      {/* Application form */}
      <div className="bg-[#141618] border-2 border-[#33373e] rounded-xl p-6 sm:p-8">
        {status === 'success' ? (
          <div className="py-10 text-center space-y-4">
            <CheckCircle2 className="w-12 h-12 text-emerald-400 mx-auto" />
            <h2 className="text-3xl font-bebas uppercase text-white tracking-wider">APPLICATION RECEIVED</h2>
            <p className="text-sm text-[#d1d5db] font-sans max-w-md mx-auto">{message}</p>
            <Link
              href="/collections/all"
              className="inline-block bg-white text-black font-bebas text-2xl uppercase tracking-wider px-8 py-2.5 rounded hover:bg-gray-200 transition-colors"
            >
              Browse Store
            </Link>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4 text-xs font-sans">
            <h2 className="text-2xl font-bebas uppercase text-white tracking-wider border-b border-[#2d3137] pb-3">
              APPLY TO BECOME AN AMBASSADOR
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-white font-bold uppercase tracking-wider mb-1">Full Name *</label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Your name"
                  className="w-full bg-[#0a0b0d] border border-[#454a52] rounded px-4 py-3 text-white focus:outline-none focus:border-white"
                />
              </div>
              <div>
                <label className="block text-white font-bold uppercase tracking-wider mb-1">Email Address *</label>
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="you@example.com"
                  className="w-full bg-[#0a0b0d] border border-[#454a52] rounded px-4 py-3 text-white focus:outline-none focus:border-white"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-white font-bold uppercase tracking-wider mb-1">Main Platform *</label>
                <select
                  value={form.platform}
                  onChange={(e) => setForm({ ...form, platform: e.target.value })}
                  className="w-full bg-[#0a0b0d] border border-[#454a52] rounded px-4 py-3 text-white focus:outline-none focus:border-white"
                >
                  <option value="TikTok">TikTok</option>
                  <option value="Facebook / Facebook Group">Facebook / Facebook Group</option>
                  <option value="X (Twitter)">X (Twitter)</option>
                  <option value="Instagram">Instagram</option>
                  <option value="YouTube">YouTube</option>
                  <option value="Telegram / WhatsApp Community">Telegram / WhatsApp Community</option>
                  <option value="Other">Other</option>
                </select>
              </div>
              <div>
                <label className="block text-white font-bold uppercase tracking-wider mb-1">Estimated Followers / Members</label>
                <select
                  value={form.audience}
                  onChange={(e) => setForm({ ...form, audience: e.target.value })}
                  className="w-full bg-[#0a0b0d] border border-[#454a52] rounded px-4 py-3 text-white focus:outline-none focus:border-white"
                >
                  <option value="Under 1,000">Under 1,000</option>
                  <option value="1,000 – 10,000">1,000 – 10,000</option>
                  <option value="10,000 – 50,000">10,000 – 50,000</option>
                  <option value="50,000+">50,000+</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-white font-bold uppercase tracking-wider mb-1">Social Handle or Profile URL *</label>
                <input
                  type="text"
                  required
                  value={form.handle}
                  onChange={(e) => setForm({ ...form, handle: e.target.value })}
                  placeholder="e.g. @yourhandle or facebook.com/..."
                  className="w-full bg-[#0a0b0d] border border-[#454a52] rounded px-4 py-3 text-white focus:outline-none focus:border-white"
                />
              </div>
              <div>
                <label className="block text-white font-bold uppercase tracking-wider mb-1">Preferred Link Tag (Optional)</label>
                <input
                  type="text"
                  value={form.desiredCode}
                  onChange={(e) => setForm({ ...form, desiredCode: e.target.value.replace(/[^a-zA-Z0-9_-]/g, '') })}
                  placeholder="e.g. dave (swpamerch.uk/?ref=dave)"
                  className="w-full bg-[#0a0b0d] border border-[#454a52] rounded px-4 py-3 text-white font-mono focus:outline-none focus:border-white"
                />
              </div>
            </div>

            <div>
              <label className="block text-white font-bold uppercase tracking-wider mb-1">How do you plan to share SWPA Merch?</label>
              <textarea
                rows={3}
                value={form.notes}
                onChange={(e) => setForm({ ...form, notes: e.target.value })}
                placeholder="Tell us briefly about your page, group, or audience..."
                className="w-full bg-[#0a0b0d] border border-[#454a52] rounded px-4 py-3 text-white focus:outline-none focus:border-white"
              />
            </div>

            <div className="rounded bg-[#0d0f13] border border-[#2d3137] p-3 text-[11px] text-[#aeb2b8] flex items-start gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
              <span>
                <strong className="text-white">Programme Terms:</strong> 10% commission is paid monthly on completed, non-refunded merchandise sales (excluding shipping &amp; VAT/duties). Ambassador links do not stack with other 10% promo codes to protect store margins.
              </span>
            </div>

            {status === 'error' && <p className="text-red-400 font-bold">{message}</p>}

            <button
              type="submit"
              disabled={status === 'loading'}
              className="w-full sm:w-auto px-10 py-3.5 rounded bg-white hover:bg-gray-200 text-black font-bebas text-2xl tracking-wider uppercase transition-colors flex items-center justify-center gap-2 disabled:opacity-60"
            >
              {status === 'loading' ? <Loader2 className="w-5 h-5 animate-spin" /> : 'SUBMIT APPLICATION'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
