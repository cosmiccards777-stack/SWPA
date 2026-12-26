'use client';

export const dynamic = 'force-dynamic';

import React, { useState, useMemo, useEffect, useCallback } from 'react';
import Link from 'next/link';
import {
  Lock,
  Mail,
  Send,
  Users,
  RefreshCw,
  Check,
  AlertCircle,
  ArrowLeft,
  Monitor,
  Smartphone,
  Plus,
  Download,
  Sparkles,
  Search,
  CheckCircle2,
  Loader2,
  ChevronDown,
  ChevronUp,
  BarChart3,
  ShieldCheck,
  Eye,
  EyeOff,
  Trash2,
  Copy,
  Save,
  Calendar,
  Tag,
  Palette,
  ArrowUp,
  ArrowDown,
} from 'lucide-react';
import { PRODUCTS } from '@/data/products';
import { PROMO_CODES, lookupPromoCode } from '@/lib/promos';
import {
  CAMPAIGN_PRESETS,
  CampaignAnalyticsRow,
  CampaignPayload,
  CampaignTheme,
  VipContact,
  buildCampaignEmailHtml,
} from '@/lib/campaign-email';

const PW_STORAGE_KEY = 'swpa_admin_pw_v1';
const DRAFTS_STORAGE_KEY = 'swpa_campaign_drafts_v1';

interface SavedDraft {
  id: string;
  name: string;
  savedAt: string;
  payload: CampaignPayload;
}

function maskEmail(email: string): string {
  const [local, domain] = email.split('@');
  if (!local || !domain) return '***';
  const head = local.slice(0, 2);
  return `${head}${'*'.repeat(Math.max(2, local.length - 2))}@${domain}`;
}

