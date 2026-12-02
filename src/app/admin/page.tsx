'use client';

export const dynamic = 'force-dynamic';

import React, { useState, useMemo, useEffect } from 'react';
import { Lock, RefreshCw, Download, Copy, Check, PoundSterling, AlertCircle, LogOut } from 'lucide-react';

interface AdminOrder {
  id: string;
  externalId: string;
  createdAt: string;
  status: string;
  isPaid: boolean;
  buyer: string;
  country: string;
  itemCount: number;
  retailSubtotal: number;
  estCustomerShipping: number;
  estGrossPaid: number;
  inkTotal: number;
  estPayPalFee: number;
  estNetProfit: number;
}

function getMonthKey(iso: string): string {
  if (!iso || iso.length < 7) return 'unknown';
  return iso.slice(0, 7); // YYYY-MM
}

function formatMonthLabel(ym: string): string {
  if (ym === 'all') return 'All Time';
  const [y, m] = ym.split('-');
  const d = new Date(Number(y), Number(m) - 1, 1);
  return d.toLocaleDateString('en-GB', { month: 'long', year: 'numeric' });
}

export default function PrivateAdminDashboard() {
  const [password, setPassword] = useState('');
  const [authedPassword, setAuthedPassword] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [warning, setWarning] = useState<string | null>(null);
  const [orders, setOrders] = useState<AdminOrder[]>([]);
  const [selectedMonth, setSelectedMonth] = useState<string>(new Date().toISOString().slice(0, 7));
  const [includeUnpaid, setIncludeUnpaid] = useState(false);

  // Partner profit-share percentage (defaults to 10% You / 90% Chris; one-click switch to 15% / 85% in New Year)
  const [yourSharePct, setYourSharePct] = useState<number>(10);

  useEffect(() => {
    try {
      const saved = localStorage.getItem('swpa_admin_share_pct');
      const parsed = saved ? Number(saved) : NaN;
      if (!isNaN(parsed) && parsed >= 0 && parsed <= 100) {
        setYourSharePct(parsed);
      }
    } catch {}
  }, []);

  const updateSharePct = (pct: number) => {
    const clamped = Math.max(0, Math.min(100, pct));
    setYourSharePct(clamped);
    try {
      localStorage.setItem('swpa_admin_share_pct', String(clamped));
    } catch {}
  };

  const chrisSharePct = Number((100 - yourSharePct).toFixed(2));

  // Manual monthly adjustments (saved cleanly in state for P&L precision)
  const [extraRevenue, setExtraRevenue] = useState('0');
  const [refunds, setRefunds] = useState('0');
  const [operatingExpenses, setOperatingExpenses] = useState('0');
  const [ambassadorPayouts, setAmbassadorPayouts] = useState('0');
  const [workingBuffer, setWorkingBuffer] = useState('0');
  const [copied, setCopied] = useState(false);

  const fetchOrders = async (pw: string) => {
    setLoading(true);
    setError(null);
    setWarning(null);
    try {
      const res = await fetch(`/api/admin/orders?p=${encodeURIComponent(pw)}`, {
        headers: { 'x-admin-password': pw },
      });
      const text = await res.text();
      let data: any;
      try {
        data = JSON.parse(text);
      } catch {
        throw new Error(`Deployment in progress (HTTP ${res.status}). Please wait a few seconds and try again.`);
      }

      if (!res.ok || !data.success) {
        throw new Error(data.error || 'Authentication failed');
      }
      setAuthedPassword(pw);
      setOrders(data.orders || []);
      setWarning(data.warning || null);
    } catch (err: any) {
      setError(err.message || 'Could not load dashboard');
      setAuthedPassword(null);
    } finally {
      setLoading(false);
    }
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!password.trim()) return;
    fetchOrders(password.trim());
  };

  const months = useMemo(() => {
    const set = new Set<string>([new Date().toISOString().slice(0, 7)]);
    for (const o of orders) {
      const mk = getMonthKey(o.createdAt);
      if (mk !== 'unknown') set.add(mk);
    }
    return ['all', ...Array.from(set).sort().reverse()];
  }, [orders]);

  const filteredOrders = useMemo(() => {
    return orders.filter((o) => {
      if (!includeUnpaid && !o.isPaid) return false;
      if (o.externalId.startsWith('SWPA-DRYRUN-')) return false;
      if (selectedMonth !== 'all' && getMonthKey(o.createdAt) !== selectedMonth) return false;
      return true;
    });
  }, [orders, selectedMonth, includeUnpaid]);

  const totals = useMemo(() => {
    const grossOrders = filteredOrders.reduce((s, o) => s + o.estGrossPaid, 0);
    const inkCost = filteredOrders.reduce((s, o) => s + o.inkTotal, 0);
    const paypalFees = filteredOrders.reduce((s, o) => s + o.estPayPalFee, 0);
    const extra = parseFloat(extraRevenue) || 0;
    const ref = parseFloat(refunds) || 0;
    const opex = parseFloat(operatingExpenses) || 0;
    const amb = parseFloat(ambassadorPayouts) || 0;
    const buf = parseFloat(workingBuffer) || 0;

    const totalRevenue = grossOrders + extra;
    const netProfit = totalRevenue - inkCost - paypalFees - ref - opex - amb;
    const distributable = Math.max(0, netProfit - buf);
    const chrisShare = distributable * (chrisSharePct / 100);
    const yourShare = distributable * (yourSharePct / 100);
    const yourShareAt15 = distributable * 0.15;
    const profitMargin = totalRevenue > 0 ? (netProfit / totalRevenue) * 100 : 0;

    return {
      orderCount: filteredOrders.length,
      unitCount: filteredOrders.reduce((s, o) => s + o.itemCount, 0),
      totalRevenue,
      inkCost,
      paypalFees,
      ref,
      opex,
      amb,
      buf,
      netProfit,
      profitMargin,
      distributable,
      chrisShare,
      yourShare,
      yourShareAt15,
    };
  }, [filteredOrders, extraRevenue, refunds, operatingExpenses, ambassadorPayouts, workingBuffer, yourSharePct, chrisSharePct]);

  const copySummary = () => {
    const text = [
      `SWPA Merch — Monthly Profit & Loss (${formatMonthLabel(selectedMonth)})`,
      `Orders: ${totals.orderCount} (${totals.unitCount} items)`,
      `Gross Revenue: £${totals.totalRevenue.toFixed(2)}`,
      `Supplier Fulfillment & Shipping: -£${totals.inkCost.toFixed(2)}`,
      `Est. PayPal Fees: -£${totals.paypalFees.toFixed(2)}`,
      totals.ref > 0 ? `Refunds: -£${totals.ref.toFixed(2)}` : null,
      totals.opex > 0 ? `Operating Expenses: -£${totals.opex.toFixed(2)}` : null,
      totals.amb > 0 ? `Ambassador Commissions: -£${totals.amb.toFixed(2)}` : null,
      `Net Profit: £${totals.netProfit.toFixed(2)} (${totals.profitMargin.toFixed(1)}% margin)`,
      totals.buf > 0 ? `Retained Working Buffer: -£${totals.buf.toFixed(2)}` : null,
      `---`,
      `Distributable Profit: £${totals.distributable.toFixed(2)}`,
      `Chris (${chrisSharePct}%): £${totals.chrisShare.toFixed(2)}`,
      `Your Share (${yourSharePct}%): £${totals.yourShare.toFixed(2)}`,
    ]
      .filter(Boolean)
      .join('\n');

    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const exportCsv = () => {
    const header = [
      'Order ID',
      'SWPA Ref',
      'Date',
      'Customer',
      'Country',
      'Status',
      'Units',
      'Gross Paid',
      'Supplier Cost',
      'Est PayPal Fee',
      'Est Net Profit',
      `Chris (${chrisSharePct}%)`,
      `You (${yourSharePct}%)`,
    ];
    const rows = filteredOrders.map((o) => {
      const posProfit = Math.max(0, o.estNetProfit);
      return [
        o.id,
        o.externalId,
        o.createdAt,
        `"${o.buyer.replace(/"/g, '""')}"`,
        `"${o.country}"`,
        o.status,
        o.itemCount,
        o.estGrossPaid.toFixed(2),
        o.inkTotal.toFixed(2),
        o.estPayPalFee.toFixed(2),
        o.estNetProfit.toFixed(2),
        (posProfit * (chrisSharePct / 100)).toFixed(2),
        (posProfit * (yourSharePct / 100)).toFixed(2),
      ];
    });
    const csv = [header.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `swpa-merch-pnl-${selectedMonth}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  if (!authedPassword) {
    return (
      <div className="max-w-md mx-auto px-4 py-24">
        <div className="bg-[#141618] border-2 border-[#33373e] rounded-xl p-8 space-y-6 shadow-2xl">
          <div className="text-center space-y-2">
            <div className="w-12 h-12 rounded-full bg-[#1e2229] border border-[#3a3f47] flex items-center justify-center mx-auto">
              <Lock className="w-5 h-5 text-white" />
            </div>
            <h1 className="text-3xl font-bebas uppercase tracking-wider text-white">PRIVATE ACCOUNTS DASHBOARD</h1>
            <p className="text-xs text-[#aeb2b8] font-sans">Restricted to SWPA Merch internal accounting.</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4 font-sans">
            <input
              type="password"
              required
              autoFocus
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter admin password"
              className="w-full bg-[#0a0b0d] border border-[#454a52] rounded px-4 py-3 text-sm text-white focus:outline-none focus:border-white"
            />
            {error && (
              <div className="p-3 rounded bg-red-950/80 border border-red-600 text-xs text-red-200 flex items-start gap-2">
                <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
                <span>{error}</span>
              </div>
            )}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-white hover:bg-gray-200 text-black font-bebas text-2xl tracking-wider uppercase py-3 rounded transition-colors disabled:opacity-60"
            >
              {loading ? 'VERIFYING...' : 'UNLOCK DASHBOARD'}
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8 font-sans">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#2d3137] pb-6">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-widest text-emerald-400">Private Internal Accounting</span>
          <h1 className="text-4xl sm:text-5xl font-bebas uppercase tracking-wider text-white leading-none mt-1">
            SWPA PROFIT &amp; {chrisSharePct}/{yourSharePct} PARTNER TRACKER
          </h1>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex items-center bg-[#141618] border border-[#454a52] rounded p-0.5 text-[11px] font-bold">
            <button
              type="button"
              onClick={() => updateSharePct(10)}
              className={`px-2.5 py-1.5 rounded transition-colors ${
                yourSharePct === 10 ? 'bg-emerald-500 text-black font-black' : 'text-[#c5c9cf] hover:text-white'
              }`}
            >
              10% Tier
            </button>
            <button
              type="button"
              onClick={() => updateSharePct(15)}
              className={`px-2.5 py-1.5 rounded transition-colors ${
                yourSharePct === 15 ? 'bg-emerald-500 text-black font-black' : 'text-[#c5c9cf] hover:text-white'
              }`}
            >
              15% Tier
            </button>
          </div>
          <select
            value={selectedMonth}
            onChange={(e) => setSelectedMonth(e.target.value)}
            className="bg-[#141618] border border-[#454a52] text-white text-xs font-bold rounded px-3 py-2 focus:outline-none focus:border-white"
          >
            {months.map((m) => (
              <option key={m} value={m}>{formatMonthLabel(m)}</option>
            ))}
          </select>
          <button
            onClick={() => fetchOrders(authedPassword)}
            disabled={loading}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded bg-[#1e2229] hover:bg-[#2a2f38] border border-[#3a3f47] text-xs font-bold text-white"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
            <span>Sync Live</span>
          </button>
          <button
            onClick={() => { setAuthedPassword(null); setPassword(''); setOrders([]); }}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded bg-[#141618] hover:bg-red-950/60 border border-[#3a3f47] text-xs font-bold text-[#c5c9cf] hover:text-white"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Lock</span>
          </button>
        </div>
      </div>

      {/* Sync warning banner (if Inkthreadable API returned an error or timeout) */}
      {warning && (
        <div className="p-4 rounded-xl bg-amber-950/60 border border-amber-500/50 text-xs text-amber-200 flex items-start gap-2.5">
          <AlertCircle className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5" />
          <div>
            <strong className="text-white uppercase tracking-wider block mb-0.5">Live Order Sync Notice</strong>
            <span>{warning}</span>
          </div>
        </div>
      )}

      {/* Revenue, Net Profit & Partner Share Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-xl bg-[#141618] border-2 border-[#33373e] p-6">
          <span className="text-xs font-bold uppercase tracking-wider text-[#aeb2b8]">Total Revenue</span>
          <div className="text-5xl font-bebas text-white mt-2">£{totals.totalRevenue.toFixed(2)}</div>
          <p className="text-xs text-[#8f959d] mt-1">
            {totals.orderCount} paid orders • {totals.unitCount} items
          </p>
        </div>

        <div className="rounded-xl bg-[#141618] border-2 border-[#33373e] p-6">
          <span className="text-xs font-bold uppercase tracking-wider text-[#aeb2b8]">Net Distributable Profit</span>
          <div className="text-5xl font-bebas text-white mt-2">£{totals.distributable.toFixed(2)}</div>
          <p className="text-xs text-[#8f959d] mt-1">
            {totals.profitMargin.toFixed(1)}% margin • Costs £{(totals.inkCost + totals.paypalFees).toFixed(2)}
          </p>
        </div>

        <div className="rounded-xl bg-[#111827] border-2 border-[#2563eb]/50 p-6">
          <span className="text-xs font-bold uppercase tracking-wider text-blue-300">
            Chris — {chrisSharePct}% Share
          </span>
          <div className="text-5xl font-bebas text-white mt-2">£{totals.chrisShare.toFixed(2)}</div>
          <p className="text-xs text-blue-200/70 mt-1">Owner share for {formatMonthLabel(selectedMonth)}</p>
        </div>

        <div className="rounded-xl bg-[#0d1f18] border-2 border-emerald-500/60 p-6">
          <span className="text-xs font-bold uppercase tracking-wider text-emerald-300">
            Your Share — {yourSharePct}%
          </span>
          <div className="text-5xl font-bebas text-emerald-400 mt-2">£{totals.yourShare.toFixed(2)}</div>
          <p className="text-xs text-emerald-200/70 mt-1">
            {yourSharePct === 10
              ? `At 15% New Year tier: £${totals.yourShareAt15.toFixed(2)}`
              : `15% growth tier active (${formatMonthLabel(selectedMonth)})`}
          </p>
        </div>
      </div>

      {/* P&L Breakdown + Manual Adjustments */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-5 bg-[#141618] border border-[#2d3137] rounded-xl p-6 space-y-4">
          <h2 className="text-2xl font-bebas uppercase tracking-wider text-white border-b border-[#2d3137] pb-2">
            MONTHLY ADJUSTMENTS (£)
          </h2>
          <div className="grid grid-cols-2 gap-3 text-xs">
            <div>
              <label className="block text-[#c5c9cf] font-bold mb-1">Supporter Boosts / Extra (+)</label>
              <input type="number" step="0.01" value={extraRevenue} onChange={(e) => setExtraRevenue(e.target.value)} className="w-full bg-[#0a0b0d] border border-[#454a52] rounded px-3 py-2 text-white" />
            </div>
            <div>
              <label className="block text-[#c5c9cf] font-bold mb-1">Customer Refunds (-)</label>
              <input type="number" step="0.01" value={refunds} onChange={(e) => setRefunds(e.target.value)} className="w-full bg-[#0a0b0d] border border-[#454a52] rounded px-3 py-2 text-white" />
            </div>
            <div>
              <label className="block text-[#c5c9cf] font-bold mb-1">Operating / Ad Costs (-)</label>
              <input type="number" step="0.01" value={operatingExpenses} onChange={(e) => setOperatingExpenses(e.target.value)} className="w-full bg-[#0a0b0d] border border-[#454a52] rounded px-3 py-2 text-white" />
            </div>
            <div>
              <label className="block text-[#c5c9cf] font-bold mb-1">Ambassador Payouts (-)</label>
              <input type="number" step="0.01" value={ambassadorPayouts} onChange={(e) => setAmbassadorPayouts(e.target.value)} className="w-full bg-[#0a0b0d] border border-[#454a52] rounded px-3 py-2 text-white" />
            </div>
            <div className="col-span-2">
              <label className="block text-[#c5c9cf] font-bold mb-1">Retained PayPal Working Buffer (-)</label>
              <input type="number" step="0.01" value={workingBuffer} onChange={(e) => setWorkingBuffer(e.target.value)} className="w-full bg-[#0a0b0d] border border-[#454a52] rounded px-3 py-2 text-white" />
            </div>
          </div>
          <label className="flex items-center gap-2 text-xs text-[#aeb2b8] pt-1 cursor-pointer">
            <input type="checkbox" checked={includeUnpaid} onChange={(e) => setIncludeUnpaid(e.target.checked)} />
            <span>Include unpaid Inkthreadable orders</span>
          </label>
        </div>

        <div className="lg:col-span-7 bg-[#141618] border border-[#2d3137] rounded-xl p-6 flex flex-col justify-between space-y-4">
          <div className="space-y-3 text-xs">
            <h2 className="text-2xl font-bebas uppercase tracking-wider text-white border-b border-[#2d3137] pb-2 flex items-center gap-2">
              <PoundSterling className="w-5 h-5 text-emerald-400" />
              <span>PROFIT &amp; LOSS STATEMENT ({formatMonthLabel(selectedMonth)})</span>
            </h2>
            <div className="flex justify-between text-[#d1d5db]"><span>Gross Revenue (Orders + Extra)</span><strong className="text-white">£{totals.totalRevenue.toFixed(2)}</strong></div>
            <div className="flex justify-between text-[#d1d5db]"><span>Inkthreadable Production, VAT &amp; Shipping</span><strong className="text-red-300">-£{totals.inkCost.toFixed(2)}</strong></div>
            <div className="flex justify-between text-[#d1d5db]"><span>Estimated PayPal UK Business Fees (2.9% + £0.30)</span><strong className="text-red-300">-£{totals.paypalFees.toFixed(2)}</strong></div>
            {totals.ref > 0 && <div className="flex justify-between text-[#d1d5db]"><span>Refunds</span><strong className="text-red-300">-£{totals.ref.toFixed(2)}</strong></div>}
            {totals.opex > 0 && <div className="flex justify-between text-[#d1d5db]"><span>Operating &amp; Ad Expenses</span><strong className="text-red-300">-£{totals.opex.toFixed(2)}</strong></div>}
            {totals.amb > 0 && <div className="flex justify-between text-[#d1d5db]"><span>Ambassador Commissions</span><strong className="text-red-300">-£{totals.amb.toFixed(2)}</strong></div>}
            <div className="border-t border-[#2d3137] pt-3 flex justify-between text-sm font-bold">
              <span className="text-white">Net Profit</span>
              <span className="text-emerald-400">£{totals.netProfit.toFixed(2)}</span>
            </div>
          </div>

          <div className="flex flex-wrap gap-3 pt-2">
            <button
              onClick={copySummary}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded bg-white hover:bg-gray-200 text-black text-xs font-black uppercase tracking-wider"
            >
              {copied ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
              <span>{copied ? 'Copied P&L for Chris!' : 'Copy Monthly Statement'}</span>
            </button>
            <button
              onClick={exportCsv}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded bg-[#23272f] hover:bg-[#313640] text-white border border-[#454a52] text-xs font-bold uppercase tracking-wider"
            >
              <Download className="w-4 h-4" />
              <span>Export CSV</span>
            </button>
          </div>
        </div>
      </div>

      {/* Itemised Order Table */}
      <div className="bg-[#141618] border border-[#2d3137] rounded-xl overflow-hidden">
        <div className="px-6 py-4 border-b border-[#2d3137]">
          <h2 className="text-2xl font-bebas uppercase tracking-wider text-white">SYNCED ORDERS ({filteredOrders.length})</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#0e1013] text-[#aeb2b8] uppercase border-b border-[#2d3137]">
              <tr>
                <th className="px-4 py-3">Order</th>
                <th className="px-4 py-3">Date</th>
                <th className="px-4 py-3">Customer</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3 text-right">Gross</th>
                <th className="px-4 py-3 text-right">Inkthreadable</th>
                <th className="px-4 py-3 text-right">Est. PayPal</th>
                <th className="px-4 py-3 text-right">Est. Profit</th>
                <th className="px-4 py-3 text-right text-blue-300">Chris ({chrisSharePct}%)</th>
                <th className="px-4 py-3 text-right text-emerald-300">You ({yourSharePct}%)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#23262a]">
              {filteredOrders.length === 0 ? (
                <tr>
                  <td colSpan={10} className="px-4 py-10 text-center text-[#8f959d]">No paid orders found for {formatMonthLabel(selectedMonth)}.</td>
                </tr>
              ) : (
                filteredOrders.map((o) => {
                  const posProfit = Math.max(0, o.estNetProfit);
                  return (
                    <tr key={o.id} className="hover:bg-[#1a1d22]">
                      <td className="px-4 py-3 font-mono text-white">#{o.id}</td>
                      <td className="px-4 py-3 text-[#c5c9cf]">{o.createdAt.slice(0, 10)}</td>
                      <td className="px-4 py-3 text-white font-semibold">{o.buyer} <span className="text-[#8f959d] font-normal">({o.itemCount})</span></td>
                      <td className="px-4 py-3"><span className="px-2 py-0.5 rounded bg-[#23272f] text-emerald-400 uppercase text-[10px] font-bold">{o.status}</span></td>
                      <td className="px-4 py-3 text-right text-white font-bold">£{o.estGrossPaid.toFixed(2)}</td>
                      <td className="px-4 py-3 text-right text-red-300">-£{o.inkTotal.toFixed(2)}</td>
                      <td className="px-4 py-3 text-right text-red-300">-£{o.estPayPalFee.toFixed(2)}</td>
                      <td className="px-4 py-3 text-right text-white font-bold">£{o.estNetProfit.toFixed(2)}</td>
                      <td className="px-4 py-3 text-right text-blue-300 font-semibold">£{(posProfit * (chrisSharePct / 100)).toFixed(2)}</td>
                      <td className="px-4 py-3 text-right text-emerald-400 font-bold">£{(posProfit * (yourSharePct / 100)).toFixed(2)}</td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
