'use client';

import React, { useEffect, useState, useCallback } from 'react';
import { SunDim, Hand, Eye, AlertTriangle } from 'lucide-react';
import {
  DIRECTIONS,
  CONTRAST_LEVELS,
  CONTRAST_TRIALS_PER_LEVEL,
  CONTRAST_PASS_THRESHOLD,
  NEAR_VIEWING_DISTANCE_MM,
  CANT_SEE_CHOICE,
  formatDistanceLabel
} from '@/lib/eye-test/constants';
import { generateRandomDirection } from '@/lib/eye-test/testEngine';
import { calculateOptotypeHeightPx } from '@/lib/eye-test/calibration';
import LandoltCCanvas from './LandoltCCanvas';
import DirectionPad from './DirectionPad';

export default function ContrastVisionTest({
  pixelsPerMm,
  viewingDistanceMm = NEAR_VIEWING_DISTANCE_MM,
  isCalibrated = false,
  onComplete
}) {
  const [levelIndex, setLevelIndex] = useState(0);
  const [trialInLevel, setTrialInLevel] = useState(0);
  const [correctInLevel, setCorrectInLevel] = useState(0);
  const [passedLevels, setPassedLevels] = useState(0);
  const [directionHistory, setDirectionHistory] = useState(() => [generateRandomDirection([])]);

  const currentDirection = directionHistory[directionHistory.length - 1];
  const currentLevel = CONTRAST_LEVELS[levelIndex] || CONTRAST_LEVELS[0];
  const distanceLabel = formatDistanceLabel(viewingDistanceMm);

  const optotypePx = Math.min(
    110,
    calculateOptotypeHeightPx(160, viewingDistanceMm, pixelsPerMm)
  );

  const advanceTrial = useCallback(
    (chosenChoice) => {
      const isCorrect = chosenChoice === currentDirection;
      const nextCorrectInLevel = correctInLevel + (isCorrect ? 1 : 0);
      const nextTrial = trialInLevel + 1;

      if (nextTrial >= CONTRAST_TRIALS_PER_LEVEL) {
        const levelPassed = nextCorrectInLevel >= CONTRAST_PASS_THRESHOLD;
        const updatedPassedLevels = levelPassed ? levelIndex + 1 : passedLevels;

        if (!levelPassed || levelIndex + 1 >= CONTRAST_LEVELS.length) {
          if (onComplete) {
            onComplete({
              passedLevels: updatedPassedLevels,
              totalLevels: CONTRAST_LEVELS.length
            });
          }
          return;
        }

        const nextDir = generateRandomDirection(directionHistory);
        setPassedLevels(updatedPassedLevels);
        setLevelIndex((prev) => prev + 1);
        setTrialInLevel(0);
        setCorrectInLevel(0);
        setDirectionHistory((prev) => [...prev, nextDir]);
        return;
      }

      const nextDir = generateRandomDirection(directionHistory);
      setTrialInLevel(nextTrial);
      setCorrectInLevel(nextCorrectInLevel);
      setDirectionHistory((prev) => [...prev, nextDir]);
    },
    [
      currentDirection,
      correctInLevel,
      trialInLevel,
      levelIndex,
      passedLevels,
      directionHistory,
      onComplete
    ]
  );

  const handleCantSee = useCallback(() => {
    advanceTrial(CANT_SEE_CHOICE);
  }, [advanceTrial]);

  // Keyboard arrow key support
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'ArrowUp') {
        e.preventDefault();
        advanceTrial(DIRECTIONS.UP);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        advanceTrial(DIRECTIONS.RIGHT);
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        advanceTrial(DIRECTIONS.DOWN);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        advanceTrial(DIRECTIONS.LEFT);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [advanceTrial]);

  return (
    <div className="p-3.5 sm:p-5 max-w-2xl mx-auto flex flex-col items-center space-y-2.5 bg-white text-slate-900">
      {/* Top Header Row */}
      <div className="w-full flex items-center justify-between gap-2 border-b border-slate-200 pb-2">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold bg-[#FDF9EE] text-[#9A7415] border border-[#DFBF64]/60">
          <SunDim className="w-3.5 h-3.5 text-[#C59B27]" aria-hidden="true" />
          <span>Contrast check</span>
        </div>

        <span className="text-xs font-semibold text-[#0A1E3F] bg-[#F8FAFC] px-2.5 py-0.5 rounded-full border border-slate-200">
          {currentLevel.label}
        </span>
      </div>

      {!isCalibrated && (
        <div className="w-full bg-amber-50 border border-amber-200 rounded-xl px-3 py-1.5 flex items-center justify-center gap-1.5 text-[11px] font-semibold text-amber-900">
          <AlertTriangle className="w-3.5 h-3.5 shrink-0 text-amber-600" aria-hidden="true" />
          <span>Uncalibrated mode — screening results marked not reliable.</span>
        </div>
      )}

      {/* Both Eyes Instruction Strip */}
      <div className="w-full bg-[#F8FAFC] border border-slate-200 rounded-xl px-3 py-2 flex items-center justify-between gap-2 text-left">
        <div className="flex items-center gap-2 min-w-0">
          <div className="w-7 h-7 rounded-lg bg-[#0A1E3F] text-[#DFBF64] flex items-center justify-center shrink-0">
            <Eye className="w-3.5 h-3.5" aria-hidden="true" />
          </div>
          <div className="text-[11px] text-slate-700 leading-tight truncate sm:whitespace-normal">
            <strong className="text-[#0A1E3F]">Keep both eyes open</strong> — Wear reading/phone glasses if you use them.
          </div>
        </div>

        <div className="hidden sm:flex items-center gap-1 text-[10.5px] font-semibold text-[#0A1E3F] bg-[#FDF9EE] px-2 py-0.5 rounded-full border border-[#DFBF64]/50 shrink-0">
          <Hand className="w-3 h-3 text-[#C59B27]" aria-hidden="true" />
          <span>{distanceLabel}</span>
        </div>
      </div>

      {/* Question Prompt */}
      <p className="text-sm sm:text-base font-bold text-[#0A1E3F] text-center leading-snug">
        Which direction is the faded opening facing?
      </p>

      {/* Split Workspace: Pure White Optotype Canvas + Direction Controls */}
      <div className="w-full flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-10 py-1">
        <div className="w-[165px] h-[165px] sm:w-[220px] sm:h-[220px] shrink-0 rounded-3xl bg-white border-2 border-slate-200 shadow-sm flex flex-col items-center justify-center p-4 relative select-none">
          <LandoltCCanvas
            sizePx={optotypePx}
            direction={currentDirection}
            color={currentLevel.color}
          />
        </div>

        <div className="flex flex-col items-center gap-2 shrink-0">
          <DirectionPad
            onSelect={advanceTrial}
            onCantSee={handleCantSee}
          />

          <div className="flex items-center gap-1.5 text-[10.5px] sm:text-[11px] text-[#0A1E3F] bg-[#FDF9EE] px-2.5 py-1 rounded-full border border-[#DFBF64]/50">
            <Hand className="w-3 h-3 text-[#C59B27]" aria-hidden="true" />
            <span>View from <strong>{distanceLabel}</strong></span>
          </div>
        </div>
      </div>
    </div>
  );
}
