'use client';

import React, { useState } from 'react';
import {
  Calendar,
  MessageCircle,
  Phone,
  Check,
  AlertCircle,
  ChevronDown,
  ChevronUp,
  RotateCcw,
  Eye,
  SunDim,
  Palette,
  ShieldAlert,
  Ruler
} from 'lucide-react';
import Button from '@/components/common/Button';
import { CLINIC_INFO } from '@/data/siteData';
import {
  CLINICAL_DISCLAIMER,
  NEAR_VIEWING_DISTANCE_MM,
  VIEWING_DISTANCE_OPTIONS,
  formatDistanceLabel
} from '@/lib/eye-test/constants';
import {
  BAND_FINE,
  evaluateScreeningReport,
  buildInternalStaffSummary
} from '@/lib/eye-test/scoring';
import EyeTestLeadForm from './EyeTestLeadForm';
import { trackEvent } from '@/lib/gtag';

/**
 * Eye Status Icon: smile when eye band is "Seems fine", concerned expression otherwise.
 */
function EyeStatusIcon({ status = 'fine', className = 'w-20 h-11 sm:w-24 sm:h-13' }) {
  const isFine = status === 'fine';
  const irisFill =
    status === 'fine'
      ? '#D1FAE5'
      : status === 'prompt'
      ? '#FEE2E2'
      : '#FEF3C7';
  const strokeColor =
    status === 'fine'
      ? '#059669'
      : status === 'prompt'
      ? '#DC2626'
      : '#D97706';

  return (
    <svg
      viewBox="0 0 100 56"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M 6 28 C 22 10, 78 10, 94 28 C 78 46, 22 46, 6 28 Z"
        stroke="#0A1E3F"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="#FFFFFF"
      />
      <circle cx="50" cy="28" r="16" fill={irisFill} stroke={strokeColor} strokeWidth="2.2" />
      <circle cx="44.5" cy="24" r="2.2" fill="#0A1E3F" />
      <circle cx="55.5" cy="24" r="2.2" fill="#0A1E3F" />
      {isFine ? (
        <path
          d="M 43.5 30.5 C 45.5 36, 54.5 36, 56.5 30.5"
          stroke={strokeColor}
          strokeWidth="2.4"
          strokeLinecap="round"
          fill="none"
        />
      ) : (
        <path
          d="M 43.5 33.5 C 46.5 30.5, 53.5 30.5, 56.5 33.5"
          stroke={strokeColor}
          strokeWidth="2.4"
          strokeLinecap="round"
          fill="none"
        />
      )}
    </svg>
  );
}

