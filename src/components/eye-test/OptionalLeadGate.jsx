'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { User, Phone, CheckCircle2, ArrowRight, ShieldCheck, Loader2 } from 'lucide-react';
import Button from '@/components/common/Button';
import { trackEvent } from '@/lib/gtag';

export default function OptionalLeadGate({
  screeningSummary = {},
  onContinue
}) {
  const [patientName, setPatientName] = useState('');
  const [phone, setPhone] = useState('');
  const [dpdpConsent, setDpdpConsent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');

    const cleanName = patientName.trim();
    const cleanPhone = phone.replace(/\D/g, '');

    if (cleanName.length < 2) {
      setErrorMsg('Please enter your full name (minimum 2 characters).');
      return;
    }
    if (cleanPhone.length < 10) {
      setErrorMsg('Please enter a valid 10-digit mobile number.');
      return;
    }
    if (!dpdpConsent) {
      setErrorMsg('Please tick the DPDP consent box before saving your details to the front desk.');
      return;
    }

    setLoading(true);
    const consentTimestamp = new Date().toISOString();

    try {
      const payload = {
        patientName: cleanName,
        phone: cleanPhone,
        preferredSlot: 'Front Desk Callback',
        preferredDate: consentTimestamp.split('T')[0],
        specialty: 'Vision Screening — Front Desk Follow-up',
        source: 'online_eye_test',
        status: 'new',
        reason:
          screeningSummary.internalSummary ||
          `Completed online vision screening (${screeningSummary.overallBand || 'Reviewed'})`,
        internalNotes: `DPDP Consent Granted (${consentTimestamp}) | Routed to Front Desk`
      };

      const res = await fetch('/api/appointments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      const data = await res.json();

      trackEvent('eye_test_lead_submitted', {
        event_category: 'Lead Generation',
        event_label: 'Front Desk Consent Gate'
      });

      onContinue({
        name: cleanName,
        phone: cleanPhone,
        dpdpConsent: true,
        bookingRef: data?.appointment?.bookingRef || null,
        saved: Boolean(res.ok && data?.success)
      });
    } catch (_) {
      onContinue({
        name: cleanName,
        phone: cleanPhone,
        dpdpConsent: true,
        saved: false
      });
    } finally {
      setLoading(false);
    }
  };

  const handleSkip = () => {
    trackEvent('eye_test_lead_skipped', {
      event_category: 'Vision Screening',
      event_label: 'Lead Gate Skipped'
    });
    onContinue({ saved: false });
  };

  return (
    <div className="p-4 sm:p-6 max-w-lg mx-auto flex flex-col items-center text-center space-y-3.5 bg-white text-slate-900">
      <div className="w-12 h-12 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-600 flex items-center justify-center shadow-2xs">
        <CheckCircle2 className="w-6 h-6" />
      </div>

      <div className="space-y-1">
        <h3 className="font-heading text-xl sm:text-2xl font-extrabold text-[#0A1E3F]">
          All Checks Complete
        </h3>
        <p className="text-xs sm:text-sm text-slate-600 max-w-md mx-auto">
          Optional: Share your name and mobile number to send your screening summary to our front desk for callback or booking, or skip straight to your result.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="w-full space-y-3 text-left pt-1">
        {errorMsg && (
          <div className="p-2.5 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-800 font-semibold">
            {errorMsg}
          </div>
        )}

        <div className="space-y-1">
          <label className="text-xs font-bold text-[#0A1E3F] flex items-center gap-1.5">
            <User className="w-3.5 h-3.5 text-[#C59B27]" />
            <span>Full Name</span>
          </label>
          <input
            type="text"
            value={patientName}
            onChange={(e) => setPatientName(e.target.value)}
            placeholder="e.g. Rahul Sharma"
            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:border-[#C59B27] focus:ring-1 focus:ring-[#C59B27] text-xs sm:text-sm text-slate-900 bg-white outline-none transition-all"
          />
        </div>

        <div className="space-y-1">
          <label className="text-xs font-bold text-[#0A1E3F] flex items-center gap-1.5">
            <Phone className="w-3.5 h-3.5 text-[#C59B27]" />
            <span>Mobile Number</span>
          </label>
          <div className="flex items-center">
            <span className="px-3 py-2.5 rounded-l-xl bg-[#F8FAFC] border border-r-0 border-slate-300 text-xs font-bold text-[#0A1E3F]">
              +91
            </span>
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="98765 43210"
              maxLength={10}
              className="w-full px-3.5 py-2.5 rounded-r-xl border border-slate-300 focus:border-[#C59B27] focus:ring-1 focus:ring-[#C59B27] text-xs sm:text-sm text-slate-900 bg-white outline-none transition-all"
            />
          </div>
        </div>

        {/* Explicit DPDP Consent Tick-Box (Unchecked by Default) */}
        <label className="flex items-start gap-2.5 p-3 rounded-xl bg-[#FDF9EE] border border-[#DFBF64]/60 text-[11px] text-[#0A1E3F] leading-snug cursor-pointer">
          <input
            type="checkbox"
            checked={dpdpConsent}
            onChange={(e) => setDpdpConsent(e.target.checked)}
            className="mt-0.5 w-4 h-4 accent-[#0A1E3F] shrink-0 cursor-pointer"
          />
          <span>
            <strong>DPDP Consent:</strong> I consent to Nirvaya Eyecare Centre collecting and sharing my name, mobile number, and screening summary with its front desk so the care team can contact me regarding an eye check-up or appointment.
          </span>
        </label>

        <div className="pt-1 space-y-2.5">
          <Button
            type="submit"
            variant="gold"
            size="lg"
            disabled={loading}
            icon={loading ? Loader2 : ArrowRight}
            iconPosition="right"
            className="w-full font-bold text-xs sm:text-sm py-3 justify-center shadow-md cursor-pointer"
          >
            {loading ? 'Sending to Front Desk...' : 'Send to Front Desk & View Result'}
          </Button>

          <div className="text-center pt-0.5">
            <button
              type="button"
              onClick={handleSkip}
              className="text-xs font-bold text-[#0A1E3F] hover:text-[#C59B27] hover:underline cursor-pointer transition-colors"
            >
              Skip and view result directly &rarr;
            </button>
          </div>
        </div>
      </form>

      <div className="flex items-center gap-1.5 text-[11px] text-slate-500 pt-1 flex-wrap justify-center">
        <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
        <span>
          Handled under our{' '}
          <Link href="/privacy-policy" target="_blank" rel="noopener noreferrer" className="underline font-semibold text-[#0A1E3F] hover:text-[#C59B27]">
            Privacy Policy
          </Link>{' '}
          &amp;{' '}
          <Link href="/terms" target="_blank" rel="noopener noreferrer" className="underline font-semibold text-[#0A1E3F] hover:text-[#C59B27]">
            Terms of Use
          </Link>
          .
        </span>
      </div>
    </div>
  );
}