export default function AdminCampaignsPage() {
  const [password, setPassword] = useState('');
  const [unlocked, setUnlocked] = useState(false);
  const [authError, setAuthError] = useState('');
  const [loadingAudience, setLoadingAudience] = useState(false);

  const [contacts, setContacts] = useState<VipContact[]>([]);
  const [analytics, setAnalytics] = useState<CampaignAnalyticsRow[]>([]);
  const [totalActive, setTotalActive] = useState(0);
  const [totalVipOptInOnly, setTotalVipOptInOnly] = useState(0);
  const [totalUnsubscribed, setTotalUnsubscribed] = useState(0);
  const [showContactsList, setShowContactsList] = useState(false);
  const [revealEmails, setRevealEmails] = useState(false);
  const [audienceMode, setAudienceMode] = useState<'all_pecr' | 'vip_only'>('all_pecr');
  const [erasingEmail, setErasingEmail] = useState<string | null>(null);

  const [newEmailsInput, setNewEmailsInput] = useState('');
  const [addingContacts, setAddingContacts] = useState(false);
  const [addContactsMsg, setAddContactsMsg] = useState('');

  const [activePresetId, setActivePresetId] = useState(CAMPAIGN_PRESETS[0].id);
  const [campaign, setCampaign] = useState<CampaignPayload>(CAMPAIGN_PRESETS[0].payload);
  const [productQuery, setProductQuery] = useState('');
  const [previewMode, setPreviewMode] = useState<'desktop' | 'mobile'>('desktop');

  const [testEmail, setTestEmail] = useState('sales@swpamerch.uk');
  const [sendingTest, setSendingTest] = useState(false);
  const [testResult, setTestResult] = useState<{ ok: boolean; text: string } | null>(null);

  const [confirmBlast, setConfirmBlast] = useState(false);
  const [sendingBlast, setSendingBlast] = useState(false);
  const [blastResult, setBlastResult] = useState<{ ok: boolean; text: string } | null>(null);
  const [scheduledAt, setScheduledAt] = useState('');
  const [copiedHtml, setCopiedHtml] = useState(false);
  const [savedDrafts, setSavedDrafts] = useState<SavedDraft[]>([]);
  const [draftMsg, setDraftMsg] = useState('');

  useEffect(() => {
    try {
      const raw = localStorage.getItem(DRAFTS_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) setSavedDrafts(parsed);
      }
    } catch {}
  }, []);

  const handleSaveDraft = () => {
    const label = (campaign.subject || 'Untitled Campaign').slice(0, 60);
    const next: SavedDraft = {
      id: `draft-${Date.now()}`,
      name: label,
      savedAt: new Date().toISOString(),
      payload: { ...campaign, productHandles: [...campaign.productHandles] },
    };
    const updated = [next, ...savedDrafts].slice(0, 12);
    setSavedDrafts(updated);
    try {
      localStorage.setItem(DRAFTS_STORAGE_KEY, JSON.stringify(updated));
    } catch {}
    setDraftMsg('Draft saved locally.');
    setTimeout(() => setDraftMsg(''), 2500);
  };

  const handleDeleteDraft = (id: string) => {
    const updated = savedDrafts.filter((d) => d.id !== id);
    setSavedDrafts(updated);
    try {
      localStorage.setItem(DRAFTS_STORAGE_KEY, JSON.stringify(updated));
    } catch {}
  };

  const moveSelectedProduct = (handle: string, dir: -1 | 1) => {
    setCampaign((prev) => {
      const idx = prev.productHandles.indexOf(handle);
      if (idx < 0) return prev;
      const target = idx + dir;
      if (target < 0 || target >= prev.productHandles.length) return prev;
      const copy = [...prev.productHandles];
      [copy[idx], copy[target]] = [copy[target], copy[idx]];
      return { ...prev, productHandles: copy };
    });
  };

  const selectQuickGroup = (handles: string[]) => {
    const valid = handles.filter((h) => PRODUCTS.some((p) => p.handle === h));
    setCampaign((prev) => ({ ...prev, productHandles: valid }));
  };

  const applyPromoPill = (code: string) => {
    if (!code) {
      setCampaign((prev) => ({ ...prev, promoCode: '', promoLabel: '' }));
      return;
    }
    const def = PROMO_CODES[code];
    setCampaign((prev) => ({
      ...prev,
      promoCode: code,
      promoLabel: def
        ? `VIP ${def.percentOff}% OFF — ${def.label.toUpperCase()} (AUTO-APPLIED AT CHECKOUT)`
        : prev.promoLabel,
    }));
  };

  const activePromoDef = useMemo(
    () => lookupPromoCode(campaign.promoCode || ''),
    [campaign.promoCode]
  );

  const fetchAudience = useCallback(async (pw: string) => {
    setLoadingAudience(true);
    setAuthError('');
    try {
      const res = await fetch('/api/admin/campaigns', {
        headers: { 'x-admin-password': pw },
        cache: 'no-store',
      });
      const data: any = await res.json();
      if (!res.ok) {
        setAuthError(data?.error || 'Invalid admin password.');
        setUnlocked(false);
        return false;
      }
      setContacts(Array.isArray(data?.contacts) ? data.contacts : []);
      setAnalytics(Array.isArray(data?.analytics) ? data.analytics : []);
      setTotalActive(Number(data?.totalActive || 0));
      setTotalVipOptInOnly(Number(data?.totalVipOptInOnly || 0));
      setTotalUnsubscribed(Number(data?.totalUnsubscribed || 0));
      setUnlocked(true);
      try {
        sessionStorage.setItem(PW_STORAGE_KEY, pw);
      } catch {}
      return true;
    } catch {
      setAuthError('Network error connecting to campaign API.');
      return false;
    } finally {
      setLoadingAudience(false);
    }
  }, []);

  useEffect(() => {
    try {
      const saved = sessionStorage.getItem(PW_STORAGE_KEY);
      if (saved) {
        setPassword(saved);
        fetchAudience(saved);
      }
    } catch {}
  }, [fetchAudience]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    await fetchAudience(password.trim());
  };

  const applyPreset = (presetId: string) => {
    const preset = CAMPAIGN_PRESETS.find((p) => p.id === presetId);
    if (!preset) return;
    setActivePresetId(presetId);
    setCampaign({ ...preset.payload, productHandles: [...preset.payload.productHandles] });
    setTestResult(null);
    setBlastResult(null);
    setConfirmBlast(false);
  };

  const toggleProduct = (handle: string) => {
    setCampaign((prev) => {
      const exists = prev.productHandles.includes(handle);
      return {
        ...prev,
        productHandles: exists
          ? prev.productHandles.filter((h) => h !== handle)
          : [...prev.productHandles, handle],
      };
    });
  };

  const filteredProducts = useMemo(() => {
    const q = productQuery.trim().toLowerCase();
    if (!q) return PRODUCTS;
    return PRODUCTS.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.handle.toLowerCase().includes(q) ||
        p.product_type.toLowerCase().includes(q)
    );
  }, [productQuery]);

  const livePreviewHtml = useMemo(() => {
    return buildCampaignEmailHtml(
      campaign,
      'https://swpamerch.uk/api/newsletter/unsubscribe?preview=1',
      'Jack'
    );
  }, [campaign]);

  const handleCopyHtml = async () => {
    try {
      await navigator.clipboard.writeText(livePreviewHtml);
      setCopiedHtml(true);
      setTimeout(() => setCopiedHtml(false), 2000);
    } catch {}
  };

  const handleAddContacts = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newEmailsInput.trim()) return;
    setAddingContacts(true);
    setAddContactsMsg('');
    try {
      const res = await fetch('/api/admin/campaigns', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-admin-password': password,
        },
        body: JSON.stringify({ action: 'add_contact', emails: newEmailsInput }),
      });
      const data: any = await res.json();
      if (res.ok && data?.ok) {
        const count = Array.isArray(data.added) ? data.added.length : 0;
        setAddContactsMsg(`Added ${count} VIP email${count === 1 ? '' : 's'} to Resend Audience.`);
        setNewEmailsInput('');
        await fetchAudience(password);
      } else {
        setAddContactsMsg(data?.error || 'Could not add emails.');
      }
    } catch {
      setAddContactsMsg('Network error adding contacts.');
    } finally {
      setAddingContacts(false);
    }
  };

  const handleSendTest = async () => {
    setSendingTest(true);
    setTestResult(null);
    try {
      const res = await fetch('/api/admin/campaigns', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-admin-password': password,
        },
        body: JSON.stringify({ action: 'test', testEmail, campaign }),
      });
      const data: any = await res.json();
      if (res.ok && data?.ok) {
        setTestResult({ ok: true, text: `Test email sent to ${data.testEmail}! Check your inbox.` });
      } else {
        setTestResult({ ok: false, text: data?.error || 'Test email failed.' });
      }
    } catch {
      setTestResult({ ok: false, text: 'Network error sending test email.' });
    } finally {
      setSendingTest(false);
    }
  };

  const handleForgetContact = async (email: string) => {
    setErasingEmail(email);
    try {
      await fetch('/api/admin/campaigns', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-admin-password': password,
        },
        body: JSON.stringify({ action: 'forget_contact', email }),
      });
      await fetchAudience(password);
    } finally {
      setErasingEmail(null);
    }
  };

  const targetRecipientCount = audienceMode === 'vip_only' ? totalVipOptInOnly : totalActive;

  const handleSendBlast = async () => {
    setSendingBlast(true);
    setBlastResult(null);
    try {
      const res = await fetch('/api/admin/campaigns', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-admin-password': password,
        },
        body: JSON.stringify({
          action: 'send',
          audienceMode,
          campaign,
          ...(scheduledAt ? { scheduledAt: new Date(scheduledAt).toISOString() } : {}),
        }),
      });
      const data: any = await res.json();
      if (res.ok && data?.ok) {
        setBlastResult({
          ok: true,
          text: data.scheduledAt
            ? `Campaign scheduled for ${new Date(data.scheduledAt).toLocaleString('en-GB')} to ${data.sentCount} of ${data.totalRecipients} eligible recipients via Resend!`
            : `Campaign sent to ${data.sentCount} of ${data.totalRecipients} eligible recipients via Resend!`,
        });
        setConfirmBlast(false);
        await fetchAudience(password);
      } else {
        setBlastResult({
          ok: false,
          text: data?.error || `Sent ${data?.sentCount || 0}, failed ${data?.failedCount || 0}.`,
        });
      }
    } catch {
      setBlastResult({ ok: false, text: 'Network error sending campaign.' });
    } finally {
      setSendingBlast(false);
    }
  };

  const exportCsv = () => {
    const rows = [
      ['Email', 'Name', 'Source', 'Status', 'Added'],
      ...contacts.map((c) => [
        c.email,
        c.name || '',
        c.source,
        c.unsubscribed ? 'Unsubscribed' : 'Active',
        c.addedAt || '',
      ]),
    ];
    const csv = rows.map((r) => r.map((v) => `"${String(v).replace(/"/g, '""')}"`).join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `swpa-vip-list-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  if (!unlocked) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center px-4 py-16">
        <form
          onSubmit={handleLogin}
          className="w-full max-w-md bg-[#111318] border border-[#2b3038] rounded-xl p-8 space-y-5 shadow-2xl font-sans"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-[#c8102e]/20 border border-[#c8102e]/40 flex items-center justify-center">
              <Mail className="w-5 h-5 text-[#ff4d6d]" />
            </div>
            <div>
              <h1 className="text-2xl font-bebas tracking-wider text-white uppercase leading-none">
                VIP Email Campaign Studio
              </h1>
              <p className="text-xs text-[#9ca3af] mt-0.5">Private SWPA Admin Tool</p>
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-[#d1d5db] mb-1.5">
              Admin Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter admin password..."
              className="w-full bg-[#0a0b0d] border border-[#373c44] focus:border-white rounded-lg px-3.5 py-2.5 text-sm text-white outline-none"
              autoFocus
            />
          </div>

          {authError && (
            <div className="flex items-center gap-2 text-xs text-[#fca5a5] bg-[#2a090d] border border-[#7f1d1d] rounded-lg px-3 py-2">
              <AlertCircle className="w-4 h-4 flex-shrink-0" />
              <span>{authError}</span>
            </div>
          )}

          <button
            type="submit"
            disabled={loadingAudience}
            className="w-full py-3 rounded-lg bg-white hover:bg-gray-200 text-black font-extrabold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-colors disabled:opacity-50"
          >
            {loadingAudience ? <Loader2 className="w-4 h-4 animate-spin" /> : <Lock className="w-4 h-4" />}
            <span>{loadingAudience ? 'Unlocking...' : 'Unlock Campaign Studio'}</span>
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 pb-20 space-y-6 font-sans">
      {/* Header Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#242830] pb-5">
        <div>
          <Link
            href="/admin"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#9ca3af] hover:text-white uppercase tracking-wider mb-2"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Profit Dashboard</span>
          </Link>
          <h1 className="text-3xl sm:text-4xl font-bebas tracking-wider text-white uppercase leading-none">
            VIP Email Campaign Studio
          </h1>
          <p className="text-xs text-[#9ca3af] mt-1">
            Build high-converting product drop emails &amp; blast all VIP subscribers + past buyers via Resend.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => fetchAudience(password)}
            disabled={loadingAudience}
            className="px-3.5 py-2 rounded-lg bg-[#161920] hover:bg-[#1e222b] border border-[#2f3540] text-xs font-bold text-white flex items-center gap-2"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loadingAudience ? 'animate-spin' : ''}`} />
            <span>Sync VIP List</span>
          </button>
          <button
            type="button"
            onClick={exportCsv}
            className="px-3.5 py-2 rounded-lg bg-[#161920] hover:bg-[#1e222b] border border-[#2f3540] text-xs font-bold text-white flex items-center gap-2"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export CSV</span>
          </button>
        </div>
      </div>

      {/* Audience Summary & Quick Add Bar */}
      <div className="bg-[#111318] border border-[#262b33] rounded-xl p-4 sm:p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-4">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-lg bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center">
                <Users className="w-4 h-4 text-emerald-400" />
              </div>
              <div>
                <div className="text-lg font-extrabold text-white leading-none">{totalActive} Active VIPs</div>
                <div className="text-[11px] text-[#9ca3af] mt-0.5">
                  Auto-synced from Resend VIP list + past buyers ({totalUnsubscribed} unsubscribed)
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setShowContactsList((v) => !v)}
              className="text-xs font-bold text-[#d1d5db] hover:text-white underline inline-flex items-center gap-1"
            >
              <span>{showContactsList ? 'Hide' : 'View'} VIP Emails</span>
              {showContactsList ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
            </button>
          </div>

          <form onSubmit={handleAddContacts} className="flex flex-wrap items-center gap-2 w-full lg:w-auto">
            <input
              type="text"
              value={newEmailsInput}
              onChange={(e) => setNewEmailsInput(e.target.value)}
              placeholder="Add VIP emails (comma or space separated)..."
              className="flex-1 lg:w-72 bg-[#0a0b0d] border border-[#373c44] focus:border-white rounded-lg px-3 py-2 text-xs text-white outline-none"
            />
            <button
              type="submit"
              disabled={addingContacts || !newEmailsInput.trim()}
              className="px-3.5 py-2 rounded-lg bg-white hover:bg-gray-200 text-black font-extrabold text-xs uppercase tracking-wider flex items-center gap-1.5 disabled:opacity-50"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>{addingContacts ? 'Adding...' : 'Add VIPs'}</span>
            </button>
          </form>
        </div>

        {addContactsMsg && (
          <p className="text-xs text-emerald-400 font-semibold">{addContactsMsg}</p>
        )}

        {showContactsList && (
          <div className="border-t border-[#242830] pt-3 space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#9ca3af]">
              <span className="inline-flex items-center gap-1.5 text-emerald-300 font-semibold">
                <ShieldCheck className="w-3.5 h-3.5" />
                GDPR Protected: PII is never embedded in HTML, served no-store, and masked by default.
              </span>
              <button
                type="button"
                onClick={() => setRevealEmails((v) => !v)}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-[#181b22] hover:bg-[#232732] text-white font-bold"
              >
                {revealEmails ? <EyeOff className="w-3 h-3" /> : <Eye className="w-3 h-3" />}
                <span>{revealEmails ? 'Mask Emails' : 'Reveal Emails'}</span>
              </button>
            </div>
            <div className="max-h-56 overflow-y-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
              {contacts.length === 0 ? (
                <p className="text-xs text-[#9ca3af]">No VIP contacts found yet.</p>
              ) : (
                contacts.map((c) => (
                  <div
                    key={c.email}
                    className={`flex items-center justify-between gap-2 px-3 py-2 rounded-lg border text-xs ${
                      c.unsubscribed
                        ? 'bg-[#1a1012] border-[#4c1d24] text-[#9ca3af] line-through'
                        : 'bg-[#0b0d10] border-[#242830] text-white'
                    }`}
                  >
                    <div className="min-w-0">
                      <div className="font-semibold truncate">
                        {revealEmails ? c.email : maskEmail(c.email)}
                      </div>
                      {c.name && <div className="text-[10px] text-[#9ca3af] truncate">{c.name}</div>}
                    </div>
                    <div className="flex items-center gap-1.5 flex-shrink-0">
                      <span className="text-[10px] uppercase tracking-wider px-2 py-0.5 rounded bg-[#181b22] text-[#9ca3af]">
                        {c.unsubscribed ? 'unsub' : c.source.replace('_', ' ')}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleForgetContact(c.email)}
                        disabled={erasingEmail === c.email}
                        title="GDPR Right to Erasure — Unsubscribe & Delete from Resend Audience"
                        className="p-1 rounded hover:bg-red-950 text-[#9ca3af] hover:text-red-400 transition-colors"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        )}
      </div>

      {/* Live Campaign Open Rates, Clicks & Responses Tracker */}
      <div className="bg-[#111318] border border-[#262b33] rounded-xl p-4 sm:p-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <BarChart3 className="w-4 h-4 text-sky-400" />
            <h2 className="text-sm font-extrabold uppercase tracking-wider text-white">
              Live Campaign Analytics (Open Rates, Clicks &amp; Replies)
            </h2>
          </div>
          <span className="text-[11px] text-[#9ca3af]">
            All customer replies route directly to <strong className="text-white">sales@swpamerch.uk</strong>
          </span>
        </div>

        {analytics.length === 0 ? (
          <p className="text-xs text-[#9ca3af]">
            No campaigns sent yet. Once you send your first VIP drop or Google Review email, live delivery, open rate (%), and click rate (%) will appear here automatically from Resend.
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-[#242830] text-[10px] uppercase tracking-wider text-[#9ca3af]">
                  <th className="py-2 pr-4">Campaign Subject</th>
                  <th className="py-2 px-2 text-right">Sent</th>
                  <th className="py-2 px-2 text-right">Delivered</th>
                  <th className="py-2 px-2 text-right">Opened</th>
                  <th className="py-2 px-2 text-right">Open Rate</th>
                  <th className="py-2 px-2 text-right">Clicked</th>
                  <th className="py-2 px-2 text-right">Click Rate</th>
                  <th className="py-2 pl-2 text-right">Bounced</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#1e222a]">
                {analytics.map((a) => (
                  <tr key={a.subject} className="text-[#e5e7eb]">
                    <td className="py-2.5 pr-4 font-bold text-white max-w-xs truncate">{a.subject}</td>
                    <td className="py-2.5 px-2 text-right">{a.sent}</td>
                    <td className="py-2.5 px-2 text-right text-emerald-400">{a.delivered}</td>
                    <td className="py-2.5 px-2 text-right text-sky-400">{a.opened}</td>
                    <td className="py-2.5 px-2 text-right font-extrabold text-sky-300">{a.openRatePct}%</td>
                    <td className="py-2.5 px-2 text-right text-amber-300">{a.clicked}</td>
                    <td className="py-2.5 px-2 text-right font-extrabold text-amber-300">{a.clickRatePct}%</td>
                    <td className="py-2.5 pl-2 text-right text-red-400">{a.bounced}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Main 2-Column Studio: Composer (Left) + Live Preview & Send (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Composer */}
        <div className="lg:col-span-6 space-y-5">
          {/* Presets */}
          <div className="bg-[#111318] border border-[#262b33] rounded-xl p-4 space-y-3">
            <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-amber-300">
              <Sparkles className="w-4 h-4" />
              <span>1-Click High-Converting Presets</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              {CAMPAIGN_PRESETS.map((preset) => (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => applyPreset(preset.id)}
                  className={`text-left p-3 rounded-lg border transition-all ${
                    activePresetId === preset.id
                      ? 'bg-white text-black border-white'
                      : 'bg-[#0b0d10] text-white border-[#2b3038] hover:border-[#6b7280]'
                  }`}
                >
                  <div className="text-xs font-extrabold leading-snug">{preset.name}</div>
                  <div
                    className={`text-[10px] mt-1 leading-snug ${
                      activePresetId === preset.id ? 'text-gray-700' : 'text-[#9ca3af]'
                    }`}
                  >
                    {preset.description}
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Copy Fields */}
          <div className="bg-[#111318] border border-[#262b33] rounded-xl p-4 sm:p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-sm font-extrabold uppercase tracking-wider text-white">
                Email Copy, Theme &amp; VIP Offer
              </h2>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleSaveDraft}
                  className="px-2.5 py-1.5 rounded-lg bg-[#181b22] hover:bg-[#232732] border border-[#343a46] text-[11px] font-bold text-white inline-flex items-center gap-1.5"
                >
                  <Save className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Save Draft</span>
                </button>
                <button
                  type="button"
                  onClick={handleCopyHtml}
                  className="px-2.5 py-1.5 rounded-lg bg-[#181b22] hover:bg-[#232732] border border-[#343a46] text-[11px] font-bold text-white inline-flex items-center gap-1.5"
                >
                  <Copy className="w-3.5 h-3.5 text-sky-400" />
                  <span>{copiedHtml ? 'Copied!' : 'Copy HTML'}</span>
                </button>
              </div>
            </div>

            {draftMsg && <p className="text-xs text-emerald-400 font-semibold">{draftMsg}</p>}

            {savedDrafts.length > 0 && (
              <div className="rounded-lg bg-[#0b0d10] border border-[#242830] p-2.5 space-y-1.5">
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#9ca3af]">
                  Saved Drafts ({savedDrafts.length})
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {savedDrafts.map((d) => (
                    <div
                      key={d.id}
                      className="inline-flex items-center gap-1 bg-[#161920] border border-[#2b3038] rounded-md px-2 py-1 text-[11px]"
                    >
                      <button
                        type="button"
                        onClick={() => {
                          setCampaign({ ...d.payload, productHandles: [...d.payload.productHandles] });
                          setActivePresetId('saved-draft');
                        }}
                        className="text-white hover:text-emerald-300 font-semibold max-w-[180px] truncate"
                      >
                        {d.name}
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeleteDraft(d.id)}
                        className="text-[#9ca3af] hover:text-red-400 p-0.5"
                        aria-label="Delete draft"
                      >
                        <Trash2 className="w-3 h-3" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Theme Switcher */}
            <div className="space-y-1.5">
              <label className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#9ca3af]">
                <Palette className="w-3.5 h-3.5 text-amber-300" />
                <span>Email Visual Theme</span>
              </label>
              <div className="grid grid-cols-3 gap-2">
                {(
                  [
                    { id: 'festive_crimson', label: 'Festive Crimson & Gold' },
                    { id: 'dark_steel', label: 'Dark Steel' },
                    { id: 'patriot_navy', label: 'Patriot Navy' },
                  ] as { id: CampaignTheme; label: string }[]
                ).map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setCampaign({ ...campaign, theme: t.id })}
                    className={`px-2.5 py-2 rounded-lg border text-[11px] font-bold transition-all ${
                      (campaign.theme || 'dark_steel') === t.id
                        ? 'bg-white text-black border-white'
                        : 'bg-[#0b0d10] text-[#d1d5db] border-[#2b3038] hover:border-[#6b7280]'
                    }`}
                  >
                    {t.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-[#9ca3af] mb-1">
                Subject Line (Aim for urgency + curiosity)
              </label>
              <input
                type="text"
                value={campaign.subject}
                onChange={(e) => setCampaign({ ...campaign, subject: e.target.value })}
                className="w-full bg-[#0a0b0d] border border-[#373c44] focus:border-white rounded-lg px-3 py-2 text-sm text-white outline-none"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-[#9ca3af] mb-1">
                Inbox Preheader (Preview text next to subject)
              </label>
              <input
                type="text"
                value={campaign.preheader}
                onChange={(e) => setCampaign({ ...campaign, preheader: e.target.value })}
                className="w-full bg-[#0a0b0d] border border-[#373c44] focus:border-white rounded-lg px-3 py-2 text-xs text-white outline-none"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-[#9ca3af] mb-1">
                  Top Badge Pill
                </label>
                <input
                  type="text"
                  value={campaign.badgeText}
                  onChange={(e) => setCampaign({ ...campaign, badgeText: e.target.value })}
                  className="w-full bg-[#0a0b0d] border border-[#373c44] focus:border-white rounded-lg px-3 py-2 text-xs text-white outline-none"
                />
              </div>
              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-[#9ca3af] mb-1">
                  Primary Button Label
                </label>
                <input
                  type="text"
                  value={campaign.ctaLabel}
                  onChange={(e) => setCampaign({ ...campaign, ctaLabel: e.target.value })}
                  className="w-full bg-[#0a0b0d] border border-[#373c44] focus:border-white rounded-lg px-3 py-2 text-xs text-white outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-[#9ca3af] mb-1">
                Hero Headline
              </label>
              <input
                type="text"
                value={campaign.headline}
                onChange={(e) => setCampaign({ ...campaign, headline: e.target.value })}
                className="w-full bg-[#0a0b0d] border border-[#373c44] focus:border-white rounded-lg px-3 py-2 text-sm font-bold text-white outline-none"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-[#9ca3af] mb-1">
                  Personal Greeting (supports {'{{first_name}}'})
                </label>
                <input
                  type="text"
                  value={campaign.greetingLine || ''}
                  onChange={(e) => setCampaign({ ...campaign, greetingLine: e.target.value })}
                  placeholder="Hi {{first_name}},"
                  className="w-full bg-[#0a0b0d] border border-[#373c44] focus:border-white rounded-lg px-3 py-2 text-xs text-white outline-none"
                />
              </div>
              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-[#9ca3af] mb-1">
                  CTA Destination URL
                </label>
                <input
                  type="text"
                  value={campaign.ctaUrl}
                  onChange={(e) => setCampaign({ ...campaign, ctaUrl: e.target.value })}
                  className="w-full bg-[#0a0b0d] border border-[#373c44] focus:border-white rounded-lg px-3 py-2 text-xs text-white outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-[#9ca3af] mb-1">
                Persuasive Intro Copy
              </label>
              <textarea
                rows={4}
                value={campaign.introCopy}
                onChange={(e) => setCampaign({ ...campaign, introCopy: e.target.value })}
                className="w-full bg-[#0a0b0d] border border-[#373c44] focus:border-white rounded-lg px-3 py-2 text-xs text-white outline-none leading-relaxed"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-[#9ca3af] mb-1">
                P.S. / Personal Note (Optional callout below products)
              </label>
              <textarea
                rows={2}
                value={campaign.personalNote || ''}
                onChange={(e) => setCampaign({ ...campaign, personalNote: e.target.value })}
                placeholder="P.S. Tap any item above and VIPDROP14 applies automatically..."
                className="w-full bg-[#0a0b0d] border border-[#373c44] focus:border-white rounded-lg px-3 py-2 text-xs text-white outline-none leading-relaxed"
              />
            </div>

            {/* 1-Click Registered Promo Code Pills */}
            <div className="space-y-2 rounded-lg bg-[#0b0d10] border border-[#242830] p-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-emerald-400">
                  <Tag className="w-3.5 h-3.5" />
                  <span>1-Click Live Checkout Promo Codes (Auto-Applied in Links!)</span>
                </span>
                {activePromoDef && (
                  <span className="text-[10px] font-extrabold text-emerald-300 bg-emerald-950/60 border border-emerald-500/40 px-2 py-0.5 rounded-full">
                    LIVE: -{activePromoDef.percentOff}% Shown on Every Email Card
                  </span>
                )}
              </div>
              <div className="flex flex-wrap gap-1.5">
                {['VIPDROP14', 'WELCOME10', 'STEEL10', 'FIRST20', ''].map((code) => {
                  const def = code ? PROMO_CODES[code] : null;
                  const active = (campaign.promoCode || '').trim().toUpperCase() === code;
                  return (
                    <button
                      key={code || 'none'}
                      type="button"
                      onClick={() => applyPromoPill(code)}
                      className={`px-2.5 py-1.5 rounded-md text-[11px] font-extrabold uppercase tracking-wider border transition-colors ${
                        active
                          ? 'bg-emerald-500 text-black border-emerald-400'
                          : 'bg-[#161920] text-[#d1d5db] border-[#2e3440] hover:border-white'
                      }`}
                    >
                      {code ? `${code} (${def?.percentOff}%)` : 'No Code'}
                    </button>
                  );
                })}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-[#9ca3af] mb-1">
                    Promo Code
                  </label>
                  <input
                    type="text"
                    value={campaign.promoCode || ''}
                    onChange={(e) => setCampaign({ ...campaign, promoCode: e.target.value })}
                    placeholder="e.g. VIPDROP14"
                    className="w-full bg-[#0a0b0d] border border-[#373c44] focus:border-white rounded-lg px-3 py-2 text-xs text-white font-mono uppercase outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-[#9ca3af] mb-1">
                    Promo Banner Headline
                  </label>
                  <input
                    type="text"
                    value={campaign.promoLabel || ''}
                    onChange={(e) => setCampaign({ ...campaign, promoLabel: e.target.value })}
                    placeholder="VIP 14% OFF NEW DROP"
                    className="w-full bg-[#0a0b0d] border border-[#373c44] focus:border-white rounded-lg px-3 py-2 text-xs text-white outline-none"
                  />
                </div>
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-[#9ca3af] mb-1">
                Urgency / Delivery Note (Bottom callout box)
              </label>
              <input
                type="text"
                value={campaign.urgencyNote || ''}
                onChange={(e) => setCampaign({ ...campaign, urgencyNote: e.target.value })}
                className="w-full bg-[#0a0b0d] border border-[#373c44] focus:border-white rounded-lg px-3 py-2 text-xs text-white outline-none"
              />
            </div>
          </div>

          {/* Product Picker */}
          <div className="bg-[#111318] border border-[#262b33] rounded-xl p-4 sm:p-5 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-sm font-extrabold uppercase tracking-wider text-white">
                Featured Products ({campaign.productHandles.length} selected)
              </h2>
              <div className="relative">
                <Search className="w-3.5 h-3.5 text-[#9ca3af] absolute left-2.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={productQuery}
                  onChange={(e) => setProductQuery(e.target.value)}
                  placeholder="Filter products..."
                  className="bg-[#0a0b0d] border border-[#373c44] rounded-lg pl-8 pr-3 py-1.5 text-xs text-white outline-none w-48"
                />
              </div>
            </div>

            {/* Quick Collection Multi-Select */}
            <div className="flex flex-wrap gap-1.5">
              <button
                type="button"
                onClick={() =>
                  selectQuickGroup([
                    'defund-bbc-hoodie',
                    'defund-bbc-t-shirt',
                    'defund-bbc-cap',
                    'defund-bbc-mug',
                    'defund-bbc-leg-joggers',
                    'defund-bbc-cuffed-joggers',
                  ])
                }
                className="px-2.5 py-1 rounded bg-[#181b22] hover:bg-white hover:text-black border border-[#333946] text-[10px] font-extrabold uppercase tracking-wider text-amber-300 transition-colors"
              >
                + All 6 Defund BBC
              </button>
              <button
                type="button"
                onClick={() =>
                  selectQuickGroup([
                    'swpa-heavyweight-440gsm-hoodie',
                    'original-swpa-night-patrol-hoodie',
                    'swpa-printed-zip-up-hoodie',
                    'swpa-classic-t-shirt',
                    'awdis-college-hoodie-swpa-womens-night-patrol-hoodie',
                    'swpa-snood',
                  ])
                }
                className="px-2.5 py-1 rounded bg-[#181b22] hover:bg-white hover:text-black border border-[#333946] text-[10px] font-extrabold uppercase tracking-wider text-white transition-colors"
              >
                + Top 6 Bestsellers
              </button>
              <button
                type="button"
                onClick={() =>
                  selectQuickGroup([
                    'swpa-weatherproof-car-sticker-3-4in',
                    'swpa-bottle-opener-keyring',
                    'swpa-snood',
                    'swpa-classic-crest-mug',
                    'defund-bbc-mug',
                    'swpa-stainless-travel-mug',
                  ])
                }
                className="px-2.5 py-1 rounded bg-[#181b22] hover:bg-white hover:text-black border border-[#333946] text-[10px] font-extrabold uppercase tracking-wider text-emerald-300 transition-colors"
              >
                + Gift Accessories (6)
              </button>
              {campaign.productHandles.length > 0 && (
                <button
                  type="button"
                  onClick={() => selectQuickGroup([])}
                  className="px-2.5 py-1 rounded bg-[#1a1012] hover:bg-red-950 border border-[#4c1d24] text-[10px] font-bold uppercase tracking-wider text-red-300"
                >
                  Clear All
                </button>
              )}
            </div>

            {/* Selected Order Chips */}
            {campaign.productHandles.length > 0 && (
              <div className="flex flex-wrap gap-1.5 pt-1">
                {campaign.productHandles.map((h, idx) => {
                  const p = PRODUCTS.find((item) => item.handle === h);
                  if (!p) return null;
                  return (
                    <div
                      key={h}
                      className="inline-flex items-center gap-1 rounded-md bg-[#182028] border border-emerald-500/40 px-2 py-1 text-[10px] text-white"
                    >
                      <span className="font-mono text-emerald-400">#{idx + 1}</span>
                      <span className="max-w-[140px] truncate font-semibold">{p.title}</span>
                      <button
                        type="button"
                        onClick={() => moveSelectedProduct(h, -1)}
                        disabled={idx === 0}
                        className="p-0.5 text-[#9ca3af] hover:text-white disabled:opacity-30"
                        aria-label="Move earlier"
                      >
                        <ArrowUp className="w-3 h-3" />
                      </button>
                      <button
                        type="button"
                        onClick={() => moveSelectedProduct(h, 1)}
                        disabled={idx === campaign.productHandles.length - 1}
                        className="p-0.5 text-[#9ca3af] hover:text-white disabled:opacity-30"
                        aria-label="Move later"
                      >
                        <ArrowDown className="w-3 h-3" />
                      </button>
                    </div>
                  );
                })}
              </div>
            )}

            <div className="max-h-72 overflow-y-auto grid grid-cols-1 sm:grid-cols-2 gap-2 pr-1">
              {filteredProducts.map((p) => {
                const selected = campaign.productHandles.includes(p.handle);
                return (
                  <button
                    key={p.handle}
                    type="button"
                    onClick={() => toggleProduct(p.handle)}
                    className={`flex items-center gap-2.5 p-2 rounded-lg border text-left transition-all ${
                      selected
                        ? 'bg-[#1a1f29] border-emerald-400 text-white'
                        : 'bg-[#0b0d10] border-[#242830] text-[#d1d5db] hover:border-[#4b5563]'
                    }`}
                  >
                    <img
                      src={p.featuredImage}
                      alt={p.title}
                      className="w-10 h-10 object-cover rounded bg-black flex-shrink-0"
                    />
                    <div className="min-w-0 flex-1">
                      <div className="text-xs font-bold truncate">{p.title}</div>
                      <div className="text-[11px] text-[#9ca3af]">£{Number(p.startingPrice).toFixed(2)}</div>
                    </div>
                    <div
                      className={`w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 ${
                        selected ? 'bg-emerald-500 text-black' : 'border border-[#4b5563]'
                      }`}
                    >
                      {selected && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right: Live Preview + Test & Blast Controls */}
        <div className="lg:col-span-6 space-y-5 lg:sticky lg:top-24">
          {/* Send Controls Card */}
          <div className="bg-[#111318] border border-[#262b33] rounded-xl p-4 sm:p-5 space-y-4">
            <h2 className="text-sm font-extrabold uppercase tracking-wider text-white">
              Test &amp; Send Campaign
            </h2>

            {/* Step 1: Send Test */}
            <div className="flex flex-wrap items-center gap-2">
              <input
                type="email"
                value={testEmail}
                onChange={(e) => setTestEmail(e.target.value)}
                placeholder="Your email for test send..."
                className="flex-1 bg-[#0a0b0d] border border-[#373c44] focus:border-white rounded-lg px-3 py-2.5 text-xs text-white outline-none"
              />
              <button
                type="button"
                onClick={handleSendTest}
                disabled={sendingTest || !testEmail}
                className="px-4 py-2.5 rounded-lg bg-[#1f242d] hover:bg-[#2a303c] border border-[#454c59] text-white font-bold text-xs uppercase tracking-wider flex items-center gap-1.5 disabled:opacity-50"
              >
                {sendingTest ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Mail className="w-3.5 h-3.5" />}
                <span>Send Test Email</span>
              </button>
            </div>

            {testResult && (
              <div
                className={`text-xs px-3 py-2 rounded-lg border flex items-center gap-2 ${
                  testResult.ok
                    ? 'bg-emerald-950/40 border-emerald-500/40 text-emerald-300'
                    : 'bg-[#2a090d] border-[#7f1d1d] text-[#fca5a5]'
                }`}
              >
                {testResult.ok ? <CheckCircle2 className="w-4 h-4 flex-shrink-0" /> : <AlertCircle className="w-4 h-4 flex-shrink-0" />}
                <span>{testResult.text}</span>
              </div>
            )}

            {/* Step 2: GDPR Audience Mode + Send to All VIPs */}
            <div className="border-t border-[#242830] pt-4 space-y-3">
              <div className="space-y-1.5">
                <span className="block text-[10px] font-bold uppercase tracking-wider text-[#9ca3af]">
                  GDPR / UK PECR Recipient Scope
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setAudienceMode('all_pecr');
                      setConfirmBlast(false);
                    }}
                    className={`p-2.5 rounded-lg border text-left text-xs transition-all ${
                      audienceMode === 'all_pecr'
                        ? 'bg-white text-black border-white font-extrabold'
                        : 'bg-[#0b0d10] text-[#d1d5db] border-[#2b3038] hover:border-[#6b7280]'
                    }`}
                  >
                    <div>VIPs + Past Buyers ({totalActive})</div>
                    <div className={`text-[10px] font-normal mt-0.5 ${audienceMode === 'all_pecr' ? 'text-gray-700' : 'text-[#9ca3af]'}`}>
                      UK PECR Soft Opt-In • Similar products
                    </div>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setAudienceMode('vip_only');
                      setConfirmBlast(false);
                    }}
                    className={`p-2.5 rounded-lg border text-left text-xs transition-all ${
                      audienceMode === 'vip_only'
                        ? 'bg-white text-black border-white font-extrabold'
                        : 'bg-[#0b0d10] text-[#d1d5db] border-[#2b3038] hover:border-[#6b7280]'
                    }`}
                  >
                    <div>Explicit VIP Opt-Ins Only ({totalVipOptInOnly})</div>
                    <div className={`text-[10px] font-normal mt-0.5 ${audienceMode === 'vip_only' ? 'text-gray-700' : 'text-[#9ca3af]'}`}>
                      Newsletter &amp; manually added VIPs
                    </div>
                  </button>
                </div>
              </div>

              {/* Optional Resend Scheduled Delivery */}
              <div className="rounded-lg bg-[#0b0d10] border border-[#242830] p-3 space-y-1.5">
                <label className="flex items-center justify-between gap-2 text-[10px] font-bold uppercase tracking-wider text-[#9ca3af]">
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-sky-400" />
                    <span>Schedule Send Time (Optional — leave blank to send immediately)</span>
                  </span>
                  {scheduledAt && (
                    <button
                      type="button"
                      onClick={() => setScheduledAt('')}
                      className="text-red-400 hover:text-red-300 underline"
                    >
                      Clear
                    </button>
                  )}
                </label>
                <input
                  type="datetime-local"
                  value={scheduledAt}
                  onChange={(e) => setScheduledAt(e.target.value)}
                  className="w-full bg-[#111318] border border-[#373c44] focus:border-white rounded-lg px-3 py-2 text-xs text-white outline-none"
                />
              </div>

              {!confirmBlast ? (
                <button
                  type="button"
                  onClick={() => setConfirmBlast(true)}
                  disabled={targetRecipientCount === 0 || sendingBlast}
                  className="w-full py-3.5 rounded-lg bg-[#c8102e] hover:bg-[#a60d26] text-white font-extrabold text-xs sm:text-sm uppercase tracking-wider flex items-center justify-center gap-2 transition-colors disabled:opacity-50"
                >
                  <Send className="w-4 h-4" />
                  <span>
                    {scheduledAt
                      ? `Schedule Campaign for ${targetRecipientCount} Recipients`
                      : `Send Campaign to ${targetRecipientCount} Recipients`}
                  </span>
                </button>
              ) : (
                <div className="rounded-lg border-2 border-[#c8102e] bg-[#220a0e] p-4 space-y-3">
                  <p className="text-xs text-white leading-relaxed">
                    <strong>Confirm GDPR-Compliant Blast:</strong> This will{' '}
                    {scheduledAt
                      ? `schedule for ${new Date(scheduledAt).toLocaleString('en-GB')} to `
                      : 'immediately email '}
                    <strong className="text-amber-300">{targetRecipientCount} active recipients</strong> (personalized with first name, auto-applied{' '}
                    {campaign.promoCode ? `code ${campaign.promoCode.toUpperCase()}` : 'links'}, 1-click unsubscribe &amp; open/click tracking) with subject{' '}
                    <strong className="text-white">&ldquo;{campaign.subject}&rdquo;</strong>. Have you checked your test email first?
                  </p>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={handleSendBlast}
                      disabled={sendingBlast}
                      className="flex-1 py-2.5 rounded-lg bg-[#c8102e] hover:bg-[#a60d26] text-white font-extrabold text-xs uppercase tracking-wider flex items-center justify-center gap-2 disabled:opacity-50"
                    >
                      {sendingBlast ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
                      <span>{sendingBlast ? 'Sending Batch...' : `Yes — Send to ${targetRecipientCount} Now`}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmBlast(false)}
                      disabled={sendingBlast}
                      className="px-4 py-2.5 rounded-lg bg-[#1c2028] hover:bg-[#272c36] text-white font-bold text-xs uppercase"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              )}

              {blastResult && (
                <div
                  className={`text-xs px-3 py-2.5 rounded-lg border flex items-center gap-2 ${
                    blastResult.ok
                      ? 'bg-emerald-950/40 border-emerald-500/40 text-emerald-300'
                      : 'bg-[#2a090d] border-[#7f1d1d] text-[#fca5a5]'
                  }`}
                >
                  {blastResult.ok ? <CheckCircle2 className="w-4 h-4 flex-shrink-0" /> : <AlertCircle className="w-4 h-4 flex-shrink-0" />}
                  <span>{blastResult.text}</span>
                </div>
              )}
            </div>
          </div>

          {/* Live Email Preview */}
          <div className="bg-[#111318] border border-[#262b33] rounded-xl overflow-hidden">
            <div className="flex items-center justify-between px-4 py-3 border-b border-[#242830] bg-[#0c0e12]">
              <span className="text-xs font-extrabold uppercase tracking-wider text-white">
                Live Inbox Preview
              </span>
              <div className="flex items-center gap-1 bg-[#161920] p-1 rounded-lg border border-[#2b3038]">
                <button
                  type="button"
                  onClick={() => setPreviewMode('desktop')}
                  className={`px-2.5 py-1 rounded text-[11px] font-bold flex items-center gap-1 ${
                    previewMode === 'desktop' ? 'bg-white text-black' : 'text-[#9ca3af] hover:text-white'
                  }`}
                >
                  <Monitor className="w-3.5 h-3.5" />
                  <span>Desktop</span>
                </button>
                <button
                  type="button"
                  onClick={() => setPreviewMode('mobile')}
                  className={`px-2.5 py-1 rounded text-[11px] font-bold flex items-center gap-1 ${
                    previewMode === 'mobile' ? 'bg-white text-black' : 'text-[#9ca3af] hover:text-white'
                  }`}
                >
                  <Smartphone className="w-3.5 h-3.5" />
                  <span>Mobile</span>
                </button>
              </div>
            </div>

            <div className="bg-[#060709] p-3 flex justify-center">
              <iframe
                title="VIP Campaign Email Preview"
                srcDoc={livePreviewHtml}
                className="bg-[#060709] rounded-lg border border-[#242830] transition-all"
                style={{
                  width: previewMode === 'mobile' ? '375px' : '100%',
                  height: '720px',
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
