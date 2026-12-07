'use client';

import React from 'react';
import { Sun, Hand, Navigation, ArrowRight, ArrowLeft, Glasses } from 'lucide-react';
import Button from '@/components/common/Button';

export default function EyeTestInstructions({ onContinue, onBack }) {
  const instructions = [
    {
      icon: Sun,
      title: 'Comfortable Lighting',
      desc: 'Sit in a well-lit room without harsh glare or reflections on your display.',
      iconBg: 'bg-amber-50 border-amber-200 text-amber-600'
    },
    {
      icon: Hand,
      title: 'Test Each Eye Separately',
      desc: 'Gently cover the other eye with your palm without pressing on the eyelid.',
      iconBg: 'bg-sky-50 border-sky-200 text-sky-600'
    },
    {
      icon: Navigation,
      title: 'Choose Direction or Skip',
      desc: 'Select where the opening faces, or tap "Can\'t see it" rather than guessing.',
      iconBg: 'bg-emerald-50 border-emerald-200 text-emerald-600'
    }
  ];

  return (
    <div className="p-4 sm:p-5 max-w-2xl mx-auto flex flex-col space-y-3 bg-white text-slate-900">
      <div className="text-center space-y-1">
        <h3 className="font-heading text-lg sm:text-xl font-bold text-[#0A1E3F]">
          Instructions Before Calibration
        </h3>
        <p className="text-xs text-slate-600 max-w-md mx-auto">
          This is a screening tool, not a medical diagnosis.
        </p>
      </div>

      {/* Navy Theme Distance Setup Card */}
      <div className="p-3 sm:p-4 rounded-2xl bg-gradient-to-br from-[#0A1E3F] to-[#16325C] text-white border border-[#16325C] shadow-sm flex flex-col sm:flex-row items-center gap-3 text-center sm:text-left">
        <div className="w-10 h-10 rounded-xl bg-[#C59B27]/20 border border-[#DFBF64]/40 flex items-center justify-center shrink-0 text-[#DFBF64]">
          <Hand className="w-5 h-5" />
        </div>
        <div className="space-y-0.5">
          <h4 className="font-heading text-sm sm:text-base font-bold text-white">
            Hold Your Screen at 40 cm (or Choose 1 m / 2 m Next)
          </h4>
          <p className="text-xs text-slate-200 leading-snug">
            Maintain a steady 40 cm (~16 inches) reading distance during the Near Vision Check so symbol sizes stay accurate.
          </p>
        </div>
      </div>

      {/* Glasses Instruction */}
      <div className="bg-[#FDF9EE] border border-[#DFBF64]/60 rounded-xl p-3 text-xs text-[#0A1E3F] flex items-start gap-2.5">
        <Glasses className="w-4 h-4 text-[#C59B27] shrink-0 mt-0.5" />
        <span>
          <strong>Reading / Phone Eyewear:</strong> Wear the glasses you normally use for reading or phone use. If you don&apos;t use any, test without glasses.
        </span>
      </div>

      {/* 3 Instruction Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
        {instructions.map((item, i) => {
          const Icon = item.icon;
          return (
            <div
              key={i}
              className="bg-[#F8FAFC] border border-slate-200 rounded-xl p-3 flex flex-col items-start gap-1.5"
            >
              <div className={`w-8 h-8 rounded-lg border flex items-center justify-center shrink-0 ${item.iconBg}`}>
                <Icon className="w-4 h-4" />
              </div>
              <div className="space-y-0.5">
                <h4 className="text-xs font-bold text-[#0A1E3F]">{item.title}</h4>
                <p className="text-[10.5px] text-slate-600 leading-snug">{item.desc}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Navigation Buttons */}
      <div className="pt-2 flex items-center justify-between gap-3 border-t border-slate-200">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#0A1E3F] px-4 py-2 rounded-xl hover:bg-slate-100 transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back</span>
        </button>

        <Button
          variant="gold"
          size="md"
          onClick={onContinue}
          icon={ArrowRight}
          iconPosition="right"
          className="font-bold text-xs sm:text-sm shadow-md cursor-pointer"
        >
          Calibrate Screen Size
        </Button>
      </div>
    </div>
  );
}
