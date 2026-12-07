'use client';

import React from 'react';
import { Eye, ShieldAlert, ArrowRight, CheckCircle2, Target, SunDim, Compass, Palette, CreditCard } from 'lucide-react';
import Button from '@/components/common/Button';
import EyeLogo from '@/components/EyeLogo';
import { CLINICAL_DISCLAIMER } from '@/lib/eye-test/constants';

export default function EyeTestWelcome({ onStart }) {
  const checks = [
    { icon: Target, label: '1. Clarity check', desc: 'Right eye, then left eye', iconBg: 'bg-amber-50 text-[#C59B27]' },
    { icon: SunDim, label: '2. Contrast check', desc: 'Faded gray openings', iconBg: 'bg-sky-50 text-sky-600' },
    { icon: Compass, label: '3. Astigmatism', desc: 'One eye at a time', iconBg: 'bg-indigo-50 text-indigo-600' },
    { icon: Palette, label: '4. Colour vision', desc: 'Rough check plates', iconBg: 'bg-emerald-50 text-emerald-600' }
  ];

  return (
    <div className="p-3.5 sm:p-5 max-w-2xl mx-auto flex flex-col items-center text-center space-y-2.5 sm:space-y-3 bg-white text-slate-900">
      {/* Official Nirvaya Eyecare Logo */}
      <div className="flex flex-col items-center justify-center">
        <EyeLogo className="h-9 sm:h-11 w-auto max-w-[220px] sm:max-w-[260px] mx-auto" />
      </div>

      {/* Headings */}
      <div className="space-y-1">
        <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full text-[10px] sm:text-[11px] font-bold uppercase tracking-wider bg-[#FDF9EE] text-[#9A7415] border border-[#DFBF64]/60">
          <span>Calibrated Near Vision Check</span>
        </div>
        <h2 className="font-heading text-xl sm:text-2xl font-extrabold text-[#0A1E3F] tracking-tight">
          Near Vision Check
        </h2>
        <p className="text-[11px] sm:text-xs text-slate-600 leading-snug max-w-xl mx-auto">
          Quick screen at <strong className="text-[#0A1E3F]">40 cm</strong> (or longer distance) across four checks: Clarity, Contrast, Astigmatism, and Colour vision (rough check).
        </p>
      </div>

      {/* 4 Screening Checks Bar */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 w-full text-left">
        {checks.map((s) => {
          const Icon = s.icon;
          return (
            <div key={s.label} className="p-2 rounded-xl bg-[#F8FAFC] border border-slate-200 flex items-center gap-2">
              <div className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 ${s.iconBg}`}>
                <Icon className="w-3.5 h-3.5" />
              </div>
              <div className="min-w-0">
                <span className="text-[11px] font-bold text-[#0A1E3F] block leading-tight truncate">{s.label}</span>
                <p className="text-[10px] text-slate-500 leading-tight truncate">{s.desc}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Feature Highlights Grid */}
      <div className="grid grid-cols-3 gap-2 w-full text-left">
        <div className="bg-white border border-slate-200 rounded-xl p-2 sm:p-2.5 flex items-center gap-2 shadow-2xs">
          <div className="p-1.5 rounded-lg bg-blue-50 text-blue-600 shrink-0">
            <CreditCard className="w-3.5 h-3.5" />
          </div>
          <div className="min-w-0">
            <h4 className="text-[11px] font-bold text-[#0A1E3F] leading-tight">Card Calibrated</h4>
            <p className="text-[10px] text-slate-500 leading-tight truncate">True physical size</p>
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-2 sm:p-2.5 flex items-center gap-2 shadow-2xs">
          <div className="p-1.5 rounded-lg bg-[#FDF9EE] text-[#C59B27] shrink-0">
            <Eye className="w-3.5 h-3.5" />
          </div>
          <div className="min-w-0">
            <h4 className="text-[11px] font-bold text-[#0A1E3F] leading-tight">Each Eye</h4>
            <p className="text-[10px] text-slate-500 leading-tight truncate">Tested separately</p>
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-2 sm:p-2.5 flex items-center gap-2 shadow-2xs">
          <div className="p-1.5 rounded-lg bg-emerald-50 text-emerald-600 shrink-0">
            <CheckCircle2 className="w-3.5 h-3.5" />
          </div>
          <div className="min-w-0">
            <h4 className="text-[11px] font-bold text-[#0A1E3F] leading-tight">40 cm Default</h4>
            <p className="text-[10px] text-slate-500 leading-tight truncate">Near reading range</p>
          </div>
        </div>
      </div>

      {/* Clinical Disclaimer Alert */}
      <div className="w-full bg-amber-50/75 border border-amber-200 rounded-xl p-2.5 text-left flex items-start gap-2">
        <ShieldAlert className="w-3.5 h-3.5 text-amber-600 shrink-0 mt-0.5" />
        <div className="text-[10.5px] text-amber-950 leading-snug">
          <strong className="font-bold text-amber-900">Important Note: </strong>
          {CLINICAL_DISCLAIMER}
        </div>
      </div>

      {/* Start Button */}
      <div className="pt-0.5 w-full flex justify-center">
        <Button
          variant="gold"
          size="md"
          onClick={onStart}
          icon={ArrowRight}
          iconPosition="right"
          className="w-full sm:w-auto font-bold text-sm px-8 py-2.5 shadow-md cursor-pointer"
        >
          Start Near Vision Check
        </Button>
      </div>
    </div>
  );
}
