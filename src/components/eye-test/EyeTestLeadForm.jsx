'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Phone, User, Clock, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';
import Button from '@/components/common/Button';
import { trackEvent } from '@/lib/gtag';

export default function EyeTestLeadForm({ screeningSummary }) {
  const [formData, setFormData] = useState({
    patientName: '',
    phone: '',
    preferredSlot: 'Flexible / As soon as possible',
    consent: false
  });

  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [successData, setSuccessData] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');

    if (!formData.patientName || formData.patientName.trim().length < 2) {
      setErrorMsg('Please enter your full name (minimum 2 characters).');
      return;
    }

    const cleanPhone = formData.phone.replace(/\D/g, '');
    if (!cleanPhone || cleanPhone.length < 10) {
      setErrorMsg('Please enter a valid 10-digit mobile number.');
      return;
    }

    if (!formData.consent) {
      setErrorMsg('Please tick the DPDP consent box to send your callback request to the front desk.');
      return;
    }

    setLoading(true);
    const consentTimestamp = new Date().toISOString();

    try {
      const payload = {
        patientName: formData.patientName.trim(),
        phone: cleanPhone,
        preferredSlot: formData.preferredSlot,
        preferredDate: consentTimestamp.split('T')[0],
        specialty: 'Vision Screening — Front Desk Follow-up',
        source: 'online_eye_test',
        status: 'new',
        reason:
          screeningSummary?.internalSummary ||
          `Requested front-desk callback after vision screening (${screeningSummary?.overallBand || 'Reviewed'})`,
        internalNotes: `DPDP Consent Granted (${consentTimestamp}) | Routed to Front Desk`
      };

      const res = await fetch('/api/appointments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        throw new Error(data.message || 'Failed to submit callback request.');
      }

      setSuccessData(data.appointment);
      trackEvent('eye_test_callback_requested', {
        event_category: 'Lead Generation',
        event_label: 'Front Desk Callback'
      });
    } catch (err) {
      setErrorMsg(err.message || 'Something went wrong. Please try again or call us directly.');
    } finally {
      setLoading(false);
    }
  };

  if (successData) {
    return (
      <div className="bg-emerald-50/70 border border-emerald-200 rounded-2xl p-5 text-center space-y-3 text-slate-900">
        <div className="w-11 h-11 mx-auto rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center">
          <CheckCircle2 className="w-6 h-6" />
        </div>
        <div className="space-y-1">
          <h4 className="font-heading text-base font-bold text-emerald-950">
            Sent to Front Desk
          </h4>
          <p className="text-xs text-slate-700 leading-relaxed max-w-md mx-auto">
            Thank you, <strong className="text-[#0A1E3F]">{successData.patientName}</strong>. Our front-desk coordination team has received your request and will call you at <strong className="text-[#0A1E3F]">+91 {successData.phone}</strong>.
          </p>
        </div>
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-white rounded-lg border border-emerald-200 text-xs font-mono font-bold text-[#0A1E3F]">
          <span>Ref:</span>
          <span>{successData.bookingRef}</span>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="bg-[#F8FAFC] border border-slate-200 rounded-2xl p-5 space-y-3.5 text-left text-slate-900">
      <div className="space-y-0.5">
        <h4 className="text-sm font-bold text-[#0A1E3F] flex items-center gap-1.5">
          <Phone className="w-4 h-4 text-[#C59B27]" />
          <span>Request a Front-Desk Callback</span>
        </h4>
        <p className="text-xs text-slate-600">
          Leave your details to send your request to our front desk team.
        </p>
      </div>

      {errorMsg && (
        <div className="p-3 bg-rose-50 border border-rose-200 rounded-xl text-xs text-rose-800 flex items-center gap-2 font-semibold">
          <AlertCircle className="w-4 h-4 shrink-0 text-rose-600" />
          <span>{errorMsg}</span>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div className="space-y-1">
          <label className="text-[11px] font-bold text-[#0A1E3F] uppercase tracking-wider block">
            Full Name *
          </label>
          <div className="relative">
            <User className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              required
              placeholder="e.g. Rajesh Kumar"
              value={formData.patientName}
              onChange={(e) => setFormData({ ...formData, patientName: e.target.value })}
              className="w-full bg-white border border-slate-300 rounded-xl pl-9 pr-3 py-2 text-xs text-slate-900 focus:outline-none focus:border-[#C59B27] focus:ring-1 focus:ring-[#C59B27] placeholder:text-slate-400"
            />
          </div>
        </div>

        <div className="space-y-1">
          <label className="text-[11px] font-bold text-[#0A1E3F] uppercase tracking-wider block">
            Mobile Number *
          </label>
          <div className="relative">
            <Phone className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="tel"
              required
              maxLength={14}
              placeholder="10-digit mobile number"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              className="w-full bg-white border border-slate-300 rounded-xl pl-9 pr-3 py-2 text-xs text-slate-900 focus:outline-none focus:border-[#C59B27] focus:ring-1 focus:ring-[#C59B27] placeholder:text-slate-400"
            />
          </div>
        </div>
      </div>

      <div className="space-y-1">
        <label className="text-[11px] font-bold text-[#0A1E3F] uppercase tracking-wider block">
          Preferred Call Time
        </label>
        <div className="relative">
          <Clock className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <select
            value={formData.preferredSlot}
            onChange={(e) => setFormData({ ...formData, preferredSlot: e.target.value })}
            className="w-full bg-white border border-slate-300 rounded-xl pl-9 pr-3 py-2 text-xs text-slate-900 focus:outline-none focus:border-[#C59B27] focus:ring-1 focus:ring-[#C59B27] cursor-pointer"
          >
            <option value="Flexible / As soon as possible">Flexible / As soon as possible</option>
            <option value="Morning (10:00 AM – 1:00 PM)">Morning (10:00 AM – 1:00 PM)</option>
            <option value="Afternoon (2:00 PM – 5:00 PM)">Afternoon (2:00 PM – 5:00 PM)</option>
            <option value="Evening (5:00 PM – 8:00 PM)">Evening (5:00 PM – 8:00 PM)</option>
          </select>
        </div>
      </div>

      <label className="flex items-start gap-2 text-[11px] text-slate-700 cursor-pointer pt-0.5">
        <input
          type="checkbox"
          checked={formData.consent}
          onChange={(e) => setFormData({ ...formData, consent: e.target.checked })}
          className="mt-0.5 accent-[#0A1E3F] shrink-0 cursor-pointer"
        />
        <span>
          <strong className="text-[#0A1E3F]">DPDP Consent:</strong> I consent to Nirvaya Eyecare Centre storing my contact details and routing this screening enquiry to its front desk as detailed in our{' '}
          <Link href="/privacy-policy" target="_blank" rel="noopener noreferrer" className="underline font-semibold text-[#0A1E3F] hover:text-[#C59B27]">
            Privacy Policy
          </Link>{' '}
          and{' '}
          <Link href="/terms" target="_blank" rel="noopener noreferrer" className="underline font-semibold text-[#0A1E3F] hover:text-[#C59B27]">
            Terms of Use
          </Link>
          .
        </span>
      </label>

      <div className="pt-1">
        <Button
          type="submit"
          variant="gold"
          size="sm"
          disabled={loading}
          className="w-full font-bold text-xs justify-center py-2.5 shadow-sm cursor-pointer"
        >
          {loading ? (
            <span className="inline-flex items-center gap-2">
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
              Sending to Front Desk...
            </span>
          ) : (
            'Send Callback Request to Front Desk'
          )}
        </Button>
      </div>
    </form>
  );
}
