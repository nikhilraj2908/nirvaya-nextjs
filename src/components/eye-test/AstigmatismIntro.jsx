'use client';

import React from 'react';
import { Eye, Hand } from 'lucide-react';
import { NEAR_VIEWING_DISTANCE_MM, formatDistanceLabel } from '@/lib/eye-test/constants';

// Reusable SVG for the semicircular sunburst fan chart
function SunburstFanSVG({ isUneven = false }) {
  const spokeAngles = [15, 40, 65, 90, 115, 140, 165];

  return (
    <svg
      viewBox="-100 -80 200 95"
      className="w-full max-w-[190px] h-auto mx-auto"
      shapeRendering="geometricPrecision"
    >
      <path d="M -32 0 A 32 32 0 0 1 32 0" fill="none" stroke="#000000" strokeWidth="2" />
      <line x1="-80" y1="0" x2="-32" y2="0" stroke="#000000" strokeWidth="2" />
      <line x1="32" y1="0" x2="80" y2="0" stroke="#000000" strokeWidth="2" />

      {spokeAngles.map((baseAngle, index) => {
        const isFaded = isUneven && index < 3;
        const strokeColor = isFaded ? '#CBD5E1' : '#000000';
        const strokeWidth = isFaded ? 1.5 : 2.2;
        const subAngles = [baseAngle - 2.2, baseAngle, baseAngle + 2.2];

        return (
          <g key={baseAngle}>
            {subAngles.map((deg, subIdx) => {
              const rad = (deg * Math.PI) / 180;
              const rInner = 36;
              const rOuter = 75;
              const x1 = -Math.cos(rad) * rInner;
              const y1 = -Math.sin(rad) * rInner;
              const x2 = -Math.cos(rad) * rOuter;
              const y2 = -Math.sin(rad) * rOuter;

              return (
                <line
                  key={subIdx}
                  x1={x1}
                  y1={y1}
                  x2={x2}
                  y2={y2}
                  stroke={strokeColor}
                  strokeWidth={strokeWidth}
                  strokeLinecap="round"
                />
              );
            })}
          </g>
        );
      })}

      <circle cx="0" cy="10" r="3" fill="#000000" />
    </svg>
  );
}

export default function AstigmatismIntro({
  viewingDistanceMm = NEAR_VIEWING_DISTANCE_MM,
  onProceed
}) {
  const distanceLabel = formatDistanceLabel(viewingDistanceMm);

  return (
    <div className="p-3.5 sm:p-5 max-w-2xl mx-auto flex flex-col items-center space-y-2.5 sm:space-y-3 bg-white text-slate-900">
      {/* Title */}
      <div className="text-center space-y-0.5">
        <h3 className="font-heading text-lg sm:text-xl font-extrabold text-[#0A1E3F]">
          Astigmatism Check Guide (One Eye at a Time)
        </h3>
        <p className="text-[11px] sm:text-xs text-slate-600">
          We will check your Right eye first, then your Left eye, so one-sided astigmatism is not missed.
        </p>
      </div>

      {/* Single-Eye Instruction Strip */}
      <div className="w-full bg-[#F8FAFC] border border-slate-200 rounded-xl px-3 py-2 flex items-center justify-between gap-2 text-left">
        <div className="flex items-center gap-2 min-w-0">
          <div className="w-7 h-7 rounded-lg bg-[#0A1E3F] text-[#DFBF64] flex items-center justify-center shrink-0">
            <Eye className="w-3.5 h-3.5" />
          </div>
          <span className="text-[11px] text-slate-700 leading-tight truncate sm:whitespace-normal">
            <strong className="text-[#0A1E3F]">Test one eye at a time</strong> — Gently cover your other eye while looking at the centre dot.
          </span>
        </div>

        <div className="hidden sm:flex items-center gap-1 text-[10.5px] font-semibold text-[#0A1E3F] bg-[#FDF9EE] px-2 py-0.5 rounded-full border border-[#DFBF64]/50 shrink-0">
          <Hand className="w-3 h-3 text-[#C59B27]" />
          <span>{distanceLabel}</span>
        </div>
      </div>

      {/* Two Comparison Cards Side-by-Side (pure white SVG chart background preserved) */}
      <div className="w-full grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div className="flex flex-col items-center text-center p-3 rounded-2xl bg-emerald-50/40 border border-emerald-200 space-y-1.5">
          <div className="w-full rounded-xl bg-white p-2 border border-emerald-100">
            <SunburstFanSVG isUneven={false} />
          </div>
          <span className="font-bold text-xs sm:text-sm text-emerald-900 pt-0.5">
            Lines look even
          </span>
          <p className="text-[11px] text-slate-600 leading-snug max-w-[210px]">
            All radiating lines appear equally dark, sharp, and uniform.
          </p>
        </div>

        <div className="flex flex-col items-center text-center p-3 rounded-2xl bg-amber-50/40 border border-amber-200 space-y-1.5">
          <div className="w-full rounded-xl bg-white p-2 border border-amber-100">
            <SunburstFanSVG isUneven={true} />
          </div>
          <span className="font-bold text-xs sm:text-sm text-amber-950 pt-0.5">
            Some lines look darker
          </span>
          <p className="text-[11px] text-slate-600 leading-snug max-w-[210px]">
            Some directions appear darker while others look lighter or blurrier.
          </p>
        </div>
      </div>

      {/* Proceed Button */}
      <div className="w-full pt-0.5">
        <button
          type="button"
          onClick={onProceed}
          className="w-full py-3 px-6 rounded-xl bg-[#0A1E3F] hover:bg-[#16325C] text-white font-bold text-sm shadow-md active:scale-[0.99] transition-all cursor-pointer"
        >
          Start Astigmatism Check (Right eye first)
        </button>
      </div>
    </div>
  );
}
