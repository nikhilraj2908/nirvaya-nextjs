'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  User,
  Mail,
  FileText,
  ShieldCheck,
  ArrowLeft,
  Calendar,
  Clock,
  Loader2,
  AlertCircle,
  AlertTriangle
} from 'lucide-react';
import { formatReadableDate } from '@/utils/bookingDateHelpers';
import { IS_PREVIEW, showPreviewToast } from '@/lib/preview';
import { useLanguage } from '@/context/LanguageContext';

export default function PatientDetailsForm({
  doctor,
  selectedDate,
  selectedSlot,
  formData,
  onChangeFormData,
  onSubmitBooking,
  onBackToSlots,
  submitting = false,
  submitError = null,
  isSlotConflict = false
}) {
  const { isHindi, t } = useLanguage();
  const pb = t.preBookPage;
  const [errors, setErrors] = useState({});

  const validate = () => {
    const errs = {};
    if (!formData.patientName || formData.patientName.trim().length < 2) {
      errs.patientName = pb.valName;
    }

    const cleanPhone = (formData.phone || '').replace(/[^0-9]/g, '');
    if (!cleanPhone || cleanPhone.length < 10) {
      errs.phone = pb.valPhone1;
    } else if (!/^[6-9]\d{9}$/.test(cleanPhone)) {
      errs.phone = pb.valPhone2;
    }

    if (formData.email && formData.email.trim()) {
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
        errs.email = pb.valEmail;
      }
    }

    if (!formData.consent) {
      errs.consent = pb.valConsent;
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (IS_PREVIEW) {
      showPreviewToast('Preview mode – submissions disabled');
      return;
    }
    if (submitting) return;

    if (validate()) {
      onSubmitBooking();
    }
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200/80 p-4 sm:p-7 shadow-xs">
      {/* Top Navigation */}
      <div className="flex flex-wrap sm:flex-nowrap items-center justify-between gap-2.5 pb-3.5 mb-5 sm:mb-6 border-b border-slate-100">
        <button
          type="button"
          onClick={onBackToSlots}
          className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-600 hover:text-[#0A1E3F] transition-colors cursor-pointer py-1 shrink-0 active:scale-95"
        >
          <ArrowLeft className="w-4 h-4 text-[#C59B27] shrink-0" />
          <span>{pb.changeSlotDate}</span>
        </button>

        <span className="text-[11px] sm:text-xs font-bold uppercase tracking-wider text-[#DFBF64] bg-[#0A1E3F] px-3 py-1 rounded-full shrink-0 whitespace-nowrap self-start sm:self-auto shadow-2xs">
          <span className="hidden sm:inline">{pb.step4Desktop}</span>
          <span className="sm:hidden">{pb.step4Mobile}</span>
          {pb.step4Label}
        </span>
      </div>

      {/* Appointment Summary Strip */}
      <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/70 mb-6 grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
        <div>
          <span className="text-slate-400 text-[10px] uppercase font-bold block">
            {pb.specialistShort}
          </span>
          <span className="font-bold text-[#0A1E3F] truncate block">
            {doctor?.name || pb.specialistSurgeon}
          </span>
        </div>

        <div>
          <span className="text-slate-400 text-[10px] uppercase font-bold block">
            {pb.dateShort}
          </span>
          <div className="font-bold text-[#0A1E3F] flex items-center space-x-1">
            <Calendar className="w-3.5 h-3.5 text-[#DFBF64]" />
            <span>{formatReadableDate(selectedDate)}</span>
          </div>
        </div>

        <div>
          <span className="text-slate-400 text-[10px] uppercase font-bold block">
            {pb.timeSlotShort}
          </span>
          <div className="font-bold text-[#0A1E3F] flex items-center space-x-1">
            <Clock className="w-3.5 h-3.5 text-[#DFBF64]" />
            <span>{selectedSlot?.displayTime} (IST)</span>
          </div>
        </div>
      </div>

      {/* Conflict / Error Banner */}
      {submitError && (
        <div
          className={`p-4 rounded-xl mb-6 flex items-start space-x-3 text-xs ${
            isSlotConflict
              ? 'bg-amber-50 border border-amber-200 text-amber-900'
              : 'bg-red-50 border border-red-200 text-red-900'
          }`}
        >
          {isSlotConflict ? (
            <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
          ) : (
            <AlertCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
          )}
          <div className="flex-1">
            <p className="font-bold">
              {isSlotConflict ? pb.slotConflictTitle : pb.bookingErrorTitle}
            </p>
            <p className="mt-0.5">{submitError}</p>
            {isSlotConflict && (
              <button
                type="button"
                onClick={onBackToSlots}
                className="mt-2.5 inline-flex items-center space-x-1 font-bold text-amber-900 underline hover:text-amber-950 cursor-pointer"
              >
                <span>{pb.chooseAnotherSlot}</span>
              </button>
            )}
          </div>
        </div>
      )}

      {/* Patient Form */}
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Full Name */}
        <div>
          <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-1.5">
            {pb.nameLabel} <span className="text-red-500">*</span>
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
              <User className="w-4 h-4" />
            </div>
            <input
              type="text"
              name="patientName"
              value={formData.patientName}
              onChange={(e) => onChangeFormData({ patientName: e.target.value })}
              placeholder={pb.namePlaceholder}
              className={`w-full pl-10 pr-4 py-2.5 bg-slate-50 border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#DFBF64] focus:bg-white transition-all ${
                errors.patientName ? 'border-red-400 bg-red-50/20' : 'border-slate-200'
              }`}
            />
          </div>
          {errors.patientName && (
            <p className="text-[11px] text-red-600 mt-1 font-medium">{errors.patientName}</p>
          )}
        </div>

        {/* Phone & Email Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-1.5">
              {pb.phoneLabel} <span className="text-red-500">*</span>
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400 font-semibold text-xs">
                +91
              </div>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={(e) => onChangeFormData({ phone: e.target.value })}
                placeholder="98765 43210"
                maxLength={12}
                className={`w-full pl-11 pr-4 py-2.5 bg-slate-50 border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#DFBF64] focus:bg-white transition-all ${
                  errors.phone ? 'border-red-400 bg-red-50/20' : 'border-slate-200'
                }`}
              />
            </div>
            {errors.phone && (
              <p className="text-[11px] text-red-600 mt-1 font-medium">{errors.phone}</p>
            )}
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-1.5">
              {pb.emailLabel} <span className="text-slate-400 font-normal">{pb.optionalLabel}</span>
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                <Mail className="w-4 h-4" />
              </div>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={(e) => onChangeFormData({ email: e.target.value })}
                placeholder="name@example.com"
                className={`w-full pl-10 pr-4 py-2.5 bg-slate-50 border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#DFBF64] focus:bg-white transition-all ${
                  errors.email ? 'border-red-400 bg-red-50/20' : 'border-slate-200'
                }`}
              />
            </div>
            {errors.email && (
              <p className="text-[11px] text-red-600 mt-1 font-medium">{errors.email}</p>
            )}
          </div>
        </div>

        {/* Symptoms / Note */}
        <div>
          <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-1.5">
            {pb.reasonLabel} <span className="text-slate-400 font-normal">{pb.optionalLabel}</span>
          </label>
          <div className="relative">
            <div className="absolute top-3 left-3 pointer-events-none text-slate-400">
              <FileText className="w-4 h-4" />
            </div>
            <textarea
              name="reason"
              rows={2}
              value={formData.reason}
              onChange={(e) => onChangeFormData({ reason: e.target.value })}
              placeholder={pb.reasonPlaceholder}
              className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#DFBF64] focus:bg-white transition-all resize-none"
            />
          </div>
        </div>

        {/* Consent Checkbox (Required, Unticked by default) */}
        <div className="pt-2">
          <label className="flex items-start space-x-3 p-3.5 rounded-xl bg-slate-50 border border-slate-200 cursor-pointer">
            <input
              type="checkbox"
              required
              checked={formData.consent}
              onChange={(e) => onChangeFormData({ consent: e.target.checked })}
              className="mt-0.5 rounded accent-[#0A1E3F] text-[#0A1E3F] focus:ring-[#DFBF64] w-4 h-4 shrink-0 cursor-pointer"
            />
            <span className="text-xs text-slate-600 leading-relaxed">
              {isHindi ? (
                <>
                  मैं निर्वाया आईकेयर को अपॉइंटमेंट शेड्यूल करने और मेरी पूछताछ का उत्तर देने के लिए मेरा नाम, संपर्क विवरण व जांच जानकारी एकत्र करने की सहमति देता/देती हूं, जिसे हमारी{' '}
                  <Link
                    href="/privacy-policy"
                    onClick={(e) => e.stopPropagation()}
                    className="font-bold text-[#0A1E3F] underline hover:text-[#C59B27]"
                  >
                    गोपनीयता नीति (Privacy Policy)
                  </Link>{' '}
                  और{' '}
                  <Link
                    href="/terms"
                    onClick={(e) => e.stopPropagation()}
                    className="font-bold text-[#0A1E3F] underline hover:text-[#C59B27]"
                  >
                    उपयोग की शर्तों (Terms of Use)
                  </Link>{' '}
                  के अनुसार अधिकतम 1 वर्ष तक सुरक्षित रूप से संग्रहीत किया जाएगा।
                </>
              ) : (
                <>
                  I consent to Nirvaya Eyecare collecting my name, contact details, and inquiry information to schedule appointments and respond to my query, stored securely for up to 1 year as detailed in our{' '}
                  <Link
                    href="/privacy-policy"
                    onClick={(e) => e.stopPropagation()}
                    className="font-bold text-[#0A1E3F] underline hover:text-[#C59B27]"
                  >
                    Privacy Policy
                  </Link>{' '}
                  and{' '}
                  <Link
                    href="/terms"
                    onClick={(e) => e.stopPropagation()}
                    className="font-bold text-[#0A1E3F] underline hover:text-[#C59B27]"
                  >
                    Terms of Use
                  </Link>
                  .
                </>
              )}
            </span>
          </label>
          {errors.consent && (
            <p className="text-[11px] text-red-600 mt-1 font-medium">{errors.consent}</p>
          )}
        </div>

        {/* Submit Actions */}
        <div className="pt-4 flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-slate-100">
          <button
            type="button"
            onClick={onBackToSlots}
            className="w-full sm:w-auto px-5 py-3 border border-slate-200 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-50 transition-colors cursor-pointer"
          >
            {pb.backToSlots}
          </button>

          <button
            type="submit"
            disabled={submitting}
            className="w-full sm:w-auto flex-1 py-3 px-6 bg-[#0A1E3F] text-[#DFBF64] font-bold text-sm rounded-xl hover:bg-[#132c57] transition-all shadow-md flex items-center justify-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-[#DFBF64] cursor-pointer"
          >
            {submitting ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin text-[#DFBF64]" />
                <span>{pb.reservingBtn}</span>
              </>
            ) : (
              <>
                <ShieldCheck className="w-4 h-4" />
                <span>{pb.confirmReserveBtn}</span>
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
