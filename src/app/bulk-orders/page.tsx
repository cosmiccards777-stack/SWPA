'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, CheckCircle2, Loader2, Users, ShieldCheck, Truck } from 'lucide-react';

export default function BulkOrdersPage() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    quantity: '10–25 items',
    items: 'Hoodies & T-Shirts',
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
      const res = await fetch('/api/bulk-inquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok || !data.success) throw new Error(data.error || 'Could not send quote request');
      setStatus('success');
      setMessage(data.message);
    } catch (err: any) {
      setStatus('error');
      setMessage(err.message || 'Error sending request.');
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
        GROUP &amp; BULK ORDERS (10+ ITEMS)
      </h1>
      <p className="mt-3 text-sm text-[#c5c9cf] font-sans max-w-2xl leading-relaxed">
        Ordering for a local branch, rally, event, or group of supporters? Request a custom bulk quote for 10+ hoodies, tees, snoods, or car stickers with tiered group savings and single-parcel tracked delivery.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 my-8 text-xs font-sans">
        <div className="rounded-lg bg-[#141618] border border-[#2d3137] p-4 flex items-start gap-3">
          <Users className="w-5 h-5 text-white flex-shrink-0" />
          <div>
            <strong className="text-white block uppercase">Tiered Group Savings</strong>
            <span className="text-[#aeb2b8]">Better unit pricing starting from 10+ items</span>
          </div>
        </div>
        <div className="rounded-lg bg-[#141618] border border-[#2d3137] p-4 flex items-start gap-3">
          <Truck className="w-5 h-5 text-white flex-shrink-0" />
          <div>
            <strong className="text-white block uppercase">Fast UK &amp; USA Delivery</strong>
            <span className="text-[#aeb2b8]">Tracked courier delivery direct to your organiser</span>
          </div>
        </div>
        <div className="rounded-lg bg-[#141618] border border-[#2d3137] p-4 flex items-start gap-3">
          <ShieldCheck className="w-5 h-5 text-emerald-400 flex-shrink-0" />
          <div>
            <strong className="text-white block uppercase">24-Hour Quote Reply</strong>
            <span className="text-[#aeb2b8]">Direct reply from sales@swpamerch.uk</span>
          </div>
        </div>
      </div>

      <div className="bg-[#141618] border-2 border-[#33373e] rounded-xl p-6 sm:p-8">
        {status === 'success' ? (
          <div className="py-10 text-center space-y-4">
            <CheckCircle2 className="w-12 h-12 text-emerald-400 mx-auto" />
            <h2 className="text-3xl font-bebas uppercase text-white tracking-wider">QUOTE REQUEST SENT</h2>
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
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-white font-bold uppercase tracking-wider mb-1">Your Name *</label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Full name"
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
                <label className="block text-white font-bold uppercase tracking-wider mb-1">Phone (Optional)</label>
                <input
                  type="tel"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  placeholder="07123 456789"
                  className="w-full bg-[#0a0b0d] border border-[#454a52] rounded px-4 py-3 text-white focus:outline-none focus:border-white"
                />
              </div>
              <div>
                <label className="block text-white font-bold uppercase tracking-wider mb-1">Estimated Quantity *</label>
                <select
                  value={form.quantity}
                  onChange={(e) => setForm({ ...form, quantity: e.target.value })}
                  className="w-full bg-[#0a0b0d] border border-[#454a52] rounded px-4 py-3 text-white focus:outline-none focus:border-white"
                >
                  <option value="10–25 items">10–25 items</option>
                  <option value="25–50 items">25–50 items</option>
                  <option value="50–100 items">50–100 items</option>
                  <option value="100+ items">100+ items</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-white font-bold uppercase tracking-wider mb-1">Items Needed *</label>
              <input
                type="text"
                required
                value={form.items}
                onChange={(e) => setForm({ ...form, items: e.target.value })}
                placeholder="e.g. 15 Night Patrol Hoodies, 20 Classic Tees, 50 Car Stickers"
                className="w-full bg-[#0a0b0d] border border-[#454a52] rounded px-4 py-3 text-white focus:outline-none focus:border-white"
              />
            </div>

            <div>
              <label className="block text-white font-bold uppercase tracking-wider mb-1">Sizes, Target Date or Notes</label>
              <textarea
                rows={4}
                value={form.notes}
                onChange={(e) => setForm({ ...form, notes: e.target.value })}
                placeholder="Tell us rough size mix, delivery postcode, or event date..."
                className="w-full bg-[#0a0b0d] border border-[#454a52] rounded px-4 py-3 text-white focus:outline-none focus:border-white"
              />
            </div>

            {status === 'error' && (
              <p className="text-red-400 font-bold">{message}</p>
            )}

            <button
              type="submit"
              disabled={status === 'loading'}
              className="w-full sm:w-auto px-10 py-3.5 rounded bg-white hover:bg-gray-200 text-black font-bebas text-2xl tracking-wider uppercase transition-colors flex items-center justify-center gap-2 disabled:opacity-60"
            >
              {status === 'loading' ? <Loader2 className="w-5 h-5 animate-spin" /> : 'REQUEST GROUP QUOTE'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
