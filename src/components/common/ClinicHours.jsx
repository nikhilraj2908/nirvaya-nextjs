'use client';

import React, { useSyncExternalStore } from 'react';
import { Clock, ShieldCheck } from 'lucide-react';
import SafeLink from '@/components/common/SafeLink';
import { useLanguage } from '@/context/LanguageContext';

/**
 * Compute live clinic open/closed status in IST (Asia/Kolkata).
 * Mon-Sat: 09:30 - 19:30 ('open')
 * Sun:     10:00 - 13:00 ('sunday-open')
 * Else:    'closed'
 */
export function getClinicOpenStatusKey(date = new Date()) {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: 'Asia/Kolkata',
    weekday: 'short',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23'
  }).formatToParts(date);

  const getPart = (type) => parts.find((p) => p.type === type)?.value || '';
  const weekday = getPart('weekday');
  const hour = Number(getPart('hour'));
  const minute = Number(getPart('minute'));
  const totalMinutes = hour * 60 + minute;

  if (weekday === 'Sun') {
    return totalMinutes >= 10 * 60 && totalMinutes < 13 * 60 ? 'sunday-open' : 'closed';
  }
  return totalMinutes >= 9 * 60 + 30 && totalMinutes < 19 * 60 + 30 ? 'open' : 'closed';
}

const subscribeMinuteTick = (onStoreChange) => {
  const id = window.setInterval(onStoreChange, 60000);
  return () => window.clearInterval(id);
};

const getClientStatusSnapshot = () => getClinicOpenStatusKey(new Date());
const getServerStatusSnapshot = () => null;

/**
 * Time-aware IST open/closed status pill. Renders nothing on initial SSR HTML
 * so crawlers and static builds never show a stale "Open Today" at night.
 */
