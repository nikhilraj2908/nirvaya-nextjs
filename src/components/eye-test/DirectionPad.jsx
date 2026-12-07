'use client';

import React from 'react';
import { ArrowUp, ArrowDown, ArrowLeft, ArrowRight, EyeOff } from 'lucide-react';
import { DIRECTIONS } from '@/lib/eye-test/constants';

/**
 * Shared 4-way tactile direction pad used by Visual Acuity and Contrast tests.
 */
export default function DirectionPad({
  onSelect,
  onCantSee,
  disabled = false
}) {
  const btnClass =
    'w-12 h-11 sm:w-14 sm:h-14 rounded-xl sm:rounded-2xl bg-white border-2 border-slate-200 hover:border-[#0A1E3F] hover:bg-[#0A1E3F] hover:text-white text-[#0A1E3F] font-bold flex flex-col items-center justify-center shadow-xs active:scale-95 transition-all cursor-pointer group disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C59B27]';

  return (
    <div className="flex flex-col items-center gap-1.5 sm:gap-2 shrink-0">
      {/* UP Button */}
      <button
        type="button"
        onClick={() => onSelect(DIRECTIONS.UP)}
        disabled={disabled}
        aria-label="Opening faces Up"
        className={btnClass}
      >
        <ArrowUp className="w-5 h-5 sm:w-6 sm:h-6 group-hover:-translate-y-0.5 transition-transform" aria-hidden="true" />
        <span className="text-[9px] sm:text-[10px] uppercase font-bold tracking-wider leading-none">
          Up
        </span>
      </button>

      {/* LEFT, Center Fixation Marker, RIGHT */}
      <div className="flex items-center justify-center gap-2 sm:gap-3">
        <button
          type="button"
          onClick={() => onSelect(DIRECTIONS.LEFT)}
          disabled={disabled}
          aria-label="Opening faces Left"
          className={btnClass}
        >
          <ArrowLeft className="w-5 h-5 sm:w-6 sm:h-6 group-hover:-translate-x-0.5 transition-transform" aria-hidden="true" />
          <span className="text-[9px] sm:text-[10px] uppercase font-bold tracking-wider leading-none">
            Left
          </span>
        </button>

        <div
          aria-hidden="true"
          className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-[#FDF9EE] border border-[#DFBF64]/60 flex items-center justify-center shrink-0"
        >
          <span className="w-2 h-2 rounded-full bg-[#C59B27]" />
        </div>

        <button
          type="button"
          onClick={() => onSelect(DIRECTIONS.RIGHT)}
          disabled={disabled}
          aria-label="Opening faces Right"
          className={btnClass}
        >
          <ArrowRight className="w-5 h-5 sm:w-6 sm:h-6 group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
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
        aria-label="Opening faces Down"
        className={btnClass}
      >
        <ArrowDown className="w-5 h-5 sm:w-6 sm:h-6 group-hover:translate-y-0.5 transition-transform" aria-hidden="true" />
        <span className="text-[9px] sm:text-[10px] uppercase font-bold tracking-wider leading-none">
          Down
        </span>
      </button>

      {/* "Can't see it" button */}
      {typeof onCantSee === 'function' && (
        <button
          type="button"
          onClick={onCantSee}
          disabled={disabled}
          aria-label="Can't see the opening clearly"
          className="mt-1 inline-flex items-center justify-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-slate-50 hover:bg-slate-100 text-[#0A1E3F] border border-slate-200 text-[11px] font-semibold transition-colors cursor-pointer disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C59B27]"
        >
          <EyeOff className="w-3.5 h-3.5 text-slate-500" aria-hidden="true" />
          <span>Can&apos;t see it</span>
        </button>
      )}
    </div>
  );
}
