'use client';

import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { Clock, X, Calendar, Truck } from 'lucide-react';
import { isStorePaused, STORE_REOPEN_TIMESTAMP } from '@/lib/store-status';

// Exact 2026 Christmas cutoffs & supplier holiday break (GMT/UTC)
const USA_CUTOFF = Date.UTC(2026, 11, 3, 23, 59, 59); // 3 Dec 2026, 11:59 PM GMT
const UK_CUTOFF = Date.UTC(2026, 11, 14, 23, 59, 59); // 14 Dec 2026, 11:59 PM GMT (safe RM24 cutoff)
const SUPPLIER_CLOSE = Date.UTC(2026, 11, 23, 12, 0, 0); // 23 Dec 2026, 12:00 PM GMT
const SUPPLIER_REOPEN = Date.UTC(2027, 0, 4, 9, 0, 0); // 4 Jan 2027, 9:00 AM GMT

interface Phase {
  badge: string;
  headline: string;
  target: number;
  subnote?: string;
}

function getPhase(now: number): Phase | null {
  if (now >= SUPPLIER_REOPEN) return null;

  if (isStorePaused(now)) {
    return {
      badge: 'HOLIDAY BREAK — ORDERS PAUSED',
      headline:
        'Our UK printing suppliers are currently on their Christmas & New Year holiday break. Orders reopen 4 Jan 2027:',
      target: STORE_REOPEN_TIMESTAMP,
      subnote: 'Orders reopen 4 Jan',
    };
  }

  if (now < USA_CUTOFF) {
    return {
      badge: 'CHRISTMAS CUTOFF',
      headline: 'USA last order 3 Dec • UK last order 14 Dec — order before our supplier rests for the holidays:',
      target: USA_CUTOFF,
      subnote: 'USA cutoff',
    };
  }

  if (now < UK_CUTOFF) {
    return {
      badge: 'UK CHRISTMAS CUTOFF',
      headline: 'Order by 14 Dec (11:59pm GMT) for pre-Christmas UK dispatch before our supplier closes:',
      target: UK_CUTOFF,
      subnote: 'UK cutoff',
    };
  }

  if (now < SUPPLIER_CLOSE) {
    return {
      badge: 'HOLIDAY DELIVERY: 1–2 WEEKS',
      headline:
        'Due to the busy holiday season & supplier breaks (CLOSED 24–28 Dec & 1 Jan), delivery is currently 1–2 weeks. Suppliers close 23 Dec 12pm in:',
      target: SUPPLIER_CLOSE,
      subnote: 'Delivery currently 1–2 weeks',
    };
  }

  return {
    badge: 'HOLIDAY DELIVERY: 1–2 WEEKS',
    headline:
      'Orders open 24/7 — delivery is currently 1–2 weeks due to the busy holiday season & supplier breaks (CLOSED 24–28 Dec & 1 Jan). Normal dispatch resumes 4 Jan in:',
    target: SUPPLIER_REOPEN,
    subnote: 'Delivery currently 1–2 weeks',
  };
}

function formatRemaining(ms: number) {
  const totalSec = Math.max(0, Math.floor(ms / 1000));
  const days = Math.floor(totalSec / 86400);
  const hours = Math.floor((totalSec % 86400) / 3600);
  const mins = Math.floor((totalSec % 3600) / 60);
  const secs = totalSec % 60;
  const pad = (n: number) => String(n).padStart(2, '0');
  return { days, hours: pad(hours), mins: pad(mins), secs: pad(secs) };
}

