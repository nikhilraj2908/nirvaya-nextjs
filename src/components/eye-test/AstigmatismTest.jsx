'use client';

import React, { useState } from 'react';
import { Hand, Eye } from 'lucide-react';
import { NEAR_VIEWING_DISTANCE_MM, formatDistanceLabel } from '@/lib/eye-test/constants';

export default function AstigmatismTest({
  currentEye = 'RIGHT',
  viewingDistanceMm = NEAR_VIEWING_DISTANCE_MM,
  onComplete
}) {
  const [selectedOption, setSelectedOption] = useState(null);
  const spokeAngles = [15, 40, 65, 90, 115, 140, 165];

  const isRightEye = currentEye === 'RIGHT';
  const eyeTitle = isRightEye ? 'Right eye' : 'Left eye';
  const coverEye = isRightEye ? 'left' : 'right';
  const distanceLabel = formatDistanceLabel(viewingDistanceMm);

  const handleAnswer = (isUniform) => {
    setSelectedOption(isUniform ? 'even' : 'darker');

    setTimeout(() => {
      if (onComplete) {
        onComplete({
          eye: currentEye,
          isUniform,
          hasAstigmatism: !isUniform
        });
      }
    }, 250);
  };

  return (
    <div className="p-3.5 sm:p-5 max-w-2xl mx-auto flex flex-col items-center space-y-2.5 sm:space-y-3 bg-white text-slate-900">
      {/* Top Header */}
      <div className="text-center space-y-0.5">
        <span className="inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-[#FDF9EE] text-[#9A7415] border border-[#DFBF64]/60 mb-0.5">
          Astigmatism check — {eyeTitle}
        </span>
        <p className="text-xs sm:text-sm font-bold text-[#0A1E3F]">
          Looking at the centre dot, do the radiating lines look even or do some look darker?
        </p>
      </div>

      {/* Cover-Other-Eye Strip */}
      <div className="w-full bg-[#F8FAFC] border border-slate-200 rounded-xl px-3 py-2 flex items-center justify-between gap-2 text-left">
        <div className="flex items-center gap-2 min-w-0">
          <div className="w-7 h-7 rounded-lg bg-[#0A1E3F] text-[#DFBF64] flex items-center justify-center shrink-0">
            <Eye className="w-3.5 h-3.5" />
          </div>
          <div className="text-[11px] text-slate-700 leading-tight truncate sm:whitespace-normal">
            <strong className="text-[#0A1E3F]">Cover your {coverEye} eye gently.</strong> Test with your <strong className="text-[#0A1E3F]">{eyeTitle.toLowerCase()}</strong> open.
          </div>
        </div>

        <div className="hidden sm:flex items-center gap-1 text-[10.5px] font-semibold text-[#0A1E3F] bg-[#FDF9EE] px-2 py-0.5 rounded-full border border-[#DFBF64]/50 shrink-0">
          <Hand className="w-3 h-3 text-[#C59B27]" />
          <span>{distanceLabel}</span>
        </div>
      </div>

      {/* Sunburst Fan Chart (Pure white & #000000 lines preserved for clinical accuracy) */}
      <div className="w-full max-w-[300px] sm:max-w-sm rounded-2xl bg-white border-2 border-slate-200 shadow-sm flex flex-col items-center justify-center px-4 py-3 relative select-none">
        <svg
          viewBox="-110 -85 220 100"
          className="w-full h-auto max-w-[230px] sm:max-w-[250px]"
          shapeRendering="geometricPrecision"
          aria-label="Radiating dial chart"
        >
          <path d="M -34 0 A 34 34 0 0 1 34 0" fill="none" stroke="#000000" strokeWidth="2" />
          <line x1="-95" y1="0" x2="-34" y2="0" stroke="#000000" strokeWidth="2" />
          <line x1="34" y1="0" x2="95" y2="0" stroke="#000000" strokeWidth="2" />

          {spokeAngles.map((baseAngle) => {
            const subAngles = [baseAngle - 2.2, baseAngle, baseAngle + 2.2];

            return (
              <g key={baseAngle}>
                {subAngles.map((deg, subIdx) => {
                  const rad = (deg * Math.PI) / 180;
                  const rInner = 38;
                  const rOuter = 88;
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
                      stroke="#000000"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                    />
                  );
                })}
              </g>
            );
          })}

          <circle cx="0" cy="12" r="3.5" fill="#000000" />
        </svg>

        <span className="text-[11px] text-slate-500 font-medium mt-1">
          Focus on the dot and compare all lines
        </span>
      </div>

      {/* Decision Buttons */}
      <div className="w-full max-w-md grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
        <button
          type="button"
          onClick={() => handleAnswer(true)}
          disabled={Boolean(selectedOption)}
          className={`p-3.5 rounded-2xl font-bold border-2 transition-all cursor-pointer text-center flex flex-col items-center justify-center gap-0.5 ${
            selectedOption === 'even'
              ? 'bg-emerald-600 border-emerald-600 text-white shadow-md'
              : 'bg-white border-slate-200 hover:border-emerald-500 hover:bg-emerald-50/40 text-[#0A1E3F]'
          }`}
        >
          <span className="text-xs sm:text-sm font-bold">Lines look even</span>
          <span className={`text-[11px] font-normal ${selectedOption === 'even' ? 'text-emerald-100' : 'text-slate-500'}`}>
            All lines look equally dark &amp; sharp
          </span>
        </button>

        <button
          type="button"
          onClick={() => handleAnswer(false)}
          disabled={Boolean(selectedOption)}
          className={`p-3.5 rounded-2xl font-bold border-2 transition-all cursor-pointer text-center flex flex-col items-center justify-center gap-0.5 ${
            selectedOption === 'darker'
              ? 'bg-[#0A1E3F] border-[#0A1E3F] text-white shadow-md'
              : 'bg-white border-slate-200 hover:border-[#C59B27] hover:bg-[#FDF9EE]/60 text-[#0A1E3F]'
          }`}
        >
          <span className="text-xs sm:text-sm font-bold">Some lines look darker</span>
          <span className={`text-[11px] font-normal ${selectedOption === 'darker' ? 'text-slate-200' : 'text-slate-500'}`}>
            Certain angles look darker or thicker
          </span>
        </button>
      </div>
    </div>
  );
}
