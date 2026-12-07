'use client';

import React, { useState } from 'react';
import { CreditCard, ArrowRight, ArrowLeft, AlertTriangle, Ruler } from 'lucide-react';
import Button from '@/components/common/Button';
import {
  PHYSICAL_CARD_MM,
  NEAR_VIEWING_DISTANCE_MM,
  VIEWING_DISTANCE_OPTIONS,
  ACUITY_LEVELS
} from '@/lib/eye-test/constants';
import {
  calculatePixelsPerMm,
  getDefaultPixelsPerMm,
  getLevelRenderability
} from '@/lib/eye-test/calibration';

export default function ScreenCalibration({
  initialDistanceMm = NEAR_VIEWING_DISTANCE_MM,
  onComplete,
  onBack
}) {
  const [cardWidth, setCardWidth] = useState(() =>
    Math.round(PHYSICAL_CARD_MM.width * getDefaultPixelsPerMm())
  );
  const [viewingDistanceMm, setViewingDistanceMm] = useState(initialDistanceMm);

  const cardHeight = Math.round(cardWidth / PHYSICAL_CARD_MM.aspectRatio);
  const currentPpm = calculatePixelsPerMm(cardWidth);
  const renderability = getLevelRenderability(ACUITY_LEVELS, viewingDistanceMm, currentPpm);
  const testableLevels = renderability.filter((l) => l.testable);
  const untestableLevels = renderability.filter((l) => !l.testable);

  const handleSliderChange = (e) => {
    setCardWidth(parseInt(e.target.value, 10));
  };

  const adjustWidth = (delta) => {
    setCardWidth((prev) => Math.max(150, Math.min(540, prev + delta)));
  };

  const handleSkipCalibration = () => {
    const fallbackPpm = getDefaultPixelsPerMm();
    onComplete({
      pixelsPerMm: fallbackPpm,
      isCalibrated: false,
      method: 'skipped_uncalibrated',
      cardWidthPx: Math.round(PHYSICAL_CARD_MM.width * fallbackPpm),
      viewingDistanceMm
    });
  };

  const handleConfirm = () => {
    onComplete({
      pixelsPerMm: currentPpm,
      isCalibrated: true,
      method: 'physical_card',
      cardWidthPx: cardWidth,
      viewingDistanceMm
    });
  };

  return (
    <div className="p-3.5 sm:p-5 max-w-2xl mx-auto flex flex-col space-y-2.5 bg-white text-slate-900">
      {/* Title & Exact Instruction */}
      <div className="text-center space-y-0.5">
        <h3 className="font-heading text-lg sm:text-xl font-bold text-[#0A1E3F]">
          Physical Size Calibration
        </h3>
        <p className="text-xs text-slate-600 max-w-lg mx-auto leading-snug">
          Hold a credit card flat against the screen and resize the box until it matches the card width (85.6 mm).
        </p>
      </div>

      {/* Interactive Calibration Card Box */}
      <div className="w-full flex flex-col items-center justify-center py-0.5 overflow-x-auto">
        <div
          style={{ width: `${cardWidth}px`, height: `${cardHeight}px` }}
          className="relative rounded-xl border-2 border-dashed border-[#DFBF64] bg-gradient-to-br from-[#0A1E3F] via-[#102A54] to-[#16325C] text-white p-2.5 flex flex-col justify-between shadow-md transition-all duration-75 select-none overflow-hidden shrink-0"
        >
          <div className="flex items-center justify-between">
            <div className="w-7 h-5 rounded bg-gradient-to-br from-[#DFBF64] to-[#C59B27] border border-[#FDF9EE]/40 shadow-2xs" />
            <div className="text-[9px] font-mono tracking-widest text-[#DFBF64] font-bold uppercase">
              Credit / Debit Card
            </div>
          </div>

          <div className="text-center">
            <p className="text-[11px] font-bold text-white">
              Match card width to this box
            </p>
            <p className="text-[9px] text-slate-300 font-mono">
              85.6 mm × 54.0 mm
            </p>
          </div>

          <div className="flex items-center justify-between text-[9px] font-mono text-slate-300">
            <span>Standard card</span>
            <CreditCard className="w-3.5 h-3.5 text-[#DFBF64]" />
          </div>
        </div>
      </div>

      {/* Slider & Distance Controls Grid */}
      <div className="w-full grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        {/* Card Width Slider */}
        <div className="bg-[#F8FAFC] border border-slate-200 rounded-xl p-2.5 space-y-2">
          <div className="flex items-center justify-between text-[11px] font-semibold text-[#0A1E3F]">
            <span>Resize card box</span>
            <span className="text-[10px] text-[#9A7415]">Match physical card</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => adjustWidth(-2)}
              aria-label="Decrease card box width"
              className="w-7 h-7 rounded-lg bg-white border border-slate-300 hover:border-[#0A1E3F] hover:bg-slate-50 font-bold text-[#0A1E3F] flex items-center justify-center text-sm active:scale-95 cursor-pointer"
            >
              −
            </button>
            <input
              type="range"
              min="150"
              max="540"
              step="1"
              value={cardWidth}
              onChange={handleSliderChange}
              aria-label="Resize calibration box to match credit card width"
              className="flex-1 h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-[#C59B27]"
            />
            <button
              type="button"
              onClick={() => adjustWidth(2)}
              aria-label="Increase card box width"
              className="w-7 h-7 rounded-lg bg-white border border-slate-300 hover:border-[#0A1E3F] hover:bg-slate-50 font-bold text-[#0A1E3F] flex items-center justify-center text-sm active:scale-95 cursor-pointer"
            >
              +
            </button>
          </div>
        </div>

        {/* Viewing Distance Selector */}
        <div className="bg-[#F8FAFC] border border-slate-200 rounded-xl p-2.5 space-y-1.5">
          <div className="flex items-center justify-between text-[11px] font-semibold text-[#0A1E3F]">
            <span className="inline-flex items-center gap-1">
              <Ruler className="w-3.5 h-3.5 text-[#C59B27]" />
              <span>Viewing Distance</span>
            </span>
            <span className="text-[10px] text-slate-500">Farther = finer detail</span>
          </div>

          <div className="grid grid-cols-4 gap-1.5">
            {VIEWING_DISTANCE_OPTIONS.map((opt) => {
              const active = viewingDistanceMm === opt.mm;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setViewingDistanceMm(opt.mm)}
                  className={`py-1.5 px-1 rounded-lg text-[11px] font-bold border transition-all cursor-pointer ${
                    active
                      ? 'bg-[#0A1E3F] text-white border-[#0A1E3F] shadow-2xs'
                      : 'bg-white text-[#0A1E3F] border-slate-300 hover:border-[#C59B27]'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Screen Capability Notice (no raw numeric acuity scores shown) */}
      <div
        className={`w-full rounded-xl p-2.5 text-[11px] leading-snug border ${
          testableLevels.length === 0
            ? 'bg-rose-50 border-rose-200 text-rose-900'
            : untestableLevels.length > 0
            ? 'bg-amber-50/75 border-amber-200 text-amber-950'
            : 'bg-emerald-50/75 border-emerald-200 text-emerald-950'
        }`}
      >
        {testableLevels.length === 0 ? (
          <span className="font-semibold">
            This screen cannot render the minimum opening clearly at this distance. Increase viewing distance above.
          </span>
        ) : untestableLevels.length > 0 ? (
          <span>
            <strong className="text-amber-900">Display note:</strong> Standard print levels are testable at this distance. Very fine print cannot be rendered cleanly on this screen here — select <strong>1 m</strong> or <strong>2 m</strong> above to test finer detail.
          </span>
        ) : (
          <span>
            <strong className="text-emerald-900">Full range ready:</strong> All clarity levels from coarse to fine are testable on this screen at the selected distance.
          </span>
        )}
      </div>

      {/* Skip & Nav Row */}
      <div className="pt-1 flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-t border-slate-200">
        <div className="flex items-center justify-between sm:justify-start gap-3">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-1 text-xs font-bold text-[#0A1E3F] hover:bg-slate-100 px-2.5 py-1.5 rounded-lg transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back</span>
          </button>

          <button
            type="button"
            onClick={handleSkipCalibration}
            className="inline-flex items-center gap-1 text-[11px] text-amber-800 hover:text-amber-950 underline font-semibold cursor-pointer"
          >
            <AlertTriangle className="w-3 h-3 shrink-0 text-amber-600" />
            <span>Skip (uncalibrated / not reliable)</span>
          </button>
        </div>

        <Button
          variant="gold"
          size="md"
          onClick={handleConfirm}
          icon={ArrowRight}
          iconPosition="right"
          disabled={testableLevels.length === 0}
          className="font-bold text-xs sm:text-sm shadow-md cursor-pointer"
        >
          Confirm &amp; Start Test
        </Button>
      </div>
    </div>
  );
}
