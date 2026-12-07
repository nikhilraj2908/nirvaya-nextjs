'use client';

import React, { useState, useMemo } from 'react';
import { Palette, Eye, Hand } from 'lucide-react';
import {
  getRandomColorPlates,
  NEAR_VIEWING_DISTANCE_MM,
  formatDistanceLabel
} from '@/lib/eye-test/constants';

// Precise digit stroke dot coordinates (5 columns x 7 rows)
const DIGIT_PATTERNS = {
  '0': [[1,0],[2,0],[3,0],[0,1],[4,1],[0,2],[4,2],[0,3],[4,3],[0,4],[4,4],[0,5],[4,5],[1,6],[2,6],[3,6]],
  '1': [[1,1],[2,0],[2,1],[2,2],[2,3],[2,4],[2,5],[2,6],[1,6],[3,6]],
  '2': [[0,1],[1,0],[2,0],[3,0],[4,1],[4,2],[3,3],[2,4],[1,5],[0,6],[1,6],[2,6],[3,6],[4,6]],
  '3': [[1,0],[2,0],[3,0],[0,1],[4,1],[4,2],[2,3],[3,3],[4,4],[4,5],[0,5],[1,6],[2,6],[3,6]],
  '4': [[3,0],[2,1],[1,2],[0,3],[0,4],[1,4],[2,4],[3,4],[4,4],[3,1],[3,2],[3,3],[3,5],[3,6]],
  '5': [[4,0],[3,0],[2,0],[1,0],[0,0],[0,1],[0,2],[1,2],[2,2],[3,2],[4,3],[4,4],[4,5],[3,6],[2,6],[1,6],[0,5]],
  '6': [[2,0],[1,0],[0,1],[0,2],[0,3],[1,3],[2,3],[3,3],[4,3],[0,4],[4,4],[0,5],[4,5],[1,6],[2,6],[3,6]],
  '7': [[0,0],[1,0],[2,0],[3,0],[4,0],[4,1],[3,2],[2,3],[2,4],[2,5],[2,6]],
  '8': [[1,0],[2,0],[3,0],[0,1],[4,1],[0,2],[4,2],[1,3],[2,3],[3,3],[0,4],[4,4],[0,5],[4,5],[1,6],[2,6],[3,6]],
  '9': [[1,0],[2,0],[3,0],[0,1],[4,1],[0,2],[4,2],[1,3],[2,3],[3,3],[4,3],[4,4],[4,5],[3,6],[2,6],[1,6]]
};

/**
 * Generates pseudoisochromatic stipple dots with matched radii and zero stroke outlines
 * so digits cannot be read by dot size or edge luminance.
 */
function generatePlateDots(numStr) {
  const cx = 100;
  const cy = 100;
  const R = 86;
  const digits = String(numStr).split('');
  const isSingle = digits.length === 1;

  const colSpacing = isSingle ? 11 : 8.5;
  const rowSpacing = isSingle ? 13 : 10.5;
  const digitWidth = 4 * colSpacing;
  const spacingBetweenDigits = 14;

  const totalWidth = isSingle ? digitWidth : (digitWidth * 2 + spacingBetweenDigits);
  const startX = cx - (totalWidth / 2);
  const startY = cy - ((6 * rowSpacing) / 2);

  const numDots = [];
  digits.forEach((digit, dIdx) => {
    const coords = DIGIT_PATTERNS[digit] || [];
    const digitStartX = startX + (dIdx * (digitWidth + spacingBetweenDigits));
    coords.forEach(([col, row]) => {
      const x = digitStartX + (col * colSpacing) + (Math.random() - 0.5) * 1.6;
      const y = startY + (row * rowSpacing) + (Math.random() - 0.5) * 1.6;
      const r = 5.5 + Math.random() * 2.5;
      numDots.push({
        x: Math.round(x * 10) / 10,
        y: Math.round(y * 10) / 10,
        r: Math.round(r * 10) / 10
      });
    });
  });

  const bgDots = [];
  const minDistance = isSingle ? 12.5 : 11.2;

  for (let y = cy - R + 4; y <= cy + R - 4; y += 13) {
    const rowOffset = (Math.floor(y / 13) % 2 === 0) ? 0 : 6.5;
    for (let x = cx - R + 4 + rowOffset; x <= cx + R - 4; x += 13) {
      const jx = x + (Math.random() - 0.5) * 3;
      const jy = y + (Math.random() - 0.5) * 3;
      const distFromCenter = Math.hypot(jx - cx, jy - cy);

      if (distFromCenter <= R - 2) {
        const tooClose = numDots.some((nd) => Math.hypot(nd.x - jx, nd.y - jy) < minDistance);
        if (!tooClose) {
          const r = 5.5 + Math.random() * 2.5;
          bgDots.push({
            x: Math.round(jx * 10) / 10,
            y: Math.round(jy * 10) / 10,
            r: Math.round(r * 10) / 10
          });
        }
      }
    }
  }

  return { numDots, bgDots };
}

