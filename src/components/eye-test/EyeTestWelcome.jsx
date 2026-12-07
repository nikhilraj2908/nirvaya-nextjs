'use client';

import React from 'react';
import { Eye, Clock, ShieldAlert, ArrowRight, CheckCircle2, Target, SunDim, Compass, Palette } from 'lucide-react';
import Button from '@/components/common/Button';
import EyeLogo from '@/components/EyeLogo';
import { CLINICAL_DISCLAIMER } from '@/lib/eye-test/constants';

export default function EyeTestWelcome({ onStart }) {
  const steps = [
    { icon: Target, label: '1. Visual Acuity', desc: 'Landolt C clarity' },
    { icon: SunDim, label: '2. Contrast Vision', desc: 'Faded gray depth' },
    { icon: Compass, label: '3. Astigmatism', desc: 'Sunburst dial' },
    { icon: Palette, label: '4. Color Vision', desc: 'Ishihara plates' }
  ];

  return (
    <div className="p-3.5 sm:p-5 max-w-2xl mx-auto flex flex-col items-center text-center space-y-2.5 sm:space-y-3 animate-in fade-in zoom-in-95 duration-200">
      {/* Official Nirvaya Eyecare Logo */}
      <div className="flex flex-col items-center justify-center">
        <EyeLogo className="h-9 sm:h-11 w-auto max-w-[220px] sm:max-w-[260px] mx-auto transition-transform hover:scale-[1.02]" />
      </div>

      {/* Headings */}
      <div className="space-y-1">
        <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] sm:text-[11px] font-bold uppercase tracking-wider bg-[#C59B27]/15 text-[#8C6D1F] border border-[#C59B27]/30">
          <span>Comprehensive Vision Screening</span>
        </div>
        <h2 className="font-heading text-xl sm:text-2xl font-extrabold text-[#0A1E3F] tracking-tight">
          Let&apos;s Check Your Vision
        </h2>
        <p className="text-[11px] sm:text-xs text-slate-600 leading-snug max-w-xl mx-auto">
          Screen your eyesight across four essential checks: <strong>Visual Acuity</strong>, <strong>Contrast Vision</strong>, <strong>Astigmatism</strong>, and <strong>Color Vision</strong>.
        </p>
      </div>

      {/* 4 Screening Steps Bar */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 w-full text-left">
        {steps.map((s) => {
          const Icon = s.icon;
          return (
            <div key={s.label} className="p-2 rounded-xl bg-slate-50 border border-slate-200/90 flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-[#0A1E3F]/5 text-[#0A1E3F] flex items-center justify-center shrink-0">
                <Icon className="w-3.5 h-3.5 text-[#C59B27]" />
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
        <div className="bg-white border border-slate-200/80 rounded-xl p-2 sm:p-2.5 flex items-center gap-2 shadow-2xs">
          <div className="p-1.5 rounded-lg bg-blue-50 text-blue-700 shrink-0">
            <Clock className="w-3.5 h-3.5" />
          </div>
          <div className="min-w-0">
            <h4 className="text-[11px] font-bold text-[#0A1E3F] leading-tight">~2 Minutes</h4>
            <p className="text-[10px] text-slate-500 leading-tight truncate">Quick &amp; guided</p>
          </div>
        </div>

        <div className="bg-white border border-slate-200/80 rounded-xl p-2 sm:p-2.5 flex items-center gap-2 shadow-2xs">
          <div className="p-1.5 rounded-lg bg-amber-50 text-[#C59B27] shrink-0">
            <Eye className="w-3.5 h-3.5" />
          </div>
          <div className="min-w-0">
            <h4 className="text-[11px] font-bold text-[#0A1E3F] leading-tight">Both Eyes</h4>
            <p className="text-[10px] text-slate-500 leading-tight truncate">Right &amp; Left check</p>
          </div>
        </div>

        <div className="bg-white border border-slate-200/80 rounded-xl p-2 sm:p-2.5 flex items-center gap-2 shadow-2xs">
          <div className="p-1.5 rounded-lg bg-emerald-50 text-emerald-700 shrink-0">
            <CheckCircle2 className="w-3.5 h-3.5" />
          </div>
          <div className="min-w-0">
            <h4 className="text-[11px] font-bold text-[#0A1E3F] leading-tight">Arm&apos;s Length</h4>
            <p className="text-[10px] text-slate-500 leading-tight truncate">~40–50 cm distance</p>
          </div>
        </div>
      </div>

      {/* Clinical Disclaimer Alert */}
      <div className="w-full bg-amber-50/80 border border-amber-200/90 rounded-xl p-2.5 text-left flex items-start gap-2">
        <ShieldAlert className="w-3.5 h-3.5 text-amber-700 shrink-0 mt-0.5" />
        <div className="text-[10px] sm:text-[10.5px] text-amber-950 leading-snug">
          <strong className="font-bold text-amber-900">Important Medical Notice: </strong>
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
          className="w-full sm:w-auto font-bold text-sm px-8 py-2.5 shadow-lg shadow-[#C59B27]/25 hover:shadow-xl hover:scale-[1.02] transition-all cursor-pointer"
        >
          Start Vision Screening
        </Button>
      </div>
    </div>
  );
}
