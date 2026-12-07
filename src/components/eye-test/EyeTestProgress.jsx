'use client';

import React from 'react';
import { Check } from 'lucide-react';
import { EYE_TEST_STEPS } from '@/lib/eye-test/constants';

const STAGES = [
  {
    id: 'setup',
    label: 'Setup',
    steps: [
      EYE_TEST_STEPS.WELCOME,
      EYE_TEST_STEPS.INSTRUCTIONS,
      EYE_TEST_STEPS.CALIBRATION
    ]
  },
  {
    id: 'right-eye',
    label: 'Right eye',
    steps: [
      EYE_TEST_STEPS.PREPARE_RIGHT,
      EYE_TEST_STEPS.TEST_RIGHT
    ]
  },
  {
    id: 'left-eye',
    label: 'Left eye',
    steps: [
      EYE_TEST_STEPS.PREPARE_LEFT,
      EYE_TEST_STEPS.TEST_LEFT
    ]
  },
  {
    id: 'contrast',
    label: 'Contrast',
    steps: [
      EYE_TEST_STEPS.CONTRAST_TEST
    ]
  },
  {
    id: 'astigmatism',
    label: 'Astigmatism',
    steps: [
      EYE_TEST_STEPS.ASTIGMATISM_INTRO,
      EYE_TEST_STEPS.ASTIGMATISM_RIGHT,
      EYE_TEST_STEPS.ASTIGMATISM_LEFT
    ]
  },
  {
    id: 'colour',
    label: 'Colour',
    steps: [
      EYE_TEST_STEPS.COLOR_BLINDNESS_TEST
    ]
  },
  {
    id: 'result',
    label: 'Result',
    steps: [
      EYE_TEST_STEPS.OPTIONAL_LEAD,
      EYE_TEST_STEPS.COMPLETION
    ]
  }
];

export default function EyeTestProgress({ currentStep }) {
  const activeStageIndex = STAGES.findIndex((s) => s.steps.includes(currentStep));

  return (
    <div className="w-full px-2 sm:px-6 pt-2.5 pb-2 border-b border-slate-200 bg-[#F8FAFC] shrink-0 overflow-x-auto">
      <div className="max-w-2xl mx-auto flex items-start justify-between gap-1 min-w-[310px]">
        {STAGES.map((stage, idx) => {
          const isDone = idx < activeStageIndex;
          const isCurrent = idx === activeStageIndex;

          return (
            <React.Fragment key={stage.id}>
              <div className="flex flex-col items-center gap-1 shrink-0 min-w-[40px]">
                <div
                  className={`w-5 h-5 sm:w-6 sm:h-6 rounded-full flex items-center justify-center text-[10px] font-bold transition-all duration-200 border ${
                    isDone
                      ? 'bg-emerald-600 text-white border-emerald-600 shadow-xs'
                      : isCurrent
                      ? 'bg-[#0A1E3F] text-white border-[#0A1E3F] ring-2 ring-[#C59B27]/40 shadow-xs'
                      : 'bg-white text-slate-400 border-slate-300'
                  }`}
                  aria-current={isCurrent ? 'step' : undefined}
                >
                  {isDone ? (
                    <Check className="w-3 h-3 stroke-[3]" />
                  ) : (
                    <span>{idx + 1}</span>
                  )}
                </div>
                <span
                  className={`text-[9px] sm:text-[10px] tracking-tight text-center leading-tight whitespace-nowrap ${
                    isDone
                      ? 'text-emerald-700 font-semibold'
                      : isCurrent
                      ? 'text-[#0A1E3F] font-bold'
                      : 'text-slate-500 font-medium'
                  }`}
                >
                  {stage.label}
                </span>
              </div>

              {idx < STAGES.length - 1 && (
                <div className="flex-1 mt-2.5 h-[2px] bg-slate-200 rounded-full overflow-hidden min-w-[8px]">
                  <div
                    className={`h-full transition-all duration-300 ${
                      isDone ? 'w-full bg-emerald-500' : isCurrent ? 'w-1/2 bg-[#C59B27]' : 'w-0'
                    }`}
                  />
                </div>
              )}
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
}
