'use client';

import React, { useEffect, useCallback } from 'react';
import { Eye, Hand, AlertTriangle } from 'lucide-react';
import {
  DIRECTIONS,
  ACUITY_LEVELS,
  NEAR_VIEWING_DISTANCE_MM,
  CANT_SEE_CHOICE,
  formatDistanceLabel
} from '@/lib/eye-test/constants';
import { calculateOptotypeHeightPx } from '@/lib/eye-test/calibration';
import LandoltCCanvas from './LandoltCCanvas';
import DirectionPad from './DirectionPad';

export default function VisualAcuityTest({
  currentEye,
  eyeState,
  pixelsPerMm,
  viewingDistanceMm = NEAR_VIEWING_DISTANCE_MM,
  isCalibrated = false,
  onAnswer
}) {
  const isRightEye = currentEye === 'RIGHT';
  const eyeLabel = isRightEye
    ? 'Right eye (cover left eye)'
    : 'Left eye (cover right eye)';

  const currentLevelConfig = eyeState.currentLevel || ACUITY_LEVELS[0];
  const distanceLabel = formatDistanceLabel(viewingDistanceMm);

  // Physical C size computed directly from calibrated pixelsPerMm and viewingDistanceMm (no numbers shown)
  const optotypePx = calculateOptotypeHeightPx(
    currentLevelConfig.denominator,
    viewingDistanceMm,
    pixelsPerMm
  );

  const handleSelect = useCallback(
    (chosenDirection) => {
      onAnswer(chosenDirection);
    },
    [onAnswer]
  );

  const handleCantSee = useCallback(() => {
    onAnswer(CANT_SEE_CHOICE);
  }, [onAnswer]);

  // Keyboard arrow key support
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'ArrowUp') {
        e.preventDefault();
        handleSelect(DIRECTIONS.UP);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        handleSelect(DIRECTIONS.RIGHT);
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        handleSelect(DIRECTIONS.DOWN);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        handleSelect(DIRECTIONS.LEFT);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleSelect]);

  return (
    <div className="p-3.5 sm:p-5 max-w-2xl mx-auto flex flex-col items-center space-y-2.5 bg-white text-slate-900">
      {/* Top Header Row: Eye & check badge (no raw numbers) */}
      <div className="w-full flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-2">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold bg-[#0A1E3F] text-white border border-[#0A1E3F] shadow-2xs">
          <Eye className="w-3.5 h-3.5 text-[#DFBF64]" aria-hidden="true" />
          <span>{eyeLabel}</span>
        </div>

        <span className="text-xs font-semibold text-[#0A1E3F] bg-[#FDF9EE] px-2.5 py-0.5 rounded-full border border-[#DFBF64]/60">
          Clarity check • {distanceLabel}
        </span>
      </div>

      {/* Uncalibrated warning banner when user skipped card calibration */}
      {!isCalibrated && (
        <div className="w-full bg-amber-50 border border-amber-200 rounded-xl px-3 py-1.5 flex items-center justify-center gap-1.5 text-[11px] font-semibold text-amber-900">
          <AlertTriangle className="w-3.5 h-3.5 shrink-0 text-amber-600" aria-hidden="true" />
          <span>Screen uncalibrated — sizes are estimates and results are marked uncalibrated / not reliable.</span>
        </div>
      )}

      {/* Question Prompt */}
      <p className="text-sm sm:text-base font-bold text-[#0A1E3F] text-center leading-snug">
        Which direction is the opening facing?
      </p>

      {/* Single-Screen Split Workspace: Pure White Optotype Chart + Direction Controls */}
      <div className="w-full flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-10 py-1">
        {/* Static Clinical Optotype Chart Area (Pure white canvas, black Landolt C untouched) */}
        <div className="w-[170px] h-[170px] sm:w-[225px] sm:h-[225px] shrink-0 rounded-3xl bg-white border-2 border-slate-200 shadow-sm flex flex-col items-center justify-center p-4 relative select-none">
          <LandoltCCanvas
            sizePx={optotypePx}
            direction={eyeState.currentDirection}
            color="#000000"
          />
        </div>

        {/* Right Column: Direction Controls + "Can't see it" + Distance Reminder */}
        <div className="flex flex-col items-center gap-2 shrink-0">
          <DirectionPad
            onSelect={handleSelect}
            onCantSee={handleCantSee}
          />

          <div className="flex items-center gap-1.5 text-[10.5px] sm:text-[11px] text-[#0A1E3F] bg-[#FDF9EE] px-2.5 py-1 rounded-full border border-[#DFBF64]/50">
            <Hand className="w-3 h-3 text-[#C59B27]" aria-hidden="true" />
            <span>View from <strong>{distanceLabel}</strong></span>
          </div>
        </div>
      </div>

      <p className="text-[10.5px] text-slate-500 text-center">
        This is a screening tool, not a medical diagnosis. Arrow keys also work.
      </p>
    </div>
  );
}
