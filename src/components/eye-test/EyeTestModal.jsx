'use client';

import React, { useState, useEffect, useCallback, useRef } from 'react';
import { createPortal } from 'react-dom';
import { X, AlertTriangle } from 'lucide-react';
import {
  EYE_TEST_STEPS,
  NEAR_VIEWING_DISTANCE_MM,
  formatDistanceLabel
} from '@/lib/eye-test/constants';
import { createEyeState, evaluateTrialAnswer } from '@/lib/eye-test/testEngine';
import { getDefaultPixelsPerMm } from '@/lib/eye-test/calibration';
import {
  evaluateScreeningReport,
  buildInternalStaffSummary
} from '@/lib/eye-test/scoring';
import { trackEvent } from '@/lib/gtag';

import EyeTestProgress from './EyeTestProgress';
import EyeTestWelcome from './EyeTestWelcome';
import EyeTestInstructions from './EyeTestInstructions';
import ScreenCalibration from './ScreenCalibration';
import EyeSelection from './EyeSelection';
import VisualAcuityTest from './VisualAcuityTest';
import ContrastVisionTest from './ContrastVisionTest';
import AstigmatismIntro from './AstigmatismIntro';
import AstigmatismTest from './AstigmatismTest';
import ColorBlindnessTest from './ColorBlindnessTest';
import OptionalLeadGate from './OptionalLeadGate';
import EyeTestCompletion from './EyeTestCompletion';