export function ClinicOpenStatusBadge({ className = '' }) {
  const { t } = useLanguage();
  const statusKey = useSyncExternalStore(
    subscribeMinuteTick,
    getClientStatusSnapshot,
    getServerStatusSnapshot
  );

  if (!statusKey) return null;

  const timings = t.clinic.timings;
  const badgeStyles =
    statusKey === 'open'
      ? 'bg-emerald-100 text-emerald-800 border-emerald-200'
      : statusKey === 'sunday-open'
        ? 'bg-amber-100 text-amber-800 border-amber-200'
        : 'bg-slate-200/80 text-slate-700 border-slate-300';

  const dotStyles =
    statusKey === 'open'
      ? 'bg-emerald-500 animate-pulse'
      : statusKey === 'sunday-open'
        ? 'bg-amber-500 animate-pulse'
        : 'bg-slate-500';

  const label =
    statusKey === 'open'
      ? timings.openNow
      : statusKey === 'sunday-open'
        ? timings.openSundayNow
        : timings.closedNow;

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold border shrink-0 ${badgeStyles} ${className}`}
    >
      <span className={`w-2 h-2 rounded-full ${dotStyles}`} aria-hidden="true" />
      <span>{label}</span>
    </span>
  );
}

/**
 * Shared single-source-of-truth component for Nirvaya Eyecare Centre hours
 * across Home, Doctors, Contact, Service Detail, TopBar, and Footer.
 */
export default function ClinicHours({
  variant = 'card',
  title,
  subtitle,
  notice,
  policyTitle,
  policyDesc,
  ctaLabel,
  ctaHref = '/pre-book'
}) {
  const { t } = useLanguage();
  const timings = t.clinic.timings;

  if (variant === 'topBar') {
    return <span>{timings.topBar}</span>;
  }

  if (variant === 'compactInline') {
    return <span>{timings.compact}</span>;
  }

  if (variant === 'footer') {
    return (
      <div className="space-y-0.5">
        <p className="font-semibold text-white">{timings.weekdays}</p>
        <p className="text-[11px] text-slate-300">{timings.sunday}</p>
        <p className="text-[11px] text-emerald-300 pt-0.5">{timings.emergency}</p>
      </div>
    );
  }

  if (variant === 'sidebar') {
    return (
      <div className="bg-white rounded-2xl p-6 border border-slate-200/90 shadow-sm space-y-3">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0A1E3F]">
            <Clock className="w-4 h-4 text-[#C59B27]" />
            <span>{title}</span>
          </div>
          <ClinicOpenStatusBadge />
        </div>
        <div className="text-xs text-slate-600 space-y-1.5">
          <p className="font-semibold text-slate-800">{timings.weekdays}</p>
          <p className="font-medium text-amber-800">{timings.sunday}</p>
          <p className="text-[11px] text-emerald-700 font-medium">{timings.emergency}</p>
          <p className="text-slate-500 pt-1 border-t border-slate-100">{t.clinic.fullAddress}</p>
        </div>
      </div>
    );
  }

  if (variant === 'contact') {
    return (
      <div className="p-5 rounded-2xl bg-[#F8FAFC] border border-slate-200/80 flex items-start gap-4">
        <div className="w-10 h-10 rounded-xl bg-[#0A1E3F] text-[#DFBF64] flex items-center justify-center shrink-0 mt-0.5">
          <Clock className="w-5 h-5" />
        </div>
        <div className="space-y-1.5 flex-1 min-w-0">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-sm font-bold text-[#0A1E3F]">{title}</h3>
            <ClinicOpenStatusBadge />
          </div>
          <p className="text-xs sm:text-sm text-slate-600">
            <strong>{timings.weekdaysLabel}:</strong> {timings.hours}
          </p>
          <p className="text-xs sm:text-sm text-slate-600">
            <strong>{timings.sundayLabel}:</strong> {timings.sundayHours}
          </p>
          <div className="mt-2 inline-flex items-start gap-1.5 px-2.5 py-1.5 rounded-md bg-emerald-50 text-emerald-800 text-xs font-semibold">
            <ShieldCheck className="w-3.5 h-3.5 shrink-0 mt-0.5" />
            <span>{timings.emergency}</span>
          </div>
        </div>
      </div>
    );
  }

  if (variant === 'dark') {
    return (
      <div className="bg-[#0A1E3F] text-white rounded-2xl p-7 border border-slate-700 shadow-md space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#DFBF64]">
            <Clock className="w-4 h-4" />
            <span>{title}</span>
          </div>
          <ClinicOpenStatusBadge />
        </div>

        <div className="space-y-3 text-xs text-slate-300">
          <div className="flex justify-between items-center gap-3 pb-2.5 border-b border-slate-700">
            <span>{timings.weekdaysLabel}</span>
            <strong className="text-white text-right">{timings.hours}</strong>
          </div>
          <div className="flex justify-between items-center gap-3 pb-2.5 border-b border-slate-700">
            <span>{timings.sundayLabel}</span>
            <strong className="text-[#DFBF64] text-right">{timings.sundayHours}</strong>
          </div>
          <div className="flex justify-between items-start gap-3 pb-1">
            <span className="shrink-0">{timings.emergencyLabel}</span>
            <strong className="text-emerald-300 text-right">{timings.emergency}</strong>
          </div>
        </div>

        {policyDesc && (
          <div className="p-3 rounded-lg bg-slate-900/70 border border-slate-700 text-xs text-slate-300">
            {policyTitle && <span className="text-[#DFBF64] font-bold block mb-0.5">{policyTitle}</span>}
            {policyDesc}
          </div>
        )}

        {ctaLabel && (
          <SafeLink
            href={ctaHref}
            className="w-full py-3 rounded-lg bg-[#C59B27] hover:bg-[#B38A1F] text-white font-bold text-xs text-center block transition-all cursor-pointer shadow-md"
          >
            {ctaLabel}
          </SafeLink>
        )}
      </div>
    );
  }

  // Default: 'card' (Home Page LocationSection)
  return (
    <div className="bg-sky-50/70 border border-sky-100/90 rounded-2xl p-6 sm:p-7 space-y-4 shadow-xs">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-sky-100 text-sky-800 flex items-center justify-center shrink-0">
            <Clock className="w-5 h-5 text-sky-800" />
          </div>
          <div>
            <h4 className="text-base font-bold text-[#0A1E3F]">{title}</h4>
            {subtitle && (
              <span className="text-xs text-sky-700 font-medium">{subtitle}</span>
            )}
          </div>
        </div>
        <ClinicOpenStatusBadge className="hidden sm:inline-flex" />
      </div>

      <div className="space-y-3 text-xs sm:text-sm pt-2">
        <div className="flex justify-between items-center gap-3 py-2 border-b border-sky-100/80">
          <span className="font-semibold text-slate-700">{timings.weekdaysLabel}</span>
          <span className="font-bold text-sky-950 text-right">{timings.hours}</span>
        </div>
        <div className="flex justify-between items-center gap-3 py-2 border-b border-sky-100/80">
          <span className="font-semibold text-slate-700">{timings.sundayLabel}</span>
          <span className="font-semibold text-amber-800 text-right">{timings.sundayHours}</span>
        </div>
        <div className="flex justify-between items-start gap-3 py-2">
          <span className="font-semibold text-slate-700 shrink-0">{timings.emergencyLabel}</span>
          <span className="text-emerald-700 font-bold text-right">{timings.emergency}</span>
        </div>
      </div>

      {notice && (
        <p className="text-[11px] text-slate-500 italic pt-1 border-t border-sky-100/60">
          {notice}
        </p>
      )}
    </div>
  );
}
