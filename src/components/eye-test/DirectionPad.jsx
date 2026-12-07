'use client';

import React from 'react';
import { ArrowUp, ArrowDown, ArrowLeft, ArrowRight } from 'lucide-react';
import { DIRECTIONS } from '@/lib/eye-test/constants';

/**
 * Shared 4-way tactile direction pad used by Visual Acuity and Contrast tests.
 */
export default function DirectionPad({
  onSelect,
  disabled = false,
  progressLabel
}) {
  const btnClass =
    'w-12 h-11 sm:w-14 sm:h-14 rounded-xl sm:rounded-2xl bg-white border-2 border-slate-200 hover:border-[#DFBF64] hover:bg-[#0A1E3F] hover:text-white text-[#0A1E3F] font-bold flex flex-col items-center justify-center shadow-sm active:scale-95 transition-all cursor-pointer group disabled:opacity-60';

  return (
    <div className="flex flex-col items-center gap-1.5 sm:gap-2 shrink-0">
      {/* UP Button */}
      <button
        type="button"
        onClick={() => onSelect(DIRECTIONS.UP)}
        disabled={disabled}
        aria-label="Opening faces UP"
        className={btnClass}
      >
        <ArrowUp className="w-5 h-5 sm:w-6 sm:h-6 group-hover:-translate-y-0.5 transition-transform" />
        <span className="text-[9px] sm:text-[10px] uppercase font-bold tracking-wider leading-none">
          Up
        </span>
      </button>

      {/* LEFT, Progress Badge, RIGHT */}
      <div className="flex items-center justify-center gap-2 sm:gap-3">
        <button
          type="button"
          onClick={() => onSelect(DIRECTIONS.LEFT)}
          disabled={disabled}
          aria-label="Opening faces LEFT"
          className={btnClass}
        >
          <ArrowLeft className="w-5 h-5 sm:w-6 sm:h-6 group-hover:-translate-x-0.5 transition-transform" />
          <span className="text-[9px] sm:text-[10px] uppercase font-bold tracking-wider leading-none">
            Left
          </span>
        </button>

        <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 text-[11px] font-mono font-bold shrink-0">
          {progressLabel}
        </div>

        <button
          type="button"
          onClick={() => onSelect(DIRECTIONS.RIGHT)}
          disabled={disabled}
          aria-label="Opening faces RIGHT"
          className={btnClass}
        >
          <ArrowRight className="w-5 h-5 sm:w-6 sm:h-6 group-hover:translate-x-0.5 transition-transform" />
          <span className="text-[9px] sm:text-[10px] uppercase font-bold tracking-wider leading-none">
            Right
          </span>
        </button>
      </div>

      {/* DOWN Button */}
      <button
        type="button"
        onClick={() => onSelect(DIRECTIONS.DOWN)}
        disabled={disabled}
        aria-label="Opening faces DOWN"
        className={btnClass}
      >
        <ArrowDown className="w-5 h-5 sm:w-6 sm:h-6 group-hover:translate-y-0.5 transition-transform" />
        <span className="text-[9px] sm:text-[10px] uppercase font-bold tracking-wider leading-none">
          Down
        </span>
      </button>
    </div>
  );
}