export default function EyeTestModal({
  isOpen,
  onClose,
  onOpenPreBook
}) {
  const [mounted, setMounted] = useState(false);
  const [step, setStep] = useState(EYE_TEST_STEPS.WELCOME);
  const [pixelsPerMm, setPixelsPerMm] = useState(() => getDefaultPixelsPerMm());
  const [viewingDistanceMm, setViewingDistanceMm] = useState(NEAR_VIEWING_DISTANCE_MM);
  const [isCalibrated, setIsCalibrated] = useState(false);
  const [rightEyeState, setRightEyeState] = useState(() => createEyeState());
  const [leftEyeState, setLeftEyeState] = useState(() => createEyeState());
  const [contrastResult, setContrastResult] = useState(null);
  const [astigmatismRightResult, setAstigmatismRightResult] = useState(null);
  const [astigmatismLeftResult, setAstigmatismLeftResult] = useState(null);
  const [colorResult, setColorResult] = useState(null);
  const [leadData, setLeadData] = useState(null);
  const [showExitConfirm, setShowExitConfirm] = useState(false);

  const modalRef = useRef(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Initialize or reset when modal opens
  useEffect(() => {
    if (isOpen) {
      setStep(EYE_TEST_STEPS.WELCOME);
      setIsCalibrated(false);
      setViewingDistanceMm(NEAR_VIEWING_DISTANCE_MM);
      setPixelsPerMm(getDefaultPixelsPerMm());
      setRightEyeState(createEyeState());
      setLeftEyeState(createEyeState());
      setContrastResult(null);
      setAstigmatismRightResult(null);
      setAstigmatismLeftResult(null);
      setColorResult(null);
      setLeadData(null);
      setShowExitConfirm(false);

      document.body.style.overflow = 'hidden';

      trackEvent('eye_test_opened', {
        event_category: 'Vision Screening',
        event_label: 'Modal Opened'
      });
    } else {
      document.body.style.overflow = '';
    }

    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  const requestClose = useCallback(() => {
    if (
      step > EYE_TEST_STEPS.WELCOME &&
      step < EYE_TEST_STEPS.COMPLETION
    ) {
      setShowExitConfirm(true);
    } else {
      onClose();
    }
  }, [step, onClose]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) {
        if (showExitConfirm) {
          setShowExitConfirm(false);
        } else {
          requestClose();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, showExitConfirm, requestClose]);

  const handleStart = () => {
    trackEvent('eye_test_started', {
      event_category: 'Vision Screening',
      event_label: 'Instructions Reached'
    });
    setStep(EYE_TEST_STEPS.INSTRUCTIONS);
  };

  const handleInstructionsContinue = () => {
    trackEvent('eye_test_instructions_completed', {
      event_category: 'Vision Screening',
      event_label: 'Instructions Accepted'
    });
    setStep(EYE_TEST_STEPS.CALIBRATION);
  };

  const handleCalibrationComplete = (calResult) => {
    const resolvedPpm = calResult?.pixelsPerMm || pixelsPerMm;
    const resolvedDist = calResult?.viewingDistanceMm || viewingDistanceMm;
    const dpr = typeof window !== 'undefined' ? window.devicePixelRatio || 1 : 1;

    setPixelsPerMm(resolvedPpm);
    setViewingDistanceMm(resolvedDist);
    setIsCalibrated(Boolean(calResult?.isCalibrated));
    setRightEyeState(createEyeState({ distanceMm: resolvedDist, pixelsPerMm: resolvedPpm, devicePixelRatio: dpr }));
    setLeftEyeState(createEyeState({ distanceMm: resolvedDist, pixelsPerMm: resolvedPpm, devicePixelRatio: dpr }));
    setStep(EYE_TEST_STEPS.PREPARE_RIGHT);
  };

  const handleStartRightTest = () => {
    setStep(EYE_TEST_STEPS.TEST_RIGHT);
  };

  const handleRightAnswer = (chosenDirection) => {
    const displayConfig = {
      distanceMm: viewingDistanceMm,
      pixelsPerMm,
      devicePixelRatio: typeof window !== 'undefined' ? window.devicePixelRatio || 1 : 1
    };
    const updated = evaluateTrialAnswer(rightEyeState, chosenDirection, displayConfig);
    setRightEyeState(updated);
    if (updated.isComplete) {
      setTimeout(() => {
        setStep(EYE_TEST_STEPS.PREPARE_LEFT);
      }, 250);
    }
  };

  const handleStartLeftTest = () => {
    setStep(EYE_TEST_STEPS.TEST_LEFT);
  };

  const handleLeftAnswer = (chosenDirection) => {
    const displayConfig = {
      distanceMm: viewingDistanceMm,
      pixelsPerMm,
      devicePixelRatio: typeof window !== 'undefined' ? window.devicePixelRatio || 1 : 1
    };
    const updated = evaluateTrialAnswer(leftEyeState, chosenDirection, displayConfig);
    setLeftEyeState(updated);
    if (updated.isComplete) {
      setTimeout(() => {
        setStep(EYE_TEST_STEPS.CONTRAST_TEST);
      }, 250);
    }
  };

  const handleContrastComplete = (result) => {
    setContrastResult(result);
    setTimeout(() => {
      setStep(EYE_TEST_STEPS.ASTIGMATISM_INTRO);
    }, 250);
  };

  const handleAstigmatismProceed = () => {
    setStep(EYE_TEST_STEPS.ASTIGMATISM_RIGHT);
  };

  const handleAstigmatismRightComplete = (result) => {
    setAstigmatismRightResult(result);
    setStep(EYE_TEST_STEPS.ASTIGMATISM_LEFT);
  };

  const handleAstigmatismLeftComplete = (result) => {
    setAstigmatismLeftResult(result);
    setStep(EYE_TEST_STEPS.COLOR_BLINDNESS_TEST);
  };

  const handleColorBlindnessComplete = (result) => {
    setColorResult(result);
    setTimeout(() => {
      setStep(EYE_TEST_STEPS.OPTIONAL_LEAD);
    }, 250);
  };

  const handleLeadContinue = (lead) => {
    setLeadData(lead);
    trackEvent('eye_test_completed', {
      event_category: 'Vision Screening',
      event_label: 'All Tests Completed'
    });
    setStep(EYE_TEST_STEPS.COMPLETION);
  };

  const handleRetake = () => {
    setStep(EYE_TEST_STEPS.WELCOME);
    setIsCalibrated(false);
    setViewingDistanceMm(NEAR_VIEWING_DISTANCE_MM);
    setRightEyeState(createEyeState());
    setLeftEyeState(createEyeState());
    setContrastResult(null);
    setAstigmatismRightResult(null);
    setAstigmatismLeftResult(null);
    setColorResult(null);
    setLeadData(null);
  };

  const handleRetakeAtDistance = (newDistanceMm) => {
    const dpr = typeof window !== 'undefined' ? window.devicePixelRatio || 1 : 1;
    setViewingDistanceMm(newDistanceMm);
    setRightEyeState(createEyeState({ distanceMm: newDistanceMm, pixelsPerMm, devicePixelRatio: dpr }));
    setLeftEyeState(createEyeState({ distanceMm: newDistanceMm, pixelsPerMm, devicePixelRatio: dpr }));
    setContrastResult(null);
    setAstigmatismRightResult(null);
    setAstigmatismLeftResult(null);
    setColorResult(null);
    setLeadData(null);
    setStep(EYE_TEST_STEPS.PREPARE_RIGHT);
  };

  if (!isOpen || !mounted) return null;

  const currentReport = evaluateScreeningReport({
    rightEyeResult: rightEyeState,
    leftEyeResult: leftEyeState,
    astigmatismRightResult,
    astigmatismLeftResult,
    contrastResult,
    colorResult
  });

  const internalSummary = buildInternalStaffSummary({
    isCalibrated,
    viewingDistanceLabel: formatDistanceLabel(viewingDistanceMm),
    rightEyeResult: rightEyeState,
    leftEyeResult: leftEyeState,
    astigmatismRightResult,
    astigmatismLeftResult,
    contrastResult,
    colorResult,
    report: currentReport
  });

  const modalContent = (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="eye-test-modal-title"
      className="fixed inset-0 z-[9999] flex items-center justify-center p-2 sm:p-4 md:p-6 overflow-y-auto"
    >
      {/* Dimmed Blurred Backdrop */}
      <div
        className="fixed inset-0 bg-[#0A1E3F]/75 backdrop-blur-sm transition-opacity duration-200"
        onClick={requestClose}
        aria-hidden="true"
      />

      {/* Main Themed Modal Window */}
      <div
        ref={modalRef}
        className="relative w-full max-w-2xl sm:max-w-3xl bg-white text-slate-900 rounded-3xl sm:rounded-[2rem] border border-[#DFBF64]/50 shadow-2xl overflow-hidden z-10 flex flex-col max-h-[96vh] sm:max-h-[94vh] my-auto"
      >
        {/* Modal Top Header Bar */}
        <div className="px-4 sm:px-6 py-2.5 sm:py-3 border-b border-slate-200 flex items-center justify-between bg-gradient-to-r from-[#FDF9EE] via-white to-[#F8FAFC] shrink-0">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#C59B27] shadow-xs" />
            <h2 id="eye-test-modal-title" className="text-xs sm:text-sm font-bold text-[#0A1E3F] tracking-tight font-heading">
              Nirvaya Eyecare Centre • Near Vision Check
            </h2>
          </div>

          <button
            type="button"
            onClick={requestClose}
            aria-label="Close Vision Screening"
            className="w-8 h-8 rounded-full bg-slate-100 hover:bg-[#0A1E3F] border border-slate-200 text-[#0A1E3F] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Progress Stepper Bar (visible once started) */}
        {step > EYE_TEST_STEPS.WELCOME && (
          <EyeTestProgress currentStep={step} />
        )}

        {/* Scrollable Modal Body */}
        <div className="flex-1 overflow-y-auto bg-white">
          {step === EYE_TEST_STEPS.WELCOME && (
            <EyeTestWelcome onStart={handleStart} />
          )}

          {step === EYE_TEST_STEPS.INSTRUCTIONS && (
            <EyeTestInstructions
              onContinue={handleInstructionsContinue}
              onBack={() => setStep(EYE_TEST_STEPS.WELCOME)}
            />
          )}

          {step === EYE_TEST_STEPS.CALIBRATION && (
            <ScreenCalibration
              initialDistanceMm={viewingDistanceMm}
              onComplete={handleCalibrationComplete}
              onBack={() => setStep(EYE_TEST_STEPS.INSTRUCTIONS)}
            />
          )}

          {step === EYE_TEST_STEPS.PREPARE_RIGHT && (
            <EyeSelection
              currentEye="RIGHT"
              viewingDistanceMm={viewingDistanceMm}
              onStartTest={handleStartRightTest}
            />
          )}

          {step === EYE_TEST_STEPS.TEST_RIGHT && (
            <VisualAcuityTest
              currentEye="RIGHT"
              eyeState={rightEyeState}
              pixelsPerMm={pixelsPerMm}
              viewingDistanceMm={viewingDistanceMm}
              isCalibrated={isCalibrated}
              onAnswer={handleRightAnswer}
            />
          )}

          {step === EYE_TEST_STEPS.PREPARE_LEFT && (
            <EyeSelection
              currentEye="LEFT"
              viewingDistanceMm={viewingDistanceMm}
              onStartTest={handleStartLeftTest}
            />
          )}

          {step === EYE_TEST_STEPS.TEST_LEFT && (
            <VisualAcuityTest
              currentEye="LEFT"
              eyeState={leftEyeState}
              pixelsPerMm={pixelsPerMm}
              viewingDistanceMm={viewingDistanceMm}
              isCalibrated={isCalibrated}
              onAnswer={handleLeftAnswer}
            />
          )}

          {step === EYE_TEST_STEPS.CONTRAST_TEST && (
            <ContrastVisionTest
              pixelsPerMm={pixelsPerMm}
              viewingDistanceMm={viewingDistanceMm}
              isCalibrated={isCalibrated}
              onComplete={handleContrastComplete}
            />
          )}

          {step === EYE_TEST_STEPS.ASTIGMATISM_INTRO && (
            <AstigmatismIntro
              viewingDistanceMm={viewingDistanceMm}
              onProceed={handleAstigmatismProceed}
            />
          )}

          {step === EYE_TEST_STEPS.ASTIGMATISM_RIGHT && (
            <AstigmatismTest
              key="astig-right"
              currentEye="RIGHT"
              viewingDistanceMm={viewingDistanceMm}
              onComplete={handleAstigmatismRightComplete}
            />
          )}

          {step === EYE_TEST_STEPS.ASTIGMATISM_LEFT && (
            <AstigmatismTest
              key="astig-left"
              currentEye="LEFT"
              viewingDistanceMm={viewingDistanceMm}
              onComplete={handleAstigmatismLeftComplete}
            />
          )}

          {step === EYE_TEST_STEPS.COLOR_BLINDNESS_TEST && (
            <ColorBlindnessTest
              viewingDistanceMm={viewingDistanceMm}
              onComplete={handleColorBlindnessComplete}
            />
          )}

          {step === EYE_TEST_STEPS.OPTIONAL_LEAD && (
            <OptionalLeadGate
              screeningSummary={{
                isCalibrated,
                overallBand: currentReport.overallBand,
                internalSummary
              }}
              onContinue={handleLeadContinue}
            />
          )}

          {step === EYE_TEST_STEPS.COMPLETION && (
            <EyeTestCompletion
              isCalibrated={isCalibrated}
              pixelsPerMm={pixelsPerMm}
              viewingDistanceMm={viewingDistanceMm}
              rightEyeResult={rightEyeState}
              leftEyeResult={leftEyeState}
              contrastResult={contrastResult}
              astigmatismRightResult={astigmatismRightResult}
              astigmatismLeftResult={astigmatismLeftResult}
              colorResult={colorResult}
              leadData={leadData}
              onRetake={handleRetake}
              onRetakeAtDistance={handleRetakeAtDistance}
              onBookAppointment={() => {
                onClose();
                if (onOpenPreBook) {
                  onOpenPreBook();
                } else {
                  window.location.href = '/pre-book';
                }
              }}
              onClose={onClose}
            />
          )}
        </div>

        {/* Accidental Exit Confirmation Prompt */}
        {showExitConfirm && (
          <div className="absolute inset-0 bg-[#0A1E3F]/75 backdrop-blur-xs z-30 flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl p-6 max-w-sm w-full text-center space-y-4 shadow-2xl border border-[#DFBF64]/50 text-slate-900">
              <div className="w-12 h-12 rounded-full bg-amber-50 border border-amber-200 text-amber-600 mx-auto flex items-center justify-center">
                <AlertTriangle className="w-6 h-6" />
              </div>
              <div className="space-y-1">
                <h4 className="font-heading text-lg font-bold text-[#0A1E3F]">
                  Exit Vision Screening?
                </h4>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Your current screening progress will be reset. Are you sure you want to exit?
                </p>
              </div>

              <div className="flex items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => setShowExitConfirm(false)}
                  className="flex-1 py-2.5 px-4 rounded-xl bg-white border border-slate-300 hover:bg-slate-50 text-[#0A1E3F] font-bold text-xs transition-colors cursor-pointer"
                >
                  Continue Test
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setShowExitConfirm(false);
                    onClose();
                  }}
                  className="flex-1 py-2.5 px-4 rounded-xl bg-[#0A1E3F] hover:bg-[#16325C] text-white font-bold text-xs transition-colors cursor-pointer"
                >
                  Exit Screening
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );

  return createPortal(modalContent, document.body);
}
