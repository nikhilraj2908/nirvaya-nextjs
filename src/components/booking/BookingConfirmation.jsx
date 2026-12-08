'use client';

import React from 'react';
import SafeLink from '@/components/common/SafeLink';
import {
  CheckCircle2,
  Calendar,
  Clock,
  User,
  MapPin,
  Home,
  PlusCircle,
  Eye,
  MessageCircle
} from 'lucide-react';
import { formatReadableDate, TIME_ZONE_LABEL } from '@/utils/bookingDateHelpers';
import { CLINIC_INFO } from '@/data/siteData';
import { useLanguage } from '@/context/LanguageContext';

export default function BookingConfirmation({ booking, onResetBooking }) {
  const { t } = useLanguage();
  const pb = t.preBookPage;
  if (!booking) return null;

  const whatsappMessage = encodeURIComponent(
    `Hello Nirvaya Eyecare Centre, I submitted slot request ${booking.bookingRef} for ${booking.doctorName} on ${formatReadableDate(booking.preferredDate)} (${booking.preferredSlot}). Patient: ${booking.patientName} (+91 ${booking.phone}).`
  );
  const whatsappUrl = `https://wa.me/${CLINIC_INFO.whatsappRaw}?text=${whatsappMessage}`;

  return (
    <div className="bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-9 shadow-lg max-w-2xl mx-auto">
      {/* Success Badge & Header */}
      <div className="text-center space-y-3">
        <div className="w-16 h-16 rounded-full bg-emerald-50 text-emerald-600 border border-emerald-200/70 mx-auto flex items-center justify-center shadow-xs">
          <CheckCircle2 className="w-9 h-9 stroke-[2.2]" />
        </div>

        <div>
          <span className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800 uppercase tracking-wide">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span>{pb.confirmedBadge}</span>
          </span>
          <h2 className="text-2xl font-bold text-[#0A1E3F] mt-2">
            {pb.confirmedTitle}
          </h2>
          <p className="text-xs text-slate-500 max-w-md mx-auto mt-1">
            {pb.confirmedDesc}
          </p>
        </div>

        {/* Reference Banner */}
        <div className="p-3.5 bg-slate-50 rounded-2xl border border-slate-200/80 inline-block">
          <span className="text-[10px] uppercase font-bold text-slate-400 block tracking-wider">
            {pb.refIdLabel}
          </span>
          <span className="text-lg font-black tracking-wider text-[#0A1E3F] font-mono">
            {booking.bookingRef}
          </span>
        </div>
      </div>

      {/* Appointment Snapshot Card */}
      <div className="mt-8 p-5 rounded-2xl bg-gradient-to-br from-[#0A1E3F]/5 to-amber-500/5 border border-slate-200 space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
          {/* Surgeon */}
          <div className="space-y-1">
            <span className="text-slate-400 text-[10px] uppercase font-bold flex items-center space-x-1">
              <User className="w-3 h-3 text-[#DFBF64]" />
              <span>{pb.summarySurgeonLabel}</span>
            </span>
            <p className="font-bold text-sm text-[#0A1E3F]">{booking.doctorName}</p>
            <p className="text-slate-500 font-medium">{booking.specialty}</p>
          </div>

          {/* Patient */}
          <div className="space-y-1">
            <span className="text-slate-400 text-[10px] uppercase font-bold flex items-center space-x-1">
              <User className="w-3 h-3 text-[#DFBF64]" />
              <span>{pb.patientNameLabel}</span>
            </span>
            <p className="font-bold text-sm text-[#0A1E3F]">{booking.patientName}</p>
            <p className="text-slate-500 font-medium">+91 {booking.phone}</p>
          </div>

          {/* Date */}
          <div className="space-y-1">
            <span className="text-slate-400 text-[10px] uppercase font-bold flex items-center space-x-1">
              <Calendar className="w-3 h-3 text-[#DFBF64]" />
              <span>{pb.apptDateLabel}</span>
            </span>
            <p className="font-bold text-sm text-[#0A1E3F]">
              {formatReadableDate(booking.preferredDate)}
            </p>
            <p className="text-slate-500 font-medium">{pb.inClinicOpd}</p>
          </div>

          {/* Time Slot */}
          <div className="space-y-1">
            <span className="text-slate-400 text-[10px] uppercase font-bold flex items-center space-x-1">
              <Clock className="w-3 h-3 text-[#DFBF64]" />
              <span>{pb.timeSlotShort} ({TIME_ZONE_LABEL.slice(0, 19)})</span>
            </span>
            <p className="font-bold text-sm text-[#0A1E3F]">{booking.preferredSlot}</p>
            <p className="text-emerald-600 font-bold">{pb.discreteWindow}</p>
          </div>
        </div>

        {/* Hospital Address */}
        <div className="pt-3 border-t border-slate-200/60 flex items-start space-x-2 text-xs text-slate-600">
          <MapPin className="w-4 h-4 text-[#DFBF64] shrink-0 mt-0.5" />
          <div>
            <span className="font-bold text-slate-800">{pb.hospitalAddressLabel} </span>
            <span>{pb.summaryLocationVal}</span>
          </div>
        </div>
      </div>

      {/* Clinical Preparation Notice */}
      <div className="mt-6 p-4 rounded-xl bg-amber-50/70 border border-amber-200/70 text-xs text-amber-900 space-y-2">
        <div className="flex items-center space-x-1.5 font-bold text-amber-950">
          <Eye className="w-4 h-4 text-amber-600" />
          <span>{pb.prepTitle}</span>
        </div>
        <ul className="list-disc list-inside space-y-1 text-slate-700 text-[11px] leading-relaxed">
          {pb.prepItems.map((item, i) => (
            <li key={i}>{item}</li>
          ))}
        </ul>
      </div>

      {/* Navigation Actions */}
      <div className="mt-8 pt-6 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-3">
        <SafeLink
          href="/"
          className="w-full sm:w-auto px-5 py-3 border border-slate-200 rounded-xl text-xs font-bold text-slate-700 hover:bg-slate-50 transition-colors flex items-center justify-center space-x-1.5"
        >
          <Home className="w-4 h-4" />
          <span>{pb.returnHome}</span>
        </SafeLink>

        <div className="flex flex-col sm:flex-row items-center gap-3 w-full sm:w-auto">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto px-5 py-3 bg-emerald-600 text-white rounded-xl text-xs font-bold hover:bg-emerald-700 transition-colors flex items-center justify-center space-x-1.5"
          >
            <MessageCircle className="w-4 h-4" />
            <span>{pb.whatsappConfirmBtn}</span>
          </a>

          <button
            type="button"
            onClick={onResetBooking}
            className="w-full sm:w-auto px-6 py-3 bg-[#0A1E3F] text-[#DFBF64] rounded-xl text-xs font-bold hover:bg-[#132c57] transition-all shadow-md flex items-center justify-center space-x-1.5 cursor-pointer"
          >
            <PlusCircle className="w-4 h-4" />
            <span>{pb.bookAnother}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