function ColourVisionPlateSVG({ plate }) {
  const numberStr = plate.number || '12';
  const targetColors = plate.targetColors || ['#E06A4B', '#EA7D5F'];
  const bgColors = plate.bgColors || ['#5E8B63', '#6D9A72', '#4F7A54'];

  const { numDots, bgDots } = useMemo(() => {
    return generatePlateDots(numberStr);
  }, [numberStr]);

  return (
    <svg
      viewBox="0 0 200 200"
      className="w-full max-w-[210px] aspect-square mx-auto rounded-full bg-white select-none"
      shapeRendering="geometricPrecision"
      aria-label="Colour vision screening plate"
    >
      <circle cx="100" cy="100" r="92" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />

      {bgDots.map((d, i) => (
        <circle
          key={`bg-${i}`}
          cx={d.x}
          cy={d.y}
          r={d.r}
          fill={bgColors[i % bgColors.length]}
        />
      ))}

      {numDots.map((d, i) => (
        <circle
          key={`num-${i}`}
          cx={d.x}
          cy={d.y}
          r={d.r}
          fill={targetColors[i % targetColors.length]}
        />
      ))}
    </svg>
  );
}

export default function ColorBlindnessTest({
  viewingDistanceMm = NEAR_VIEWING_DISTANCE_MM,
  onComplete
}) {
  // Always 3 plates: Plate 1 is the "12" demo plate + 2 isoluminant screening plates (rough check)
  const [plates] = useState(() => getRandomColorPlates(3));
  const [currentPlateIndex, setCurrentPlateIndex] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [selectedOption, setSelectedOption] = useState(null);

  const activePlate = plates[currentPlateIndex] || plates[0];
  const distanceLabel = formatDistanceLabel(viewingDistanceMm);

  const handleSelect = (option) => {
    setSelectedOption(option);
    const isCorrect = option === activePlate.correctAnswer;
    const updatedAnswers = [
      ...answers,
      { plateId: activePlate.id, isDemo: Boolean(activePlate.isDemo), isCorrect }
    ];
    setAnswers(updatedAnswers);

    setTimeout(() => {
      setSelectedOption(null);
      if (currentPlateIndex + 1 < plates.length) {
        setCurrentPlateIndex((prev) => prev + 1);
      } else {
        const testAnswers = updatedAnswers.filter((a) => !a.isDemo);
        const testPlatesCorrect = testAnswers.filter((a) => a.isCorrect).length;
        const totalCorrect = updatedAnswers.filter((a) => a.isCorrect).length;
        if (onComplete) {
          onComplete({
            testPlatesCorrect,
            testPlatesTotal: testAnswers.length,
            colorScore: totalCorrect,
            totalPlates: plates.length
          });
        }
      }
    }, 250);
  };

  return (
    <div className="p-3.5 sm:p-5 max-w-2xl mx-auto flex flex-col items-center space-y-2.5 bg-white text-slate-900">
      {/* Top Header Row */}
      <div className="w-full flex items-center justify-between gap-2 border-b border-slate-200 pb-2">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold bg-[#FDF9EE] text-[#9A7415] border border-[#DFBF64]/60">
          <Palette className="w-3.5 h-3.5 text-[#C59B27]" />
          <span>Colour vision (rough check)</span>
        </div>

        <span className="text-xs font-semibold text-[#0A1E3F] bg-[#F8FAFC] px-2.5 py-0.5 rounded-full border border-slate-200">
          {activePlate.isDemo ? 'Example plate' : 'Colour vision plate'}
        </span>
      </div>

      {/* Eye Instruction Banner */}
      <div className="w-full bg-[#F8FAFC] border border-slate-200 rounded-xl px-3 py-2 flex items-center justify-between gap-2 text-left">
        <div className="flex items-center gap-2 min-w-0">
          <div className="w-7 h-7 rounded-lg bg-[#0A1E3F] text-[#DFBF64] flex items-center justify-center shrink-0">
            <Eye className="w-3.5 h-3.5" />
          </div>
          <div className="text-[11px] text-slate-700 leading-tight truncate sm:whitespace-normal">
            <strong className="text-[#0A1E3F]">Keep both eyes open.</strong> Note: These 3 colour vision plates are a rough check only.
          </div>
        </div>

        <div className="hidden sm:flex items-center gap-1 text-[10.5px] font-semibold text-[#0A1E3F] bg-[#FDF9EE] px-2 py-0.5 rounded-full border border-[#DFBF64]/50 shrink-0">
          <Hand className="w-3 h-3 text-[#C59B27]" />
          <span>{distanceLabel}</span>
        </div>
      </div>

      {/* Instruction question */}
      <p className="text-sm sm:text-base font-bold text-[#0A1E3F] text-center leading-snug">
        What number do you see in the circle?
      </p>

      {/* Side-by-Side Plate (pure white background untouched) & Options */}
      <div className="w-full flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-8 py-1">
        <div className="p-2.5 sm:p-3 rounded-3xl bg-white border-2 border-slate-200 shadow-sm w-[170px] sm:w-[215px] shrink-0">
          <ColourVisionPlateSVG plate={activePlate} />
        </div>

        <div className="w-full max-w-xs sm:w-64 grid grid-cols-2 gap-2.5">
          {activePlate.options.map((option) => (
            <button
              key={option}
              type="button"
              onClick={() => handleSelect(option)}
              disabled={Boolean(selectedOption)}
              className={`py-3 px-4 rounded-2xl font-bold text-sm sm:text-base border-2 transition-all cursor-pointer active:scale-95 ${
                selectedOption === option
                  ? 'bg-[#0A1E3F] border-[#0A1E3F] text-white shadow-md'
                  : 'bg-white border-slate-200 hover:border-[#C59B27] hover:bg-[#FDF9EE]/60 text-[#0A1E3F]'
              }`}
            >
              {option}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