export default function HolidayCountdownBanner() {
  const [now, setNow] = useState<number | null>(null);
  const [showSchedule, setShowSchedule] = useState(false);

  useEffect(() => {
    setNow(Date.now());
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    if (!showSchedule) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setShowSchedule(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [showSchedule]);

  if (now === null) return null;
  const phase = getPhase(now);
  if (!phase) return null;

  const t = formatRemaining(phase.target - now);

  return (
    <>
      <div className="bg-gradient-to-r from-[#2a090d] via-[#4c0d16] to-[#2a090d] border-b border-[#7f1d1d]/70 px-2.5 sm:px-3 py-1.5 sm:py-2 text-center">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-center gap-x-2 sm:gap-x-3 gap-y-1 text-[10px] sm:text-[11px] font-sans">
          <span className="inline-flex items-center gap-1 bg-[#c8102e] text-white font-black uppercase tracking-wider px-1.5 sm:px-2 py-0.5 rounded text-[9px] sm:text-[10px]">
            <Clock className="w-3 h-3" />
            {phase.badge}
          </span>

          <span className="hidden sm:inline text-[#f3f4f6] font-semibold">
            {phase.headline}
          </span>
          <span className="sm:hidden text-[#f3f4f6] font-semibold">
            {phase.subnote ? `${phase.subnote}:` : 'Order soon:'}
          </span>

          <span
            className="inline-flex items-center gap-1 font-mono font-black text-white bg-black/50 border border-white/15 px-2.5 py-0.5 rounded tracking-wider text-xs"
            aria-label={`Countdown: ${t.days} days ${t.hours} hours ${t.mins} minutes ${t.secs} seconds`}
          >
            <span>{t.days}d</span>
            <span className="text-[#f87171]">:</span>
            <span>{t.hours}h</span>
            <span className="text-[#f87171]">:</span>
            <span>{t.mins}m</span>
            <span className="text-[#f87171]">:</span>
            <span>{t.secs}s</span>
          </span>

          <button
            type="button"
            onClick={() => setShowSchedule(true)}
            className="text-[10px] font-extrabold uppercase tracking-wider text-[#fcd34d] hover:text-white underline underline-offset-2 transition-colors"
          >
            Holiday Dates
          </button>
        </div>
      </div>

      {showSchedule &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 overflow-y-auto"
            onClick={() => setShowSchedule(false)}
          >
            <div
              className="relative w-full max-w-lg max-h-[90vh] overflow-y-auto bg-[#111318] border border-[#2d3139] rounded-xl shadow-2xl text-left my-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="swpa-patriot-accent w-full" style={{ height: '4px' }} />

              <div className="flex items-center justify-between px-6 py-4 border-b border-[#23272f] sticky top-0 bg-[#111318] z-10">
                <div className="flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-[#c8102e]" />
                  <h2 className="text-2xl font-normal text-white uppercase font-bebas tracking-wider leading-none">
                    Christmas 2026 Order &amp; Supplier Schedule
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setShowSchedule(false)}
                  className="p-1.5 text-gray-300 hover:text-white hover:bg-[#1f232b] rounded transition-colors"
                  aria-label="Close holiday schedule"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-6 space-y-5 text-xs font-sans text-[#d1d5db]">
                <p className="leading-relaxed">
                  Our UK printing &amp; fulfillment supplier takes a short break over the Christmas holidays. Orders placed by <strong className="text-white">11:59pm GMT</strong> on the dates below are scheduled to ship in time for Christmas:
                </p>

                <div className="rounded-lg border border-[#282c34] bg-[#0b0d11] overflow-hidden">
                  <div className="bg-[#181b22] px-4 py-2 text-[11px] font-extrabold uppercase tracking-wider text-white flex items-center gap-1.5">
                    <Truck className="w-3.5 h-3.5 text-[#c8102e]" />
                    Last Order Dates for Christmas Delivery
                  </div>
                  <div className="divide-y divide-[#1f232b]">
                    <div className="flex items-center justify-between px-4 py-2.5">
                      <span>USA (Tracked Shipping)</span>
                      <strong className="text-[#fcd34d]">3rd December</strong>
                    </div>
                    <div className="flex items-center justify-between px-4 py-2.5">
                      <span>UK — 5-Day Items (Royal Mail 24 Tracked)</span>
                      <strong className="text-white">14th December</strong>
                    </div>
                    <div className="flex items-center justify-between px-4 py-2.5">
                      <span>UK — Standard 3-Day Items (Royal Mail 24 Tracked)</span>
                      <strong className="text-emerald-400">16th December</strong>
                    </div>
                  </div>
                </div>

                <div className="rounded-lg border border-[#282c34] bg-[#0b0d11] overflow-hidden">
                  <div className="bg-[#181b22] px-4 py-2 text-[11px] font-extrabold uppercase tracking-wider text-white flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-[#c8102e]" />
                    Supplier Holiday Closure
                  </div>
                  <div className="divide-y divide-[#1f232b]">
                    <div className="flex items-center justify-between px-4 py-2">
                      <span className="text-white font-semibold">23rd December</span>
                      <span>Open until 12pm</span>
                    </div>
                    <div className="flex items-center justify-between px-4 py-2">
                      <span className="text-white font-semibold">24th – 28th December</span>
                      <span className="text-[#f87171] font-semibold">Closed</span>
                    </div>
                    <div className="flex items-center justify-between px-4 py-2">
                      <span className="text-white font-semibold">29th – 31st December</span>
                      <span>Limited production</span>
                    </div>
                    <div className="flex items-center justify-between px-4 py-2">
                      <span className="text-white font-semibold">1st January</span>
                      <span className="text-[#f87171] font-semibold">Closed</span>
                    </div>
                    <div className="flex items-center justify-between px-4 py-2">
                      <span className="text-white font-semibold">4th January</span>
                      <span className="text-emerald-400 font-semibold">Re-open as normal</span>
                    </div>
                  </div>
                </div>

                <p className="text-[11px] text-[#9ca3af]">
                  You can still place orders 24/7 during the holiday break — they will automatically queue for priority printing as soon as production resumes.
                </p>

                <button
                  type="button"
                  onClick={() => setShowSchedule(false)}
                  className="w-full py-2.5 rounded bg-white text-black font-extrabold uppercase tracking-wider text-xs hover:bg-gray-200 transition-colors"
                >
                  Close
                </button>
              </div>
            </div>
          </div>,
          document.body
        )}
    </>
  );
}
