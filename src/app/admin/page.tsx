'use client';

export const dynamic = 'force-dynamic';

import React, { useState, useMemo, useEffect } from 'react';
import Link from 'next/link';
import {
  Lock,
  Mail,
  RefreshCw,
  Download,
  Copy,
  Check,
  PoundSterling,
  AlertCircle,
  LogOut,
  FileSpreadsheet,
  Printer,
  Truck,
  Package,
  CheckCircle2,
  Clock,
  ExternalLink,
  Wallet,
  Plus,
  Trash2,
  ShieldCheck,
} from 'lucide-react';

interface PayPalBalanceInfo {
  currency: string;
  available: number;
  withheld: number;
  total: number;
  asOfTime: string | null;
}

interface PartnerWithdrawal {
  id: string;
  date: string;
  partner: 'Chris' | 'Jack';
  amount: number;
  note: string;
}

interface AdminOrder {
  id: string;
  externalId: string;
  createdAt: string;
  paidAt?: string | null;
  status: string;
  isPaid: boolean;
  buyer: string;
  country: string;
  city?: string;
  postcode?: string;
  itemCount: number;
  itemsSummary?: string;
  trackingNumber?: string;
  trackingUrl?: string;
  carrier?: string;
  retailSubtotal: number;
  discountApplied?: number;
  estCustomerShipping: number;
  estGrossPaid: number;
  paypalVerified?: boolean;
  inkSubtotal?: number;
  inkShipping?: number;
  inkVat?: number;
  inkTotal: number;
  estPayPalFee: number;
  estNetProfit: number;
  marginPct?: number;
}

function getMonthKey(iso: string): string {
  if (!iso || iso.length < 7) return 'unknown';
  return iso.slice(0, 7); // YYYY-MM
}

/** UK HMRC Tax Year runs 6 April -> 5 April (e.g. 2026-11-29 -> "2026/27") */
function getUkTaxYear(iso: string): string {
  if (!iso || iso.length < 10) return 'Unknown';
  const y = Number(iso.slice(0, 4));
  const m = Number(iso.slice(5, 7));
  const d = Number(iso.slice(8, 10));
  if (!y || !m || !d) return 'Unknown';
  const startYear = m > 4 || (m === 4 && d >= 6) ? y : y - 1;
  return `${startYear}/${String((startYear + 1) % 100).padStart(2, '0')}`;
}

function formatPeriodLabel(period: string): string {
  if (period === 'all') return 'All Time';
  if (period.startsWith('tax:')) {
    const ty = period.slice(4);
    return `UK Tax Year ${ty}`;
  }
  const [y, m] = period.split('-');
  const d = new Date(Number(y), Number(m) - 1, 1);
  return d.toLocaleDateString('en-GB', { month: 'long', year: 'numeric' });
}

interface OrderProgress {
  step: 1 | 2 | 3 | 4; // 1=Paid, 2=In Production, 3=Shipped, 4=Delivered
  label: string;
  badgeClass: string;
  barClass: string;
  isIssue?: boolean;
}

function getOrderProgress(rawStatus: string): OrderProgress {
  const s = (rawStatus || '').toLowerCase().trim();
  if (s.includes('cancel') || s.includes('refund') || s.includes('hold') || s.includes('query')) {
    return {
      step: 1,
      label: rawStatus || 'On Hold',
      badgeClass: 'bg-red-950/80 text-red-300 border border-red-500/40',
      barClass: 'bg-red-500',
      isIssue: true,
    };
  }
  if (s.includes('deliver') || s.includes('complet')) {
    return {
      step: 4,
      label: 'Delivered',
      badgeClass: 'bg-emerald-950/80 text-emerald-300 border border-emerald-500/50',
      barClass: 'bg-emerald-400',
    };
  }
  if (s.includes('ship') || s.includes('dispatch') || s.includes('transit')) {
    return {
      step: 3,
      label: 'Shipped',
      badgeClass: 'bg-sky-950/80 text-sky-300 border border-sky-500/50',
      barClass: 'bg-sky-400',
    };
  }
  if (
    s.includes('print') ||
    s.includes('stock') ||
    s.includes('quality') ||
    s.includes('progress') ||
    s.includes('produc')
  ) {
    return {
      step: 2,
      label: 'In Production',
      badgeClass: 'bg-amber-950/80 text-amber-300 border border-amber-500/50',
      barClass: 'bg-amber-400',
    };
  }
  return {
    step: 1,
    label: rawStatus ? rawStatus : 'Paid / Queued',
    badgeClass: 'bg-[#1f2430] text-indigo-300 border border-indigo-500/40',
    barClass: 'bg-indigo-400',
  };
}

const PROGRESS_STAGES = ['Paid', 'In Production', 'Shipped', 'Delivered'] as const;

type ShareMode = 'auto' | 10 | 12.5 | 15;

/**
 * Agreed SWPA Merch equity & profit-share vesting schedule for Jack:
 * - Up to 31 Dec 2026: 10% Jack / 90% Chris
 * - 1 Jan 2027 – 28 Feb 2027: 12.5% Jack / 87.5% Chris
 * - From 1 Mar 2027 onwards (locked in): 15% Jack / 85% Chris
 */
function getScheduledJackPct(isoDate?: string): 10 | 12.5 | 15 {
  const day = (isoDate || new Date().toISOString()).slice(0, 10);
  if (day >= '2027-03-01') return 15;
  if (day >= '2027-01-01') return 12.5;
  return 10;
}

function getPeriodFallbackDate(period: string): string {
  if (period === 'all' || period.startsWith('tax:')) {
    return new Date().toISOString().slice(0, 10);
  }
  return `${period}-15`;
}

