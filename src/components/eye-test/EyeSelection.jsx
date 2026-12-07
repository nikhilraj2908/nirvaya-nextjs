'use client';

import React from 'react';
import { Eye, Hand, ArrowRight, ShieldCheck } from 'lucide-react';
import Button from '@/components/common/Button';
import { NEAR_VIEWING_DISTANCE_MM, formatDistanceLabel } from '@/lib/eye-test/constants';

export default function EyeSelection({
  currentEye,
  viewingDistanceMm = NEAR_VIEWING_DISTANCE_MM,
  onStartTest
}) {
  const isRightEye = currentEye === 'RIGHT';
  const testingEyeLabel = isRightEye ? 'Right eye' : 'Left eye';
  const coveringEyeLabel = isRightEye ? 'left' : 'right';
  const distanceLabel = formatDistanceLabel(viewingDistanceMm);
  const isNearDistance = viewingDistanceMm <= 500;

  return (
    <div className="p-4 sm:p-6 max-w-xl mx-auto flex flex-col items-center text-center space-y-4 sm:space-y-5 bg-white text-slate-900">
      {/* Eye Badge & Illustration */}
      <div className="relative">
        <div className="w-20 h-20 rounded-3xl bg-[#FDF9EE] border-2 border-[#DFBF64]/60 flex items-center justify-center text-[#0A1E3F] shadow-sm">
          <div className="flex items-center gap-3">
            <div
              className={`w-7 h-7 rounded-full border-2 flex items-center justify-center transition-all ${
                isRightEye
                  ? 'border-[#0A1E3F] bg-[#0A1E3F] text-[#DFBF64] ring-4 ring-[#C59B27]/20'
                  : 'border-slate-300 bg-white text-slate-400'
              }`}
              title="Right eye"
            >
              <Eye className="w-4 h-4" />
            </div>

            <div
              className={`w-7 h-7 rounded-full border-2 flex items-center justify-center transition-all ${
                !isRightEye
                  ? 'border-[#0A1E3F] bg-[#0A1E3F] text-[#DFBF64] ring-4 ring-[#C59B27]/20'
                  : 'border-slate-300 bg-white text-slate-400'
              }`}
              title="Left eye"
            >
              <Eye className="w-4 h-4" />
            </div>
          </div>
        </div>
        <div className="mt-2 inline-block px-3 py-0.5 rounded-full bg-[#FDF9EE] text-[#9A7415] border border-[#DFBF64]/70 text-[10px] font-bold uppercase tracking-wider">
          {isRightEye ? 'Step: Right eye first' : 'Step: Left eye next'}
        </div>
      </div>

      {/* Main Guidance Text */}
      <div className="space-y-2">
        <h3 className="font-heading text-xl sm:text-2xl font-extrabold text-[#0A1E3F]">
          Prepare to test your {testingEyeLabel}
        </h3>
        <p className="text-sm sm:text-base text-slate-700 max-w-md mx-auto leading-relaxed">
          Gently cover your <strong className="underline text-[#0A1E3F]">{coveringEyeLabel} eye</strong> with your palm. Keep your {isRightEye ? 'right' : 'left'} eye open and position yourself <strong className="text-[#0A1E3F]">{distanceLabel}</strong> from the screen.
        </p>
      </div>

      {/* Checklist Reminder */}
      <div className="w-full bg-[#F8FAFC] border border-slate-200 rounded-2xl p-4 text-left space-y-2">
        <div className="flex items-start gap-2.5 text-xs text-slate-700">
          <Hand className="w-4 h-4 text-[#C59B27] shrink-0 mt-0.5" />
          <span>Do not press against the covered eyelid. Maintain a steady {distanceLabel} distance from the screen.</span>
        </div>
        <div className="flex items-start gap-2.5 text-xs text-slate-700">
          <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
          <span>
            {isNearDistance
              ? 'Wear the glasses you normally use for reading or phone use. If you don\'t use any, test without glasses.'
              : `At ${distanceLabel}, wear the glasses you normally use for viewing screens at this distance (or test without if none).`}
          </span>
        </div>
      </div>

      {/* Ready Button */}
      <div className="pt-1 w-full flex justify-center">
        <Button
          variant="gold"
          size="lg"
          onClick={onStartTest}
          icon={ArrowRight}
          iconPosition="right"
          className="w-full sm:w-auto font-bold text-sm sm:text-base px-8 py-3 shadow-md cursor-pointer"
        >
          I&apos;m Ready — Start {testingEyeLabel}
        </Button>
      </div>
    </div>
  );
}
