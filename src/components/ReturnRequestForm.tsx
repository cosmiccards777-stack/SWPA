'use client';

import React, { useState } from 'react';
import { CheckCircle2, Copy, Check, Loader2, Mail, Send } from 'lucide-react';

const INITIAL_FORM = {
  name: '',
  email: '',
  orderNumber: '',
  requestType: 'Refund Request',
  itemDetails: '',
  reason: '',
};

export default function ReturnRequestForm() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState('');
  const [copied, setCopied] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (status === 'loading') return;
    setStatus('loading');
    setMessage('');

    try {
      const res = await fetch('/api/return-request', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || 'Could not send return request.');
      }
      setStatus('success');
      setMessage(data.message);
    } catch (err: any) {
      setStatus('error');
      setMessage(err?.message || 'Error sending request.');
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText('sales@swpamerch.uk');
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Fallback ignored
    }
  };

  return (
    <div className="bg-[#141618] border-2 border-[#33373e] rounded-xl p-6 sm:p-8 space-y-6">
      <div className="space-y-1.5 border-b border-[#252932] pb-4">
        <div className="flex items-center gap-2 text-emerald-400 text-xs font-extrabold uppercase tracking-[0.15em] font-sans">
          <Mail className="w-4 h-4" />
          <span>Direct Support Form • Fast Reply</span>
        </div>
        <h2 className="text-3xl sm:text-4xl font-normal text-white uppercase font-bebas tracking-wider leading-none">
          Start a Return, Exchange or Refund
        </h2>
        <p className="text-xs text-[#c5c9cf] font-sans leading-relaxed">
          Fill out this quick form and it goes straight to our UK support team — no email app required.
        </p>
      </div>

      {status === 'success' ? (
        <div className="py-8 text-center space-y-4">
          <CheckCircle2 className="w-12 h-12 text-emerald-400 mx-auto" />
          <h3 className="text-3xl font-bebas uppercase text-white tracking-wider">REQUEST RECEIVED</h3>
          <p className="text-sm text-[#d1d5db] font-sans max-w-md mx-auto leading-relaxed">{message}</p>
          <p className="text-xs text-[#9ca3af] font-sans max-w-md mx-auto">
            Need to send a photo of a damaged or misprinted item? Simply reply to the confirmation email we just sent you with your photo attached.
          </p>
          <button
            type="button"
            onClick={() => {
              setForm(INITIAL_FORM);
              setStatus('idle');
              setMessage('');
            }}
            className="inline-flex items-center gap-2 bg-white text-black font-bold uppercase text-xs tracking-wider px-5 py-2.5 rounded hover:bg-gray-200 transition-colors"
          >
            Submit Another Request
          </button>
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
              <label className="block text-white font-bold uppercase tracking-wider mb-1">Order Reference *</label>
              <input
                type="text"
                required
                value={form.orderNumber}
                onChange={(e) => setForm({ ...form, orderNumber: e.target.value })}
                placeholder="e.g. SWPA-XXXXXXXX"
                className="w-full bg-[#0a0b0d] border border-[#454a52] rounded px-4 py-3 text-white focus:outline-none focus:border-white"
              />
            </div>
            <div>
              <label className="block text-white font-bold uppercase tracking-wider mb-1">Request Type *</label>
              <select
                value={form.requestType}
                onChange={(e) => setForm({ ...form, requestType: e.target.value })}
                className="w-full bg-[#0a0b0d] border border-[#454a52] rounded px-4 py-3 text-white focus:outline-none focus:border-white"
              >
                <option value="Refund Request">Refund Request</option>
                <option value="Size Exchange">Size Exchange</option>
                <option value="Missing / Undelivered Item">Missing / Undelivered Item</option>
                <option value="Damaged or Misprinted Item">Damaged or Misprinted Item</option>
                <option value="General Order Enquiry">General Order Enquiry</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-white font-bold uppercase tracking-wider mb-1">Item(s) Affected *</label>
            <input
              type="text"
              required
              value={form.itemDetails}
              onChange={(e) => setForm({ ...form, itemDetails: e.target.value })}
              placeholder="e.g. SWPA Night Patrol Hoodie — Large"
              className="w-full bg-[#0a0b0d] border border-[#454a52] rounded px-4 py-3 text-white focus:outline-none focus:border-white"
            />
          </div>

          <div>
            <label className="block text-white font-bold uppercase tracking-wider mb-1">
              Details / Replacement Size Needed *
            </label>
            <textarea
              rows={4}
              required
              value={form.reason}
              onChange={(e) => setForm({ ...form, reason: e.target.value })}
              placeholder="Tell us what happened, whether you prefer a refund or replacement, or the new size you need..."
              className="w-full bg-[#0a0b0d] border border-[#454a52] rounded px-4 py-3 text-white focus:outline-none focus:border-white"
            />
            <p className="mt-1.5 text-[11px] text-[#9ca3af] leading-relaxed">
              Need to attach a photo of a damaged or misprinted item? Submit this form first — you&apos;ll get an instant confirmation email you can reply to with photos attached.
            </p>
          </div>

          {status === 'error' && <p className="text-red-400 font-bold">{message}</p>}

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-1">
            <button
              type="submit"
              disabled={status === 'loading'}
              className="w-full sm:w-auto px-8 py-3.5 rounded bg-white hover:bg-gray-200 text-black font-bebas text-2xl tracking-wider uppercase transition-colors flex items-center justify-center gap-2 disabled:opacity-60"
            >
              {status === 'loading' ? (
                <Loader2 className="w-5 h-5 animate-spin" />
              ) : (
                <>
                  <Send className="w-4 h-4" />
                  <span>SUBMIT RETURN / REFUND REQUEST</span>
                </>
              )}
            </button>

            <div className="flex items-center gap-2 text-[11px] text-[#9ca3af]">
              <span>Or copy email:</span>
              <code className="text-white bg-[#0a0b0d] border border-[#2d3137] px-2 py-1 rounded">
                sales@swpamerch.uk
              </code>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-1 text-white hover:text-emerald-400 transition-colors font-bold"
                title="Copy sales@swpamerch.uk"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Copied' : 'Copy'}</span>
              </button>
            </div>
          </div>
        </form>
      )}
    </div>
  );
}