export default function EyeTestCompletion({
  isCalibrated = false,
  pixelsPerMm,
  viewingDistanceMm = NEAR_VIEWING_DISTANCE_MM,
  rightEyeResult = {},
  leftEyeResult = {},
  contrastResult = {},
  astigmatismRightResult = {},
  astigmatismLeftResult = {},
  colorResult = {},
  leadData = null,
  onBookAppointment,
  onRetake,
  onRetakeAtDistance,
  onClose
}) {
  const [expandedPillar, setExpandedPillar] = useState(null);
  const [showCallbackForm, setShowCallbackForm] = useState(false);

  const report = evaluateScreeningReport({
    rightEyeResult,
    leftEyeResult,
    astigmatismRightResult,
    astigmatismLeftResult,
    contrastResult,
    colorResult
  });

  const distanceLabel = formatDistanceLabel(viewingDistanceMm);
  const internalSummary = buildInternalStaffSummary({
    isCalibrated,
    viewingDistanceLabel: distanceLabel,
    rightEyeResult,
    leftEyeResult,
    astigmatismRightResult,
    astigmatismLeftResult,
    contrastResult,
    colorResult,
    report
  });

  const togglePillar = (id) => {
    setExpandedPillar((prev) => (prev === id ? null : id));
  };

  const untestableCount =
    rightEyeResult?.untestableLevels?.length ||
    leftEyeResult?.untestableLevels?.length ||
    0;
  const fartherDistanceOptions = VIEWING_DISTANCE_OPTIONS.filter(
    (opt) => opt.mm > viewingDistanceMm
  );

  const whatsappMessage = encodeURIComponent(
    `Hello Nirvaya Eyecare Centre, I completed your vision screening (${isCalibrated ? `calibrated at ${distanceLabel}` : 'uncalibrated'}). Summary — Right eye: ${report.rightEye.band}, Left eye: ${report.leftEye.band}, Contrast: ${report.contrast.band}, Colour (rough check): ${report.color.band}. I would like to consult Dr. Sandhya Gaur.`
  );
  const whatsappUrl = `https://wa.me/${CLINIC_INFO.whatsappRaw || '919425018200'}?text=${whatsappMessage}`;

  const handleBookClick = () => {
    trackEvent('eye_test_book_appointment_clicked', {
      event_category: 'Consultation',
      event_label: 'Vision Screening Completion'
    });
    if (onBookAppointment) {
      onBookAppointment();
    } else {
      window.location.href = '/pre-book';
    }
  };

  const handleWhatsAppClick = () => {
    trackEvent('eye_test_whatsapp_clicked', {
      event_category: 'Lead Generation',
      event_label: 'WhatsApp Click'
    });
  };

  const bannerDescription = (() => {
    if (report.overallBand === BAND_FINE) {
      if (report.hasDisplayLimit) {
        return `You passed every check testable on this screen at ${distanceLabel}. Finer detail levels could not be shown cleanly on this display (below this display's crisp opening limit); retake at a farther distance below or visit Nirvaya Eyecare for an in-clinic check.`;
      }
      return 'Every check in this screening looks fine. Schedule a routine check-up with Nirvaya Eyecare whenever due.';
    }
    return `Summary: ${report.flaggedSummary || report.overallBand}. Please schedule an in-clinic check-up with Dr. Sandhya Gaur at Nirvaya Eyecare Centre.`;
  })();

  const bandPillClass = (status) => {
    if (status === 'fine') {
      return 'bg-emerald-50 text-emerald-800 border-emerald-200';
    }
    if (status === 'prompt') {
      return 'bg-rose-50 text-rose-800 border-rose-300 font-extrabold';
    }
    return 'bg-amber-50 text-amber-900 border-amber-300';
  };

  const overallBannerStyle =
    report.overallStatus === 'fine'
      ? {
          box: 'bg-emerald-50/75 border-emerald-200 text-emerald-950',
          iconWrap: 'bg-emerald-600 border-emerald-600 text-white',
          title: 'text-emerald-950',
          body: 'text-emerald-900'
        }
      : report.overallStatus === 'prompt'
      ? {
          box: 'bg-rose-50/80 border-rose-200 text-rose-950',
          iconWrap: 'bg-rose-600 border-rose-600 text-white',
          title: 'text-rose-950',
          body: 'text-rose-900'
        }
      : {
          box: 'bg-[#FDF9EE] border-[#DFBF64]/70 text-[#0A1E3F]',
          iconWrap: 'bg-[#C59B27] border-[#C59B27] text-white',
          title: 'text-[#0A1E3F]',
          body: 'text-slate-700'
        };

  return (
    <div className="p-4 sm:p-6 max-w-xl mx-auto flex flex-col space-y-4 bg-white text-slate-900">
      {/* 1. Honest Title */}
      <div className="text-center space-y-1">
        <h3 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#0A1E3F] tracking-tight">
          Your vision screening result
        </h3>
        <p className="text-xs sm:text-sm text-slate-600 font-medium max-w-md mx-auto leading-relaxed">
          {distanceLabel} screen • Clarity, Astigmatism (each eye), Contrast &amp; Colour vision (rough check)
        </p>
      </div>

      {/* Calibration Status Notice */}
      {!isCalibrated && (
        <div className="bg-amber-50 border border-amber-300 rounded-2xl p-3 text-left flex items-start gap-2.5">
          <ShieldAlert className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
          <div className="text-xs text-amber-950 leading-snug">
            <strong className="font-extrabold uppercase tracking-wide block mb-0.5 text-amber-900">
              Uncalibrated / Not Reliable
            </strong>
            Card calibration was skipped, so symbol sizes were estimated and these screening bands are <strong>not reliable</strong>. Please retake with credit-card calibration.
          </div>
        </div>
      )}

      {/* 2. Independent Per-Eye Bands (Zero numbers, each eye evaluated strictly on its own tests) */}
      <div className="grid grid-cols-2 gap-4 sm:gap-10 max-w-sm mx-auto items-center justify-center pt-1 pb-1">
        <div className="flex flex-col items-center text-center">
          <EyeStatusIcon status={report.leftEye.status} />
          <span className="text-xs font-extrabold uppercase tracking-wider text-[#0A1E3F] mt-2">
            Left eye
          </span>
          <span className={`mt-1 px-2.5 py-0.5 rounded-full border text-[11px] font-bold ${bandPillClass(report.leftEye.status)}`}>
            {report.leftEye.band}
          </span>
        </div>

        <div className="flex flex-col items-center text-center">
          <EyeStatusIcon status={report.rightEye.status} />
          <span className="text-xs font-extrabold uppercase tracking-wider text-[#0A1E3F] mt-2">
            Right eye
          </span>
          <span className={`mt-1 px-2.5 py-0.5 rounded-full border text-[11px] font-bold ${bandPillClass(report.rightEye.status)}`}>
            {report.rightEye.band}
          </span>
        </div>
      </div>

      {/* 3. Overall Result Box */}
      <div className={`${overallBannerStyle.box} border rounded-2xl p-4 sm:p-5 flex items-start gap-3 text-left shadow-2xs`}>
        <div className={`w-6 h-6 rounded-full border flex items-center justify-center shrink-0 mt-0.5 ${overallBannerStyle.iconWrap}`}>
          {report.overallStatus === 'fine' ? (
            <Check className="w-3.5 h-3.5 stroke-[3]" />
          ) : (
            <AlertCircle className="w-3.5 h-3.5 stroke-[2.5]" />
          )}
        </div>
        <div className="space-y-1">
          <h4 className={`font-bold text-base sm:text-lg tracking-tight leading-snug ${overallBannerStyle.title}`}>
            {report.overallBand}
          </h4>
          <p className={`text-xs sm:text-sm leading-relaxed font-normal ${overallBannerStyle.body}`}>
            {bannerDescription}
          </p>
        </div>
      </div>

      {/* 4. Action Buttons */}
      <div className="space-y-2.5">
        <Button
          variant="gold"
          size="lg"
          onClick={handleBookClick}
          icon={Calendar}
          className="w-full font-bold text-sm sm:text-base py-3.5 justify-center shadow-md cursor-pointer"
        >
          Book an Eye Consultation
        </Button>

        <button
          type="button"
          onClick={onRetake}
          className="w-full py-3 px-4 rounded-xl border-2 border-[#0A1E3F] bg-white hover:bg-[#F8FAFC] text-[#0A1E3F] font-bold text-sm flex items-center justify-center gap-2 transition-all cursor-pointer"
        >
          <RotateCcw className="w-4 h-4 text-[#0A1E3F]" />
          <span>Retake the test</span>
        </button>

        {report.hasDisplayLimit && typeof onRetakeAtDistance === 'function' && fartherDistanceOptions.length > 0 && (
          <div className="p-3 rounded-xl bg-[#F8FAFC] border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <span className="text-[11px] sm:text-xs font-semibold text-[#0A1E3F] flex items-center gap-1.5">
              <Ruler className="w-3.5 h-3.5 text-[#C59B27] shrink-0" />
              <span>Test finer detail beyond this screen&apos;s {distanceLabel} limit:</span>
            </span>
            <div className="flex items-center gap-1.5 shrink-0">
              {fartherDistanceOptions.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => onRetakeAtDistance(opt.mm)}
                  className="px-2.5 py-1.5 rounded-lg bg-[#0A1E3F] hover:bg-[#16325C] text-white font-bold text-[11px] transition-colors cursor-pointer"
                >
                  Retake at {opt.label}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* 5. Detailed Section Breakdown (Bands Only) */}
      <div className="space-y-2 text-left pt-1">
        <h4 className="text-[11px] font-bold tracking-wider uppercase text-slate-500 px-1">
          SCREENING DETAILS (BANDS ONLY)
        </h4>

        {/* Row 1: Right eye (Clarity + Astigmatism for Right eye only) */}
        <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-2xs">
          <button
            type="button"
            onClick={() => togglePillar('right')}
            className="w-full p-3.5 flex items-center justify-between hover:bg-[#F8FAFC] transition-colors text-left cursor-pointer"
          >
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-[#FDF9EE] border border-[#DFBF64]/50 flex items-center justify-center text-[#C59B27] shrink-0">
                <Eye className="w-4 h-4" />
              </div>
              <div>
                <span className="font-bold text-sm text-[#0A1E3F] block">Right eye</span>
                <span className="text-[11px] text-slate-500 hidden sm:inline">
                  Clarity check &amp; astigmatism lines (right eye only)
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <span className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full border ${bandPillClass(report.rightEye.status)}`}>
                {report.rightEye.band}
              </span>
              {expandedPillar === 'right' ? (
                <ChevronUp className="w-4 h-4 text-[#0A1E3F]" />
              ) : (
                <ChevronDown className="w-4 h-4 text-slate-500" />
              )}
            </div>
          </button>

          {expandedPillar === 'right' && (
            <div className="px-4 pb-3.5 pt-2 border-t border-slate-100 bg-[#F8FAFC] space-y-1 text-xs text-slate-800">
              <p><strong className="text-[#0A1E3F]">Clarity:</strong> {report.rightEye.acuityDetail}</p>
              <p><strong className="text-[#0A1E3F]">Astigmatism:</strong> {report.rightEye.astigmatismDetail}</p>
              <p className="text-slate-600 text-[11px]">{report.rightEye.summary}</p>
            </div>
          )}
        </div>

        {/* Row 2: Left eye (Clarity + Astigmatism for Left eye only) */}
        <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-2xs">
          <button
            type="button"
            onClick={() => togglePillar('left')}
            className="w-full p-3.5 flex items-center justify-between hover:bg-[#F8FAFC] transition-colors text-left cursor-pointer"
          >
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-sky-50 border border-sky-200 flex items-center justify-center text-sky-600 shrink-0">
                <Eye className="w-4 h-4" />
              </div>
              <div>
                <span className="font-bold text-sm text-[#0A1E3F] block">Left eye</span>
                <span className="text-[11px] text-slate-500 hidden sm:inline">
                  Clarity check &amp; astigmatism lines (left eye only)
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <span className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full border ${bandPillClass(report.leftEye.status)}`}>
                {report.leftEye.band}
              </span>
              {expandedPillar === 'left' ? (
                <ChevronUp className="w-4 h-4 text-[#0A1E3F]" />
              ) : (
                <ChevronDown className="w-4 h-4 text-slate-500" />
              )}
            </div>
          </button>

          {expandedPillar === 'left' && (
            <div className="px-4 pb-3.5 pt-2 border-t border-slate-100 bg-[#F8FAFC] space-y-1 text-xs text-slate-800">
              <p><strong className="text-[#0A1E3F]">Clarity:</strong> {report.leftEye.acuityDetail}</p>
              <p><strong className="text-[#0A1E3F]">Astigmatism:</strong> {report.leftEye.astigmatismDetail}</p>
              <p className="text-slate-600 text-[11px]">{report.leftEye.summary}</p>
            </div>
          )}
        </div>

        {/* Row 3: Contrast Vision (Both eyes) */}
        <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-2xs">
          <button
            type="button"
            onClick={() => togglePillar('contrast')}
            className="w-full p-3.5 flex items-center justify-between hover:bg-[#F8FAFC] transition-colors text-left cursor-pointer"
          >
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-amber-50 border border-amber-200 flex items-center justify-center text-amber-600 shrink-0">
                <SunDim className="w-4 h-4" />
              </div>
              <div>
                <span className="font-bold text-sm text-[#0A1E3F] block">Contrast vision</span>
                <span className="text-[11px] text-slate-500 hidden sm:inline">
                  Repeated gray gradation check (both eyes)
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <span className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full border ${bandPillClass(report.contrast.status)}`}>
                {report.contrast.band}
              </span>
              {expandedPillar === 'contrast' ? (
                <ChevronUp className="w-4 h-4 text-[#0A1E3F]" />
              ) : (
                <ChevronDown className="w-4 h-4 text-slate-500" />
              )}
            </div>
          </button>

          {expandedPillar === 'contrast' && (
            <div className="px-4 pb-3.5 pt-2 border-t border-slate-100 bg-[#F8FAFC] text-[11px] text-slate-700 leading-relaxed">
              {report.contrast.summary}
            </div>
          )}
        </div>

        {/* Row 4: Colour Vision (Rough Check) */}
        <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-2xs">
          <button
            type="button"
            onClick={() => togglePillar('colour')}
            className="w-full p-3.5 flex items-center justify-between hover:bg-[#F8FAFC] transition-colors text-left cursor-pointer"
          >
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-violet-50 border border-violet-200 flex items-center justify-center text-violet-600 shrink-0">
                <Palette className="w-4 h-4" />
              </div>
              <div>
                <span className="font-bold text-sm text-[#0A1E3F] block">Colour vision (rough check)</span>
                <span className="text-[11px] text-slate-500 hidden sm:inline">
                  3 colour vision plates (rough screen only)
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <span className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full border ${bandPillClass(report.color.status)}`}>
                {report.color.band}
              </span>
              {expandedPillar === 'colour' ? (
                <ChevronUp className="w-4 h-4 text-[#0A1E3F]" />
              ) : (
                <ChevronDown className="w-4 h-4 text-slate-500" />
              )}
            </div>
          </button>

          {expandedPillar === 'colour' && (
            <div className="px-4 pb-3.5 pt-2 border-t border-slate-100 bg-[#F8FAFC] text-[11px] text-slate-700 leading-relaxed">
              {report.color.summary}
            </div>
          )}
        </div>

        {untestableCount > 0 && (
          <p className="text-[11px] text-slate-500 px-1 pt-0.5">
            Note: Finer print beyond this display&apos;s {distanceLabel} pixel limit was marked not testable on this screen and not counted as passed or failed.
          </p>
        )}
      </div>

      {/* 6. Consultation & Front Desk Contact */}
      <div className="space-y-2.5 pt-1">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          <Button
            variant="gold"
            size="lg"
            onClick={handleBookClick}
            icon={Calendar}
            className="w-full font-bold text-xs sm:text-sm py-3 justify-center shadow-md cursor-pointer"
          >
            Book an Eye Consultation
          </Button>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={handleWhatsAppClick}
            className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-2xl bg-emerald-50 hover:bg-emerald-100 border border-emerald-300 text-emerald-900 font-bold text-xs sm:text-sm transition-all cursor-pointer"
          >
            <MessageCircle className="w-4 h-4 text-emerald-600" />
            <span>Chat on WhatsApp</span>
          </a>
        </div>

        <div className="text-center pt-0.5">
          <a
            href={`tel:${CLINIC_INFO.phoneRaw || '+917554928200'}`}
            className="text-xs text-[#0A1E3F] hover:text-[#C59B27] hover:underline inline-flex items-center gap-1.5 font-medium transition-colors"
          >
            <Phone className="w-3.5 h-3.5 text-[#C59B27]" />
            <span>Call front desk: <strong>{CLINIC_INFO.phone}</strong> (Ayodhya Bypass, Bhopal)</span>
          </a>
        </div>
      </div>

      {/* 7. Optional Front-Desk Callback Toggle */}
      {!leadData?.saved && (
        <div className="pt-2 border-t border-slate-200">
          <button
            type="button"
            onClick={() => setShowCallbackForm(!showCallbackForm)}
            className="w-full flex items-center justify-between p-3 rounded-xl bg-[#F8FAFC] border border-slate-200 hover:border-[#DFBF64] text-xs font-bold text-[#0A1E3F] transition-colors cursor-pointer"
          >
            <span>Need our front desk to call you back?</span>
            <span className="flex items-center gap-1 text-[#C59B27]">
              {showCallbackForm ? 'Hide Form' : 'Request Callback'}
              {showCallbackForm ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            </span>
          </button>

          {showCallbackForm && (
            <div className="mt-3 text-left">
              <EyeTestLeadForm
                screeningSummary={{
                  overallBand: report.overallBand,
                  internalSummary
                }}
              />
            </div>
          )}
        </div>
      )}

      {/* 8. Clinical Disclaimer Box */}
      <div className="bg-[#FDF9EE] border border-[#DFBF64]/60 rounded-2xl p-3 text-left flex items-start gap-2.5">
        <ShieldAlert className="w-4 h-4 text-[#C59B27] shrink-0 mt-0.5" />
        <p className="text-[11px] text-[#0A1E3F] leading-relaxed">
          <strong>Important Reminder:</strong> {CLINICAL_DISCLAIMER}
        </p>
      </div>

      <div className="text-center pt-0.5 pb-1">
        <button
          type="button"
          onClick={onClose}
          className="text-xs text-[#0A1E3F] hover:text-[#C59B27] underline cursor-pointer font-semibold transition-colors"
        >
          Close &amp; Return to Homepage
        </button>
      </div>
    </div>
  );
}