export default function PrivateAdminDashboard() {
  const [password, setPassword] = useState('');
  const [authedPassword, setAuthedPassword] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [warning, setWarning] = useState<string | null>(null);
  const [orders, setOrders] = useState<AdminOrder[]>([]);
  const [paypalBalance, setPaypalBalance] = useState<PayPalBalanceInfo | null>(null);
  const [paypalBalanceNote, setPaypalBalanceNote] = useState<string | null>(null);
  // Default to 'all' so every order is visible immediately upon login
  const [selectedPeriod, setSelectedPeriod] = useState<string>('all');
  const [includeUnpaid, setIncludeUnpaid] = useState(false);

  // Partner withdrawals & £50 liquid refund reserve (persisted in browser localStorage)
  const [withdrawals, setWithdrawals] = useState<PartnerWithdrawal[]>([]);
  const [wdPartner, setWdPartner] = useState<'Chris' | 'Jack'>('Jack');
  const [wdAmount, setWdAmount] = useState('');
  const [wdDate, setWdDate] = useState(() => new Date().toISOString().slice(0, 10));
  const [wdNote, setWdNote] = useState('');

  // 'auto' applies the exact contractual date-based tier to every order (10% -> 12.5% Jan 1 -> 15% Mar 1)
  const [shareMode, setShareMode] = useState<ShareMode>('auto');

  useEffect(() => {
    try {
      const saved = localStorage.getItem('swpa_admin_share_mode');
      if (saved === 'auto') setShareMode('auto');
      else if (saved === '10') setShareMode(10);
      else if (saved === '12.5') setShareMode(12.5);
      else if (saved === '15') setShareMode(15);
    } catch {}
  }, []);

  const updateShareMode = (mode: ShareMode) => {
    setShareMode(mode);
    try {
      localStorage.setItem('swpa_admin_share_mode', String(mode));
    } catch {}
  };

  const getOrderJackPct = (isoDate?: string): number =>
    shareMode === 'auto' ? getScheduledJackPct(isoDate) : shareMode;

  const currentScheduledPct = getScheduledJackPct();
  const activeDisplayJackPct =
    shareMode === 'auto' ? getScheduledJackPct(getPeriodFallbackDate(selectedPeriod)) : shareMode;
  const activeDisplayChrisPct = Number((100 - activeDisplayJackPct).toFixed(2));

  // Manual period adjustments (default £50.00 liquid refund reserve)
  const [extraRevenue, setExtraRevenue] = useState('0');
  const [refunds, setRefunds] = useState('0');
  const [operatingExpenses, setOperatingExpenses] = useState('0');
  const [ambassadorPayouts, setAmbassadorPayouts] = useState('0');
  const [workingBuffer, setWorkingBuffer] = useState('50');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    try {
      const savedReserve = localStorage.getItem('swpa_admin_refund_reserve');
      if (savedReserve !== null) setWorkingBuffer(savedReserve);
      const savedWd = localStorage.getItem('swpa_admin_withdrawals');
      if (savedWd) {
        const parsed = JSON.parse(savedWd);
        if (Array.isArray(parsed)) setWithdrawals(parsed);
      }
    } catch {}
  }, []);

  const updateWorkingBuffer = (val: string) => {
    setWorkingBuffer(val);
    try {
      localStorage.setItem('swpa_admin_refund_reserve', val);
    } catch {}
  };

  const persistWithdrawals = (next: PartnerWithdrawal[]) => {
    setWithdrawals(next);
    try {
      localStorage.setItem('swpa_admin_withdrawals', JSON.stringify(next));
    } catch {}
  };

  const addWithdrawal = (e: React.FormEvent) => {
    e.preventDefault();
    const amt = parseFloat(wdAmount);
    if (isNaN(amt) || amt <= 0) return;
    const entry: PartnerWithdrawal = {
      id: `wd-${Date.now()}`,
      date: wdDate || new Date().toISOString().slice(0, 10),
      partner: wdPartner,
      amount: Number(amt.toFixed(2)),
      note: wdNote.trim(),
    };
    persistWithdrawals([entry, ...withdrawals]);
    setWdAmount('');
    setWdNote('');
  };

  const removeWithdrawal = (id: string) => {
    persistWithdrawals(withdrawals.filter((w) => w.id !== id));
  };

  const [lastSyncedAt, setLastSyncedAt] = useState<string | null>(null);
  const [autoSyncing, setAutoSyncing] = useState(false);

  const fetchOrders = async (pw: string, silent = false) => {
    if (silent) {
      setAutoSyncing(true);
    } else {
      setLoading(true);
      setError(null);
      setWarning(null);
    }
    try {
      const res = await fetch(`/api/admin/orders?p=${encodeURIComponent(pw)}&_t=${Date.now()}`, {
        cache: 'no-store',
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
      setPaypalBalance(data.paypalBalance || null);
      setPaypalBalanceNote(data.paypalBalanceNote || null);
      setLastSyncedAt(data.syncedAt || new Date().toISOString());
    } catch (err: any) {
      if (!silent) {
        setError(err.message || 'Could not load dashboard');
        setAuthedPassword(null);
      }
    } finally {
      if (silent) {
        setAutoSyncing(false);
      } else {
        setLoading(false);
      }
    }
  };

  // Real-time auto-sync: poll every 30s while tab is visible + instant refresh when returning to tab
  useEffect(() => {
    if (!authedPassword) return;
    const poll = () => {
      if (document.visibilityState === 'visible') {
        fetchOrders(authedPassword, true);
      }
    };
    const interval = setInterval(poll, 30000);
    const onVisible = () => {
      if (document.visibilityState === 'visible') {
        fetchOrders(authedPassword, true);
      }
    };
    document.addEventListener('visibilitychange', onVisible);
    return () => {
      clearInterval(interval);
      document.removeEventListener('visibilitychange', onVisible);
    };
  }, [authedPassword]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!password.trim()) return;
    fetchOrders(password.trim());
  };

  const periodOptions = useMemo(() => {
    const monthSet = new Set<string>([new Date().toISOString().slice(0, 7)]);
    const taxYearSet = new Set<string>([getUkTaxYear(new Date().toISOString())]);
    for (const o of orders) {
      const mk = getMonthKey(o.createdAt);
      if (mk !== 'unknown') monthSet.add(mk);
      const ty = getUkTaxYear(o.createdAt);
      if (ty !== 'Unknown') taxYearSet.add(ty);
    }
    const taxYears = Array.from(taxYearSet)
      .sort()
      .reverse()
      .map((ty) => `tax:${ty}`);
    const months = Array.from(monthSet).sort().reverse();
    return ['all', ...taxYears, ...months];
  }, [orders]);

  const filteredOrders = useMemo(() => {
    return orders
      .filter((o) => {
        if (!includeUnpaid && !o.isPaid) return false;
        if (o.externalId.startsWith('SWPA-DRYRUN-')) return false;
        if (selectedPeriod === 'all') return true;
        if (selectedPeriod.startsWith('tax:')) {
          return getUkTaxYear(o.createdAt) === selectedPeriod.slice(4);
        }
        return getMonthKey(o.createdAt) === selectedPeriod;
      })
      .sort((a, b) => (b.createdAt || '').localeCompare(a.createdAt || ''));
  }, [orders, selectedPeriod, includeUnpaid]);

  const statusCounts = useMemo(() => {
    let paid = 0;
    let production = 0;
    let shipped = 0;
    let delivered = 0;
    for (const o of filteredOrders) {
      const p = getOrderProgress(o.status);
      if (p.step === 4) delivered++;
      else if (p.step === 3) shipped++;
      else if (p.step === 2) production++;
      else paid++;
    }
    return { paid, production, shipped, delivered };
  }, [filteredOrders]);

  const totals = useMemo(() => {
    const merchRevenue = filteredOrders.reduce((s, o) => s + o.retailSubtotal, 0);
    const totalDiscounts = filteredOrders.reduce((s, o) => s + (o.discountApplied ?? 0), 0);
    const shippingRevenue = filteredOrders.reduce((s, o) => s + o.estCustomerShipping, 0);
    const grossOrders = filteredOrders.reduce((s, o) => s + o.estGrossPaid, 0);
    const inkSubtotal = filteredOrders.reduce((s, o) => s + (o.inkSubtotal ?? 0), 0);
    const inkShipping = filteredOrders.reduce((s, o) => s + (o.inkShipping ?? 0), 0);
    const inkVat = filteredOrders.reduce((s, o) => s + (o.inkVat ?? 0), 0);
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

    // Date-accurate per-order partner split (10% <= Dec 31, 12.5% Jan 1–Feb 28, 15% Mar 1+)
    let rawOrderJack = 0;
    let rawOrderProfit = 0;
    const tiersUsed = new Set<number>();
    for (const o of filteredOrders) {
      const pct = shareMode === 'auto' ? getScheduledJackPct(o.createdAt) : shareMode;
      tiersUsed.add(pct);
      const posProfit = Math.max(0, o.estNetProfit);
      rawOrderProfit += posProfit;
      rawOrderJack += posProfit * (pct / 100);
    }

    // Apply any manual period adjustments at the period's active rate so Chris + Jack always equals Distributable Profit
    const adjustmentNet = extra - ref - opex - amb - buf;
    const adjJackPct = shareMode === 'auto' ? getScheduledJackPct(getPeriodFallbackDate(selectedPeriod)) : shareMode;
    let jackShare = rawOrderJack + adjustmentNet * (adjJackPct / 100);
    jackShare = Math.max(0, Math.min(distributable, jackShare));
    const chrisShare = Math.max(0, distributable - jackShare);
    const effectiveJackPct = distributable > 0 ? Number(((jackShare / distributable) * 100).toFixed(2)) : adjJackPct;
    const effectiveChrisPct = Number((100 - effectiveJackPct).toFixed(2));
    const isBlended = tiersUsed.size > 1;

    const jackAt125 = distributable * 0.125;
    const jackAt15 = distributable * 0.15;
    const profitMargin = totalRevenue > 0 ? (netProfit / totalRevenue) * 100 : 0;
    const aov = filteredOrders.length > 0 ? grossOrders / filteredOrders.length : 0;

    return {
      orderCount: filteredOrders.length,
      unitCount: filteredOrders.reduce((s, o) => s + o.itemCount, 0),
      merchRevenue,
      totalDiscounts,
      shippingRevenue,
      totalRevenue,
      inkSubtotal,
      inkShipping,
      inkVat,
      inkCost,
      paypalFees,
      ref,
      opex,
      amb,
      buf,
      netProfit,
      profitMargin,
      aov,
      distributable,
      chrisShare,
      yourShare: jackShare,
      effectiveJackPct,
      effectiveChrisPct,
      isBlended,
      jackAt125,
      jackAt15,
    };
  }, [filteredOrders, extraRevenue, refunds, operatingExpenses, ambassadorPayouts, workingBuffer, shareMode, selectedPeriod]);

  const liquidPot = useMemo(() => {
    // All-time paid orders (excluding dry-run test orders) for accurate liquid pot & owed balances
    const allPaid = orders.filter((o) => o.isPaid && !o.externalId.startsWith('SWPA-DRYRUN-'));
    const allTimeProfit = allPaid.reduce((s, o) => s + o.estNetProfit, 0);

    let allTimeJackEarned = 0;
    let allTimeChrisEarned = 0;
    for (const o of allPaid) {
      const pos = Math.max(0, o.estNetProfit);
      const pct = shareMode === 'auto' ? getScheduledJackPct(o.createdAt) : shareMode;
      allTimeJackEarned += pos * (pct / 100);
      allTimeChrisEarned += pos * ((100 - pct) / 100);
    }

    const chrisWithdrawn = withdrawals
      .filter((w) => w.partner === 'Chris')
      .reduce((s, w) => s + w.amount, 0);
    const jackWithdrawn = withdrawals
      .filter((w) => w.partner === 'Jack')
      .reduce((s, w) => s + w.amount, 0);
    const totalWithdrawn = chrisWithdrawn + jackWithdrawn;

    const reserveTarget = Math.max(0, parseFloat(workingBuffer) || 0);
    const ledgerLiquidPot = allTimeProfit - totalWithdrawn;
    const livePot = paypalBalance ? paypalBalance.available : ledgerLiquidPot;
    const safeToWithdraw = Math.max(0, livePot - reserveTarget);
    const reserveShortfall = Math.max(0, reserveTarget - livePot);

    // Distributable all-time shares after keeping the £50 refund reserve inside the pot
    const distributableAllTime = Math.max(0, allTimeProfit - reserveTarget);
    const ratio = allTimeProfit > 0 ? distributableAllTime / allTimeProfit : 0;
    const chrisDistributable = allTimeChrisEarned * ratio;
    const jackDistributable = allTimeJackEarned * ratio;

    return {
      allTimeProfit,
      chrisWithdrawn,
      jackWithdrawn,
      totalWithdrawn,
      reserveTarget,
      ledgerLiquidPot,
      livePot,
      safeToWithdraw,
      reserveShortfall,
      chrisOwedNow: Math.max(0, chrisDistributable - chrisWithdrawn),
      jackOwedNow: Math.max(0, jackDistributable - jackWithdrawn),
    };
  }, [orders, withdrawals, workingBuffer, paypalBalance, shareMode]);

  const exportWithdrawalsCsv = () => {
    const header = ['Date', 'Partner', 'Amount (GBP)', 'Note'];
    const esc = (v: unknown) => `"${String(v ?? '').replace(/"/g, '""')}"`;
    const rows = withdrawals.map((w) => [w.date, w.partner, w.amount.toFixed(2), esc(w.note)]);
    const csv = [header.join(','), ...rows.map((r) => r.join(','))].join('\n');
    downloadCsv(`swpa-partner-withdrawals-${new Date().toISOString().slice(0, 10)}.csv`, csv);
  };

  const copySummary = () => {
    const tierNote =
      shareMode === 'auto'
        ? totals.isBlended
          ? `Contract Schedule (Blended ${totals.effectiveJackPct}% avg across tiers)`
          : `Contract Schedule (${totals.effectiveJackPct}% tier)`
        : `Manual Override (${shareMode}% tier)`;

    const text = [
      `SWPA Merch — Profit & Loss Statement (${formatPeriodLabel(selectedPeriod)})`,
      `Equity / Profit-Share Tier: ${tierNote}`,
      `Orders: ${totals.orderCount} (${totals.unitCount} items • AOV £${totals.aov.toFixed(2)})`,
      `Merchandise Sales (Retail): £${totals.merchRevenue.toFixed(2)}`,
      totals.totalDiscounts > 0 ? `Promo & Bundle Discounts: -£${totals.totalDiscounts.toFixed(2)}` : null,
      `Shipping Revenue: £${totals.shippingRevenue.toFixed(2)}`,
      `Total Gross Revenue: £${totals.totalRevenue.toFixed(2)}`,
      `Supplier Fulfillment & Shipping: -£${totals.inkCost.toFixed(2)}${totals.inkVat > 0 ? ` (incl. £${totals.inkVat.toFixed(2)} supplier VAT)` : ''}`,
      `PayPal Processing Fees: -£${totals.paypalFees.toFixed(2)}`,
      totals.ref > 0 ? `Refunds: -£${totals.ref.toFixed(2)}` : null,
      totals.opex > 0 ? `Operating / Ad Expenses: -£${totals.opex.toFixed(2)}` : null,
      totals.amb > 0 ? `Ambassador Commissions: -£${totals.amb.toFixed(2)}` : null,
      `Net Profit: £${totals.netProfit.toFixed(2)} (${totals.profitMargin.toFixed(1)}% margin)`,
      totals.buf > 0 ? `Retained Working Buffer: -£${totals.buf.toFixed(2)}` : null,
      `---`,
      `Distributable Profit: £${totals.distributable.toFixed(2)}`,
      `Chris (${totals.effectiveChrisPct}%): £${totals.chrisShare.toFixed(2)}`,
      `Jack (${totals.effectiveJackPct}%): £${totals.yourShare.toFixed(2)}`,
    ]
      .filter(Boolean)
      .join('\n');

    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const downloadCsv = (filename: string, csvContent: string) => {
    // Prefix UTF-8 BOM so Excel opens £ and special chars cleanly
    const blob = new Blob(['\uFEFF' + csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  };

  /** Full HMRC / Xero / QuickBooks order-by-order tax ledger CSV with totals footer */
  const exportAccountantLedgerCsv = () => {
    const header = [
      'Order Date',
      'UK Tax Year',
      'Month',
      'Supplier Order ID',
      'SWPA / PayPal Ref',
      'Customer Name',
      'City',
      'Postcode',
      'Country',
      'Fulfilment Status',
      'Tracking Number',
      'Units',
      'Items / SKUs',
      'Merchandise Sales (GBP)',
      'Bundle & Promo Discounts (GBP)',
      'Shipping Revenue (GBP)',
      'Gross Revenue (GBP)',
      'Supplier Goods ex-VAT (GBP)',
      'Supplier Shipping (GBP)',
      'Supplier Input VAT (GBP)',
      'Total Supplier COGS (GBP)',
      'Est PayPal Fee (GBP)',
      'Net Profit (GBP)',
      'Profit Margin (%)',
      'Jack Equity Tier (%)',
      'Chris Share (GBP)',
      'Jack Share (GBP)',
    ];

    const esc = (v: unknown) => `"${String(v ?? '').replace(/"/g, '""')}"`;

    const rows = filteredOrders.map((o) => {
      const posProfit = Math.max(0, o.estNetProfit);
      const jackPct = getOrderJackPct(o.createdAt);
      const chrisPct = 100 - jackPct;
      const progress = getOrderProgress(o.status);
      return [
        o.createdAt.slice(0, 10),
        getUkTaxYear(o.createdAt),
        getMonthKey(o.createdAt),
        o.id,
        esc(o.externalId),
        esc(o.buyer),
        esc(o.city || ''),
        esc(o.postcode || ''),
        esc(o.country),
        esc(`${progress.label} (${o.status})`),
        esc(o.trackingNumber || ''),
        o.itemCount,
        esc(o.itemsSummary || ''),
        o.retailSubtotal.toFixed(2),
        (-1 * (o.discountApplied ?? 0)).toFixed(2),
        o.estCustomerShipping.toFixed(2),
        o.estGrossPaid.toFixed(2),
        (o.inkSubtotal ?? 0).toFixed(2),
        (o.inkShipping ?? 0).toFixed(2),
        (o.inkVat ?? 0).toFixed(2),
        o.inkTotal.toFixed(2),
        o.estPayPalFee.toFixed(2),
        o.estNetProfit.toFixed(2),
        (o.marginPct ?? 0).toFixed(1),
        `${jackPct}%`,
        (posProfit * (chrisPct / 100)).toFixed(2),
        (posProfit * (jackPct / 100)).toFixed(2),
      ];
    });

    const totalsRow = [
      'TOTALS',
      esc(formatPeriodLabel(selectedPeriod)),
      '',
      `${totals.orderCount} orders`,
      '',
      '',
      '',
      '',
      '',
      '',
      '',
      totals.unitCount,
      '',
      totals.merchRevenue.toFixed(2),
      (-1 * totals.totalDiscounts).toFixed(2),
      totals.shippingRevenue.toFixed(2),
      totals.totalRevenue.toFixed(2),
      totals.inkSubtotal.toFixed(2),
      totals.inkShipping.toFixed(2),
      totals.inkVat.toFixed(2),
      totals.inkCost.toFixed(2),
      totals.paypalFees.toFixed(2),
      totals.netProfit.toFixed(2),
      totals.profitMargin.toFixed(1),
      `${totals.effectiveJackPct}%`,
      totals.chrisShare.toFixed(2),
      totals.yourShare.toFixed(2),
    ];

    const csv = [header.join(','), ...rows.map((r) => r.join(',')), '', totalsRow.join(',')].join('\n');
    downloadCsv(`swpa-tax-ledger-${selectedPeriod.replace(':', '-')}.csv`, csv);
  };

  /** Monthly P&L rollup CSV for UK Self Assessment / Corporation Tax */
  const exportMonthlyTaxSummaryCsv = () => {
    const byMonth = new Map<string, AdminOrder[]>();
    for (const o of filteredOrders) {
      const mk = getMonthKey(o.createdAt);
      const list = byMonth.get(mk) || [];
      list.push(o);
      byMonth.set(mk, list);
    }

    const header = [
      'Month',
      'UK Tax Year',
      'Orders',
      'Units Sold',
      'Merchandise Sales (GBP)',
      'Bundle & Promo Discounts (GBP)',
      'Shipping Revenue (GBP)',
      'Gross Revenue (GBP)',
      'Supplier COGS ex-VAT (GBP)',
      'Supplier Shipping (GBP)',
      'Supplier Input VAT (GBP)',
      'Total Supplier Cost (GBP)',
      'Est PayPal Fees (GBP)',
      'Net Profit (GBP)',
      'Margin (%)',
      'Jack Equity Tier (%)',
      'Chris Share (GBP)',
      'Jack Share (GBP)',
    ];

    const sortedMonths = Array.from(byMonth.keys()).sort();
    const rows = sortedMonths.map((mk) => {
      const list = byMonth.get(mk)!;
      const units = list.reduce((s, o) => s + o.itemCount, 0);
      const merch = list.reduce((s, o) => s + o.retailSubtotal, 0);
      const disc = list.reduce((s, o) => s + (o.discountApplied ?? 0), 0);
      const shipRev = list.reduce((s, o) => s + o.estCustomerShipping, 0);
      const gross = list.reduce((s, o) => s + o.estGrossPaid, 0);
      const inkSub = list.reduce((s, o) => s + (o.inkSubtotal ?? 0), 0);
      const inkShip = list.reduce((s, o) => s + (o.inkShipping ?? 0), 0);
      const inkVat = list.reduce((s, o) => s + (o.inkVat ?? 0), 0);
      const inkTot = list.reduce((s, o) => s + o.inkTotal, 0);
      const pp = list.reduce((s, o) => s + o.estPayPalFee, 0);
      const net = gross - inkTot - pp;
      const dist = Math.max(0, net);
      const margin = gross > 0 ? (net / gross) * 100 : 0;
      const monthJackPct = shareMode === 'auto' ? getScheduledJackPct(`${mk}-15`) : shareMode;
      const monthChrisPct = 100 - monthJackPct;
      return [
        mk,
        getUkTaxYear(`${mk}-15`),
        list.length,
        units,
        merch.toFixed(2),
        (-1 * disc).toFixed(2),
        shipRev.toFixed(2),
        gross.toFixed(2),
        inkSub.toFixed(2),
        inkShip.toFixed(2),
        inkVat.toFixed(2),
        inkTot.toFixed(2),
        pp.toFixed(2),
        net.toFixed(2),
        margin.toFixed(1),
        `${monthJackPct}%`,
        (dist * (monthChrisPct / 100)).toFixed(2),
        (dist * (monthJackPct / 100)).toFixed(2),
      ];
    });

    const csv = [header.join(','), ...rows.map((r) => r.join(','))].join('\n');
    downloadCsv(`swpa-monthly-tax-summary-${selectedPeriod.replace(':', '-')}.csv`, csv);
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
          <span className="text-[11px] font-bold uppercase tracking-widest text-emerald-400">
            Private Internal Accounting &amp; Order Tracker
          </span>
          <h1 className="text-4xl sm:text-5xl font-bebas uppercase tracking-wider text-white leading-none mt-1">
            SWPA PROFIT &amp; {activeDisplayChrisPct}/{activeDisplayJackPct} EQUITY TRACKER
          </h1>
        </div>
        <div className="flex flex-wrap items-center gap-2 print:hidden">
          <div className="inline-flex items-center bg-[#141618] border border-[#454a52] rounded p-0.5 text-[11px] font-bold">
            {(
              [
                { value: 'auto', label: 'Auto Schedule' },
                { value: 10, label: '10%' },
                { value: 12.5, label: '12.5%' },
                { value: 15, label: '15%' },
              ] as const
            ).map((opt) => (
              <button
                key={String(opt.value)}
                type="button"
                onClick={() => updateShareMode(opt.value)}
                className={`px-2.5 py-1.5 rounded transition-colors ${
                  shareMode === opt.value
                    ? 'bg-emerald-500 text-black font-black'
                    : 'text-[#c5c9cf] hover:text-white'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
          <select
            value={selectedPeriod}
            onChange={(e) => setSelectedPeriod(e.target.value)}
            className="bg-[#141618] border border-[#454a52] text-white text-xs font-bold rounded px-3 py-2 focus:outline-none focus:border-white"
          >
            {periodOptions.map((p) => (
              <option key={p} value={p}>
                {formatPeriodLabel(p)}
              </option>
            ))}
          </select>
          <Link
            href="/admin/campaigns"
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded bg-[#c8102e] hover:bg-[#a60d26] border border-[#ff4d6d]/40 text-xs font-extrabold text-white uppercase tracking-wider"
          >
            <Mail className="w-3.5 h-3.5" />
            <span>VIP Campaigns</span>
          </Link>
          <button
            onClick={() => fetchOrders(authedPassword)}
            disabled={loading || autoSyncing}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded bg-[#1e2229] hover:bg-[#2a2f38] border border-[#3a3f47] text-xs font-bold text-white"
            title="Auto-syncs every 30s and whenever you return to this tab"
          >
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <RefreshCw className={`w-3.5 h-3.5 ${loading || autoSyncing ? 'animate-spin' : ''}`} />
            <span>
              {lastSyncedAt
                ? `Live · ${new Date(lastSyncedAt).toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', second: '2-digit' })}`
                : 'Sync Live'}
            </span>
          </button>
          <button
            onClick={() => {
              setAuthedPassword(null);
              setPassword('');
              setOrders([]);
            }}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded bg-[#141618] hover:bg-red-950/60 border border-[#3a3f47] text-xs font-bold text-[#c5c9cf] hover:text-white"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Lock</span>
          </button>
        </div>
      </div>

      {/* Sync warning banner */}
      {warning && (
        <div className="p-4 rounded-xl bg-amber-950/60 border border-amber-500/50 text-xs text-amber-200 flex items-start gap-2.5">
          <AlertCircle className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5" />
          <div>
            <strong className="text-white uppercase tracking-wider block mb-0.5">Live Order Sync Notice</strong>
            <span>{warning}</span>
          </div>
        </div>
      )}

      {/* Ownership & Profit-Share Vesting Schedule */}
      <div className="rounded-xl bg-[#11141a] border border-[#2a2f3a] p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-3 text-xs">
        <div className="space-y-0.5">
          <div className="text-[10px] font-black uppercase tracking-widest text-emerald-400">
            Agreed Ownership &amp; Profit-Share Schedule {shareMode === 'auto' ? '• Auto-Applied by Order Date' : `• Manual Preview (${shareMode}%)`}
          </div>
          <p className="text-[#c5c9cf]">
            Every order automatically calculates Jack&apos;s exact share based on its order date so multi-month &amp; UK Tax Year reports stay 100% accurate.
          </p>
        </div>
        <div className="grid grid-cols-3 gap-2 shrink-0">
          <div
            className={`px-3 py-2 rounded-lg border text-center ${
              currentScheduledPct === 10
                ? 'bg-emerald-950/60 border-emerald-500/60 text-white'
                : 'bg-[#0b0d11] border-[#252932] text-[#8f959d]'
            }`}
          >
            <div className="font-bebas text-xl leading-none">10%</div>
            <div className="text-[10px] mt-0.5">Until 31 Dec 2026</div>
          </div>
          <div
            className={`px-3 py-2 rounded-lg border text-center ${
              currentScheduledPct === 12.5
                ? 'bg-emerald-950/60 border-emerald-500/60 text-white'
                : 'bg-[#0b0d11] border-[#252932] text-[#8f959d]'
            }`}
          >
            <div className="font-bebas text-xl leading-none">12.5%</div>
            <div className="text-[10px] mt-0.5">From 1 Jan 2027</div>
          </div>
          <div
            className={`px-3 py-2 rounded-lg border text-center ${
              currentScheduledPct === 15
                ? 'bg-emerald-950/60 border-emerald-500/60 text-white'
                : 'bg-[#0b0d11] border-[#252932] text-[#8f959d]'
            }`}
          >
            <div className="font-bebas text-xl leading-none">15%</div>
            <div className="text-[10px] mt-0.5">1 Mar 2027 (Locked)</div>
          </div>
        </div>
      </div>

      {/* Revenue, Net Profit & Partner Share Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-xl bg-[#141618] border-2 border-[#33373e] p-6">
          <span className="text-xs font-bold uppercase tracking-wider text-[#aeb2b8]">Total Revenue</span>
          <div className="text-5xl font-bebas text-white mt-2">£{totals.totalRevenue.toFixed(2)}</div>
          <p className="text-xs text-[#8f959d] mt-1">
            {totals.orderCount} paid orders • {totals.unitCount} items • AOV £{totals.aov.toFixed(2)}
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
            Chris — {totals.effectiveChrisPct}% Share
          </span>
          <div className="text-5xl font-bebas text-white mt-2">£{totals.chrisShare.toFixed(2)}</div>
          <p className="text-xs text-blue-200/70 mt-1">
            {totals.isBlended ? 'Blended across schedule tiers' : `Owner share for ${formatPeriodLabel(selectedPeriod)}`}
          </p>
        </div>

        <div className="rounded-xl bg-[#0d1f18] border-2 border-emerald-500/60 p-6">
          <span className="text-xs font-bold uppercase tracking-wider text-emerald-300">
            Jack — {totals.effectiveJackPct}% Share
          </span>
          <div className="text-5xl font-bebas text-emerald-400 mt-2">£{totals.yourShare.toFixed(2)}</div>
          <p className="text-xs text-emerald-200/70 mt-1">
            {totals.effectiveJackPct < 15
              ? `12.5%: £${totals.jackAt125.toFixed(2)} • 15%: £${totals.jackAt15.toFixed(2)}`
              : `15% locked ownership tier active`}
          </p>
        </div>
      </div>

      {/* P&L Breakdown + Manual Adjustments */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-5 bg-[#141618] border border-[#2d3137] rounded-xl p-6 space-y-4">
          <h2 className="text-2xl font-bebas uppercase tracking-wider text-white border-b border-[#2d3137] pb-2">
            PERIOD ADJUSTMENTS (£)
          </h2>
          <div className="grid grid-cols-2 gap-3 text-xs">
            <div>
              <label className="block text-[#c5c9cf] font-bold mb-1">Supporter Boosts / Extra (+)</label>
              <input
                type="number"
                step="0.01"
                value={extraRevenue}
                onChange={(e) => setExtraRevenue(e.target.value)}
                className="w-full bg-[#0a0b0d] border border-[#454a52] rounded px-3 py-2 text-white"
              />
            </div>
            <div>
              <label className="block text-[#c5c9cf] font-bold mb-1">Customer Refunds (-)</label>
              <input
                type="number"
                step="0.01"
                value={refunds}
                onChange={(e) => setRefunds(e.target.value)}
                className="w-full bg-[#0a0b0d] border border-[#454a52] rounded px-3 py-2 text-white"
              />
            </div>
            <div>
              <label className="block text-[#c5c9cf] font-bold mb-1">Operating / Ad Costs (-)</label>
              <input
                type="number"
                step="0.01"
                value={operatingExpenses}
                onChange={(e) => setOperatingExpenses(e.target.value)}
                className="w-full bg-[#0a0b0d] border border-[#454a52] rounded px-3 py-2 text-white"
              />
            </div>
            <div>
              <label className="block text-[#c5c9cf] font-bold mb-1">Ambassador Payouts (-)</label>
              <input
                type="number"
                step="0.01"
                value={ambassadorPayouts}
                onChange={(e) => setAmbassadorPayouts(e.target.value)}
                className="w-full bg-[#0a0b0d] border border-[#454a52] rounded px-3 py-2 text-white"
              />
            </div>
            <div className="col-span-2">
              <label className="block text-[#c5c9cf] font-bold mb-1">Retained Refund Reserve Pot (£50 Default) (-)</label>
              <input
                type="number"
                step="0.01"
                value={workingBuffer}
                onChange={(e) => updateWorkingBuffer(e.target.value)}
                className="w-full bg-[#0a0b0d] border border-[#454a52] rounded px-3 py-2 text-white"
              />
            </div>
          </div>
          <label className="flex items-center gap-2 text-xs text-[#aeb2b8] pt-1 cursor-pointer">
            <input type="checkbox" checked={includeUnpaid} onChange={(e) => setIncludeUnpaid(e.target.checked)} />
            <span>Include unpaid / pending supplier orders</span>
          </label>
        </div>

        <div className="lg:col-span-7 bg-[#141618] border border-[#2d3137] rounded-xl p-6 flex flex-col justify-between space-y-4">
          <div className="space-y-2.5 text-xs">
            <h2 className="text-2xl font-bebas uppercase tracking-wider text-white border-b border-[#2d3137] pb-2 flex items-center gap-2">
              <PoundSterling className="w-5 h-5 text-emerald-400" />
              <span>ACCOUNTANT P&amp;L &amp; TAX BREAKDOWN ({formatPeriodLabel(selectedPeriod)})</span>
            </h2>
            <div className="flex justify-between text-[#c5c9cf]">
              <span>Merchandise Sales (Retail)</span>
              <span className="text-white font-semibold">£{totals.merchRevenue.toFixed(2)}</span>
            </div>
            {totals.totalDiscounts > 0 && (
              <div className="flex justify-between text-[#c5c9cf]">
                <span>Bundle &amp; Promo Discounts Applied</span>
                <span className="text-amber-300 font-semibold">-£{totals.totalDiscounts.toFixed(2)}</span>
              </div>
            )}
            <div className="flex justify-between text-[#c5c9cf]">
              <span>Shipping Collected from Customers</span>
              <span className="text-white font-semibold">£{totals.shippingRevenue.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-[#d1d5db] border-t border-[#23262a] pt-2">
              <span className="font-bold text-white">Total Gross Revenue (Payment Verified)</span>
              <strong className="text-white">£{totals.totalRevenue.toFixed(2)}</strong>
            </div>
            <div className="flex justify-between text-[#d1d5db]">
              <span>
                Supplier COGS (Goods £{totals.inkSubtotal.toFixed(2)} + Shipping £{totals.inkShipping.toFixed(2)} + Input VAT £{totals.inkVat.toFixed(2)})
              </span>
              <strong className="text-red-300">-£{totals.inkCost.toFixed(2)}</strong>
            </div>
            <div className="flex justify-between text-[#d1d5db]">
              <span>Payment Processing Fees (Live Verified)</span>
              <strong className="text-red-300">-£{totals.paypalFees.toFixed(2)}</strong>
            </div>
            {totals.ref > 0 && (
              <div className="flex justify-between text-[#d1d5db]">
                <span>Refunds</span>
                <strong className="text-red-300">-£{totals.ref.toFixed(2)}</strong>
              </div>
            )}
            {totals.opex > 0 && (
              <div className="flex justify-between text-[#d1d5db]">
                <span>Operating &amp; Ad Expenses</span>
                <strong className="text-red-300">-£{totals.opex.toFixed(2)}</strong>
              </div>
            )}
            {totals.amb > 0 && (
              <div className="flex justify-between text-[#d1d5db]">
                <span>Ambassador Commissions</span>
                <strong className="text-red-300">-£{totals.amb.toFixed(2)}</strong>
              </div>
            )}
            <div className="border-t border-[#2d3137] pt-3 flex justify-between text-sm font-bold">
              <span className="text-white">Net Taxable Profit ({totals.profitMargin.toFixed(1)}% margin)</span>
              <span className="text-emerald-400">£{totals.netProfit.toFixed(2)}</span>
            </div>
          </div>

          <div className="flex flex-wrap gap-2.5 pt-2 print:hidden">
            <button
              onClick={exportAccountantLedgerCsv}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded bg-emerald-500 hover:bg-emerald-400 text-black text-xs font-black uppercase tracking-wider"
            >
              <FileSpreadsheet className="w-4 h-4" />
              <span>Accountant Ledger CSV</span>
            </button>
            <button
              onClick={exportMonthlyTaxSummaryCsv}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded bg-[#23272f] hover:bg-[#313640] text-white border border-[#454a52] text-xs font-bold uppercase tracking-wider"
            >
              <Download className="w-4 h-4" />
              <span>Monthly Tax Summary CSV</span>
            </button>
            <button
              onClick={copySummary}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded bg-white hover:bg-gray-200 text-black text-xs font-black uppercase tracking-wider"
            >
              {copied ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
              <span>{copied ? 'Copied!' : 'Copy Statement'}</span>
            </button>
            <button
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded bg-[#181b22] hover:bg-[#23272f] text-[#d1d5db] border border-[#3a3f47] text-xs font-bold uppercase tracking-wider"
            >
              <Printer className="w-4 h-4" />
              <span>Print / PDF</span>
            </button>
          </div>
        </div>
      </div>

      {/* Live PayPal Balance, £50 Refund Reserve & Partner Withdrawals */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-5 bg-[#141618] border-2 border-[#2c3340] rounded-xl p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-[#2d3137] pb-2">
            <h2 className="text-2xl font-bebas uppercase tracking-wider text-white flex items-center gap-2">
              <Wallet className="w-5 h-5 text-sky-400" />
              <span>PAYPAL LIQUID POT &amp; £{liquidPot.reserveTarget.toFixed(0)} REFUND RESERVE</span>
            </h2>
            {liquidPot.reserveShortfall === 0 ? (
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-emerald-950/80 border border-emerald-500/50 text-emerald-300 text-[10px] font-black uppercase">
                <ShieldCheck className="w-3 h-3" />
                Reserve Safe
              </span>
            ) : (
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-amber-950/80 border border-amber-500/50 text-amber-300 text-[10px] font-black uppercase">
                Top up £{liquidPot.reserveShortfall.toFixed(2)}
              </span>
            )}
          </div>

          <div className="grid grid-cols-2 gap-3 text-xs">
            <div className="rounded-lg bg-[#0b0e14] border border-[#232833] p-3.5">
              <span className="text-[10px] uppercase tracking-wider font-bold text-sky-300 block">
                {paypalBalance ? 'Live Payment Balance (Stripe + PayPal)' : 'Estimated Liquid Pot'}
              </span>
              <div className="text-3xl font-bebas text-white mt-1">
                £{liquidPot.livePot.toFixed(2)}
              </div>
              <span className="text-[10px] text-[#8f959d]">
                {paypalBalance
                  ? paypalBalance.withheld > 0
                    ? `£${paypalBalance.withheld.toFixed(2)} pending/held`
                    : 'Available GBP (Stripe + PayPal)'
                  : `All-time profit − withdrawals`}
              </span>
            </div>

            <div className="rounded-lg bg-[#0b1510] border border-emerald-500/35 p-3.5">
              <span className="text-[10px] uppercase tracking-wider font-bold text-emerald-300 block">
                Safe to Withdraw Now
              </span>
              <div className="text-3xl font-bebas text-emerald-400 mt-1">
                £{liquidPot.safeToWithdraw.toFixed(2)}
              </div>
              <span className="text-[10px] text-emerald-200/70">
                Keeps £{liquidPot.reserveTarget.toFixed(2)} inside for refunds
              </span>
            </div>
          </div>

          {paypalBalanceNote && (
            <p className="text-[11px] text-amber-200/90 bg-amber-950/40 border border-amber-500/30 rounded px-3 py-2">
              <strong>Live PayPal Balance tip:</strong> {paypalBalanceNote}
            </p>
          )}

          <div className="space-y-2 text-xs border-t border-[#23262a] pt-3">
            <div className="flex justify-between text-[#c5c9cf]">
              <span>Chris Withdrawn / Still Available</span>
              <span>
                <strong className="text-white">£{liquidPot.chrisWithdrawn.toFixed(2)}</strong>
                <span className="text-[#8f959d]"> / </span>
                <strong className="text-blue-300">£{liquidPot.chrisOwedNow.toFixed(2)} owed</strong>
              </span>
            </div>
            <div className="flex justify-between text-[#c5c9cf]">
              <span>Jack Withdrawn / Still Available</span>
              <span>
                <strong className="text-white">£{liquidPot.jackWithdrawn.toFixed(2)}</strong>
                <span className="text-[#8f959d]"> / </span>
                <strong className="text-emerald-400">£{liquidPot.jackOwedNow.toFixed(2)} owed</strong>
              </span>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 bg-[#141618] border border-[#2d3137] rounded-xl p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#2d3137] pb-2">
            <h2 className="text-2xl font-bebas uppercase tracking-wider text-white">
              PARTNER WITHDRAWALS LOG ({withdrawals.length})
            </h2>
            {withdrawals.length > 0 && (
              <button
                type="button"
                onClick={exportWithdrawalsCsv}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-[#23272f] hover:bg-[#313640] text-white border border-[#454a52] text-[11px] font-bold uppercase tracking-wider print:hidden"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Withdrawals CSV</span>
              </button>
            )}
          </div>

          <form onSubmit={addWithdrawal} className="grid grid-cols-2 sm:grid-cols-12 gap-2 text-xs print:hidden">
            <select
              value={wdPartner}
              onChange={(e) => setWdPartner(e.target.value as 'Chris' | 'Jack')}
              className="col-span-1 sm:col-span-2 bg-[#0a0b0d] border border-[#454a52] rounded px-2.5 py-2 text-white font-bold"
            >
              <option value="Jack">Jack</option>
              <option value="Chris">Chris</option>
            </select>
            <input
              type="number"
              step="0.01"
              min="0.01"
              required
              placeholder="£ Amount"
              value={wdAmount}
              onChange={(e) => setWdAmount(e.target.value)}
              className="col-span-1 sm:col-span-3 bg-[#0a0b0d] border border-[#454a52] rounded px-3 py-2 text-white"
            />
            <input
              type="date"
              value={wdDate}
              onChange={(e) => setWdDate(e.target.value)}
              className="col-span-1 sm:col-span-3 bg-[#0a0b0d] border border-[#454a52] rounded px-2.5 py-2 text-white"
            />
            <input
              type="text"
              placeholder="Note (e.g. Dec payout)"
              value={wdNote}
              onChange={(e) => setWdNote(e.target.value)}
              className="col-span-1 sm:col-span-3 bg-[#0a0b0d] border border-[#454a52] rounded px-3 py-2 text-white"
            />
            <button
              type="submit"
              className="col-span-2 sm:col-span-1 inline-flex items-center justify-center bg-emerald-500 hover:bg-emerald-400 text-black font-black rounded px-3 py-2"
              title="Log Withdrawal"
            >
              <Plus className="w-4 h-4" />
            </button>
          </form>

          {withdrawals.length === 0 ? (
            <p className="text-xs text-[#8f959d] py-3">
              No withdrawals logged yet. Whenever Chris or Jack withdraws from PayPal, log it above to keep the liquid pot and owed balances accurate.
            </p>
          ) : (
            <div className="max-h-48 overflow-y-auto divide-y divide-[#23262a] text-xs">
              {withdrawals.map((w) => (
                <div key={w.id} className="py-2 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span
                      className={`px-2 py-0.5 rounded text-[10px] font-black uppercase ${
                        w.partner === 'Jack'
                          ? 'bg-emerald-950/80 text-emerald-300 border border-emerald-500/40'
                          : 'bg-blue-950/80 text-blue-300 border border-blue-500/40'
                      }`}
                    >
                      {w.partner}
                    </span>
                    <span className="text-[#c5c9cf] font-mono">{w.date}</span>
                    {w.note && <span className="text-[#8f959d] truncate">{w.note}</span>}
                  </div>
                  <div className="flex items-center gap-3 shrink-0">
                    <strong className="text-white">£{w.amount.toFixed(2)}</strong>
                    <button
                      type="button"
                      onClick={() => removeWithdrawal(w.id)}
                      className="text-[#6b7280] hover:text-red-400 print:hidden"
                      title="Delete entry"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Itemised Order Table with Live Progress Bars */}
      <div className="bg-[#141618] border border-[#2d3137] rounded-xl overflow-hidden">
        <div className="px-6 py-4 border-b border-[#2d3137] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <h2 className="text-2xl font-bebas uppercase tracking-wider text-white">
            SYNCED ORDERS ({filteredOrders.length})
          </h2>
          <div className="flex flex-wrap items-center gap-2 text-[11px] font-bold">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-[#1f2430] text-indigo-300 border border-indigo-500/30">
              <Clock className="w-3.5 h-3.5" />
              {statusCounts.paid} Paid / Queued
            </span>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-amber-950/60 text-amber-300 border border-amber-500/30">
              <Package className="w-3.5 h-3.5" />
              {statusCounts.production} In Production
            </span>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-sky-950/60 text-sky-300 border border-sky-500/30">
              <Truck className="w-3.5 h-3.5" />
              {statusCounts.shipped} Shipped
            </span>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-emerald-950/60 text-emerald-300 border border-emerald-500/30">
              <CheckCircle2 className="w-3.5 h-3.5" />
              {statusCounts.delivered} Delivered
            </span>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#0e1013] text-[#aeb2b8] uppercase border-b border-[#2d3137]">
              <tr>
                <th className="px-4 py-3">Order</th>
                <th className="px-4 py-3">Date</th>
                <th className="px-4 py-3">Customer</th>
                <th className="px-4 py-3 min-w-[210px]">Order Progress</th>
                <th className="px-4 py-3 text-right">Gross</th>
                <th className="px-4 py-3 text-right">Supplier</th>
                <th className="px-4 py-3 text-right">PayPal</th>
                <th className="px-4 py-3 text-right">Profit</th>
                <th className="px-4 py-3 text-right text-blue-300">Chris</th>
                <th className="px-4 py-3 text-right text-emerald-300">Jack</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#23262a]">
              {filteredOrders.length === 0 ? (
                <tr>
                  <td colSpan={10} className="px-4 py-10 text-center text-[#8f959d]">
                    No paid orders found for {formatPeriodLabel(selectedPeriod)}.
                  </td>
                </tr>
              ) : (
                filteredOrders.map((o) => {
                  const posProfit = Math.max(0, o.estNetProfit);
                  const orderJackPct = getOrderJackPct(o.createdAt);
                  const orderChrisPct = 100 - orderJackPct;
                  const prog = getOrderProgress(o.status);
                  const trackHref =
                    o.trackingUrl ||
                    (o.trackingNumber
                      ? `https://www.royalmail.com/track-your-item#/tracking-results/${encodeURIComponent(o.trackingNumber)}`
                      : '');

                  return (
                    <tr key={o.id} className="hover:bg-[#1a1d22]">
                      <td className="px-4 py-3 font-mono text-white whitespace-nowrap">
                        <div>#{o.id}</div>
                        {o.externalId && (
                          <div className="text-[10px] text-[#7f8691] truncate max-w-[130px]" title={o.externalId}>
                            {o.externalId}
                          </div>
                        )}
                      </td>
                      <td className="px-4 py-3 text-[#c5c9cf] whitespace-nowrap">{o.createdAt.slice(0, 10)}</td>
                      <td className="px-4 py-3 text-white font-semibold">
                        <div>
                          {o.buyer}{' '}
                          <span className="text-[#8f959d] font-normal">({o.itemCount})</span>
                        </div>
                        {o.itemsSummary && (
                          <div className="text-[10px] text-[#8f959d] font-normal truncate max-w-[180px]" title={o.itemsSummary}>
                            {o.itemsSummary}
                          </div>
                        )}
                      </td>
                      <td className="px-4 py-3">
                        <div className="space-y-1.5">
                          <div className="flex items-center justify-between gap-2">
                            <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${prog.badgeClass}`}>
                              {prog.label}
                            </span>
                            {trackHref && (
                              <a
                                href={trackHref}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 text-[10px] text-sky-400 hover:text-sky-300 underline"
                              >
                                <span>Track</span>
                                <ExternalLink className="w-2.5 h-2.5" />
                              </a>
                            )}
                          </div>
                          {/* 4-Stage Visual Progress Bar: Paid -> In Production -> Shipped -> Delivered */}
                          <div className="grid grid-cols-4 gap-1" title={`Stage ${prog.step}/4: ${prog.label}`}>
                            {PROGRESS_STAGES.map((stageName, idx) => {
                              const active = idx + 1 <= prog.step;
                              return (
                                <div key={stageName} className="space-y-0.5">
                                  <div
                                    className={`h-1.5 rounded-full transition-colors ${
                                      active ? prog.barClass : 'bg-[#262a33]'
                                    }`}
                                  />
                                  <div
                                    className={`text-[9px] leading-none truncate ${
                                      idx + 1 === prog.step ? 'text-white font-bold' : 'text-[#6c737f]'
                                    }`}
                                  >
                                    {stageName === 'In Production' ? 'Prod.' : stageName}
                                  </div>
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-right text-white font-bold whitespace-nowrap">
                        £{o.estGrossPaid.toFixed(2)}
                      </td>
                      <td className="px-4 py-3 text-right text-red-300 whitespace-nowrap">
                        -£{o.inkTotal.toFixed(2)}
                      </td>
                      <td className="px-4 py-3 text-right text-red-300 whitespace-nowrap">
                        -£{o.estPayPalFee.toFixed(2)}
                      </td>
                      <td className="px-4 py-3 text-right text-white font-bold whitespace-nowrap">
                        £{o.estNetProfit.toFixed(2)}
                      </td>
                      <td className="px-4 py-3 text-right text-blue-300 font-semibold whitespace-nowrap">
                        <div>£{(posProfit * (orderChrisPct / 100)).toFixed(2)}</div>
                        <div className="text-[10px] text-blue-300/60 font-normal">{orderChrisPct}%</div>
                      </td>
                      <td className="px-4 py-3 text-right text-emerald-400 font-bold whitespace-nowrap">
                        <div>£{(posProfit * (orderJackPct / 100)).toFixed(2)}</div>
                        <div className="text-[10px] text-emerald-300/70 font-normal">{orderJackPct}%</div>
                      </td>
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
