'use client';

import React, { useEffect, useState, useCallback } from 'react';
import { SunDim, Hand, Eye } from 'lucide-react';
import { DIRECTIONS, DIRECTION_CONFIG, CONTRAST_LEVELS } from '@/lib/eye-test/constants';
import { generateRandomDirection } from '@/lib/eye-test/testEngine';
import DirectionPad from './DirectionPad';

export default function ContrastVisionTest({ onComplete }) {
  const [trialIndex, setTrialIndex] = useState(0);
  const [currentDirection, setCurrentDirection] = useState(() => generateRandomDirection());
  const [correctCount, setCorrectCount] = useState(0);
  const [feedback, setFeedback] = useState(null);
  const [isDeciding, setIsDeciding] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(typeof window !== 'undefined' && window.innerWidth < 640);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const currentLevel = CONTRAST_LEVELS[trialIndex] || CONTRAST_LEVELS[0];
  const directionMeta = DIRECTION_CONFIG[currentDirection] || DIRECTION_CONFIG.RIGHT;
  const optotypePx = isMobile ? currentLevel.mobilePx : currentLevel.desktopPx;

  const handleSelect = useCallback(
    (chosenDirection) => {
      if (feedback || isDeciding) return;
      const isCorrect = chosenDirection === currentDirection;

      setIsDeciding(true);
      setFeedback(isCorrect ? 'correct' : 'incorrect');
      const updatedCount = correctCount + (isCorrect ? 1 : 0);
      setCorrectCount(updatedCount);

      setTimeout(() => {
        setFeedback(null);
        setIsDeciding(false);

        if (trialIndex + 1 < CONTRAST_LEVELS.length) {
          setTrialIndex((prev) => prev + 1);
          setCurrentDirection(generateRandomDirection(currentDirection));
        } else {
          // Completed all contrast trials
          if (onComplete) {
            onComplete({
              contrastScore: updatedCount,
              totalTrials: CONTRAST_LEVELS.length
            });
          }
        }
      }, 300);
    },
    [feedback, isDeciding, currentDirection, correctCount, trialIndex, onComplete]
  );

  // Keyboard navigation support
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
    <div className="p-3.5 sm:p-5 max-w-2xl mx-auto flex flex-col items-center space-y-2.5 sm:space-y-3 animate-in fade-in zoom-in-95 duration-200">
      {/* Top Header Row */}
      <div className="w-full flex items-center justify-between gap-2 border-b border-slate-200/80 pb-2">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold bg-[#0A1E3F] text-white">
          <SunDim className="w-3.5 h-3.5 text-[#DFBF64]" />
          <span>Contrast Vision Test</span>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs font-bold text-[#8C6D1F] bg-amber-50 px-2.5 py-0.5 rounded-full border border-amber-200/80">
            {currentLevel.label}
          </span>
          <span className="text-xs font-mono font-medium text-slate-500 bg-slate-100 px-2 py-0.5 rounded-full border border-slate-200">
            Step {trialIndex + 1}/{CONTRAST_LEVELS.length}
          </span>
        </div>
      </div>

      {/* Compact Eye Instruction Strip: Keep Both Eyes Open */}
      <div className="w-full bg-blue-50/70 border border-blue-200/80 rounded-xl px-3 py-2 flex items-center justify-between gap-2 text-left">
        <div className="flex items-center gap-2 min-w-0">
          <div className="w-7 h-7 rounded-lg bg-[#0A1E3F] text-emerald-400 flex items-center justify-center shrink-0">
            <Eye className="w-3.5 h-3.5" />
          </div>
          <div className="text-[11px] text-slate-700 leading-tight truncate sm:whitespace-normal">
            <strong className="text-[#0A1E3F]">Keep Both Eyes Open</strong> — Do not cover either eye; keep everyday glasses on.
          </div>
        </div>

        <div className="hidden sm:flex items-center gap-1 text-[10.5px] font-semibold text-slate-500 bg-white px-2 py-0.5 rounded-full border border-slate-200 shrink-0">
          <Hand className="w-3 h-3 text-[#C59B27]" />
          <span>~40–50 cm</span>
        </div>
      </div>

      {/* Instruction question */}
      <p className="text-sm sm:text-base font-bold text-[#0A1E3F] text-center leading-snug">
        Which direction is the opening of the faded &ldquo;C&rdquo; facing?
      </p>

      {/* Single-Screen Split Workspace: Optotype Display + Direction Controls */}
      <div className="w-full flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-10 py-1">
        {/* Optotype Display Area */}
        <div
          className={`w-[165px] h-[165px] sm:w-[225px] sm:h-[225px] shrink-0 rounded-3xl bg-white border-2 flex flex-col items-center justify-center p-4 shadow-inner transition-colors duration-200 relative select-none ${
            feedback === 'correct'
              ? 'border-emerald-500 ring-4 ring-emerald-400/25 bg-emerald-50/20'
              : feedback === 'incorrect'
              ? 'border-amber-400 ring-4 ring-amber-300/25 bg-amber-50/20'
              : 'border-slate-300 shadow-md'
          }`}
        >
          {/* Subtle center crosshairs watermark */}
          <div className="absolute inset-x-6 top-1/2 h-[1px] bg-slate-100 pointer-events-none" />
          <div className="absolute inset-y-6 left-1/2 w-[1px] bg-slate-100 pointer-events-none" />

          {/* Outer element handles subtle scale feedback without jump */}
          <div
            style={{
              width: `${optotypePx}px`,
              height: `${optotypePx}px`,
              transform: isDeciding ? 'scale(0.88)' : 'scale(1)',
              opacity: isDeciding ? 0.75 : 1,
              transition: 'transform 0.15s ease-out, opacity 0.15s ease-out, width 0.2s ease-out, height 0.2s ease-out'
            }}
            className="flex items-center justify-center"
          >
            {/* Inner element handles rotation without transition, changes direction cleanly and normally */}
            <div
              style={{
                transform: `rotate(${directionMeta.degree}deg)`,
                color: currentLevel.color
              }}
              className="w-full h-full flex items-center justify-center transition-colors duration-200"
            >
              <svg
                viewBox="0 0 100 100"
                className="w-full h-full fill-current"
                shapeRendering="geometricPrecision"
                aria-label={`Contrast C opening ${directionMeta.label}`}
              >
                <path
                  d="M 98.99 40 A 50 50 0 1 0 98.99 60 L 78.28 60 A 30 30 0 1 1 78.28 40 Z"
                  fill="currentColor"
                />
              </svg>
            </div>
          </div>

          {/* Live indicator */}
          <div className="absolute bottom-2 inset-x-0 mx-auto text-center pointer-events-none">
            <span className="text-[10px] font-mono font-semibold text-slate-400 bg-slate-100/90 px-2 py-0.5 rounded-full border border-slate-200">
              Gray Depth: {currentLevel.contrastPct}
            </span>
          </div>
        </div>

        {/* Right Column: Direction Controls + Distance Reminder */}
        <div className="flex flex-col items-center gap-2.5 shrink-0">
          <DirectionPad
            onSelect={handleSelect}
            disabled={Boolean(feedback) || isDeciding}
            progressLabel={`${trialIndex + 1}/${CONTRAST_LEVELS.length}`}
          />

          <div className="flex items-center gap-1.5 text-[10.5px] sm:text-[11px] text-slate-500 bg-slate-50 px-2.5 py-1 rounded-full border border-slate-200">
            <Hand className="w-3 h-3 text-[#C59B27]" />
            <span>Maintain <strong>one hand distance</strong> (~40–50 cm)</span>
          </div>
        </div>
      </div>
    </div>
  );
}
