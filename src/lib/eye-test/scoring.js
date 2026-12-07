/**
 * Nirvaya Eyecare Centre — Band-Based Vision Screening Interpretation
 * Scores each eye independently on its own clarity and astigmatism checks.
 * Displays plain qualitative bands only (no numeric fractions or point totals).
 */

export const BAND_FINE = 'Seems fine';
export const BAND_SOON = 'Get an eye check soon';
export const BAND_PROMPT = 'See a doctor promptly';

/**
 * Evaluate a single eye strictly on its own Visual Acuity + own Astigmatism check.
 * Never subtracts binocular Contrast or Colour results from an individual eye.
 */
export function evaluateSingleEye({ acuityResult = {}, astigmatismResult = {} }) {
  const acuity = acuityResult?.achievedAcuity;
  const reachedDisplayLimit = Boolean(acuityResult?.reachedDisplayLimit && acuity);
  const astigmatismEven = astigmatismResult?.isUniform !== false;

  if (!acuity) {
    return {
      band: BAND_SOON,
      status: 'pending',
      reachedDisplayLimit: false,
      summary: 'Screening for this eye was not completed.',
      acuityDetail: 'Not completed',
      astigmatismDetail:
        astigmatismResult?.isUniform === true
          ? 'Lines look even'
          : astigmatismResult?.isUniform === false
          ? 'Some lines look darker'
          : 'Not checked'
    };
  }

  const denominator = acuity.denominator; // e.g., 200 (6/60) .. 20 (6/6) .. 12.5 (6/4), or null (< 6/60)

  let acuityStatus = 'fine';
  if (!reachedDisplayLimit) {
    if (denominator === null || denominator >= 200) {
      acuityStatus = 'prompt';
    } else if (denominator > 30) {
      acuityStatus = 'soon';
    }
  }

  let overallBand = BAND_FINE;
  let status = 'fine';

  if (acuityStatus === 'prompt') {
    overallBand = BAND_PROMPT;
    status = 'prompt';
  } else if (acuityStatus === 'soon' || !astigmatismEven) {
    overallBand = BAND_SOON;
    status = 'soon';
  }

  const astigmatismDetail = !astigmatismEven ? 'Some lines look darker' : 'Lines look even';

  let acuityDetail = 'Cleared fine detail checks';
  if (reachedDisplayLimit) {
    acuityDetail = 'Cleared every detail level testable on this screen';
  } else if (acuityStatus === 'prompt') {
    acuityDetail = 'Significant blur noted on clarity check';
  } else if (acuityStatus === 'soon') {
    acuityDetail = 'Mild or moderate blur noted on clarity check';
  }

  let summary = 'Clarity and astigmatism checks look consistent on this screen.';
  if (reachedDisplayLimit && astigmatismEven) {
    summary =
      'Passed all clarity levels testable on this screen, and lines look even on the astigmatism dial.';
  } else if (status === 'prompt') {
    summary =
      'Noticeable blur was seen during the clarity check. Please arrange an in-clinic eye examination promptly.';
  } else if (status === 'soon') {
    if (acuityStatus === 'soon' && !astigmatismEven) {
      summary =
        'Both mild clarity reduction and uneven astigmatism lines were noted. An eye check is advised.';
    } else if (!astigmatismEven) {
      summary =
        'Some lines looked darker on the astigmatism dial for this eye. A refraction check is recommended.';
    } else {
      summary =
        'Reduced near or screen clarity was noted for this eye. An eye check with updated glasses evaluation is advised.';
    }
  }

  return {
    band: overallBand,
    status,
    reachedDisplayLimit,
    summary,
    acuityDetail,
    astigmatismDetail
  };
}

/**
 * Evaluate Contrast Vision independently (both eyes open, multiple trials per contrast level).
 */
export function interpretContrastResult(contrastResult = {}) {
  const passedLevels = contrastResult?.passedLevels ?? 0;
  const totalLevels = contrastResult?.totalLevels ?? 5;
  const completedAllOrMost = passedLevels >= Math.max(1, totalLevels - 1);

  if (completedAllOrMost) {
    return {
      band: BAND_FINE,
      status: 'fine',
      summary:
        'Distinguished subtle gray shades well across repeated trials.'
    };
  }

  return {
    band: BAND_SOON,
    status: 'soon',
    summary:
      'Had difficulty separating faint gray openings. Contrast can be affected by dry eyes, screen glare, or early lens changes.'
  };
}

/**
 * Evaluate Astigmatism check using non-diagnostic wording.
 */
export function interpretAstigmatismResult(isUniform = true) {
  if (isUniform) {
    return {
      band: BAND_FINE,
      status: 'fine',
      label: 'Lines look even',
      summary: 'Radiating lines appeared evenly dark and sharp for this eye.'
    };
  }
  return {
    band: BAND_SOON,
    status: 'soon',
    label: 'Some lines look darker',
    summary: 'Some radiating lines looked darker or thicker than others, which can suggest astigmatism.'
  };
}

/**
 * Evaluate Colour Vision rough check (3-plate check starting with "12" demo).
 */
export function interpretColorVisionResult(colorResult = {}) {
  const testPlatesCorrect =
    typeof colorResult?.testPlatesCorrect === 'number'
      ? colorResult.testPlatesCorrect
      : colorResult?.colorScore ?? 0;
  const testPlatesTotal =
    typeof colorResult?.testPlatesTotal === 'number'
      ? colorResult.testPlatesTotal
      : colorResult?.totalPlates ?? 2;

  const passed = testPlatesTotal > 0 && testPlatesCorrect >= testPlatesTotal;

  if (passed) {
    return {
      band: BAND_FINE,
      status: 'fine',
      summary:
        'Passed this 3-plate rough colour check. Because this is a rough screen, visit a clinic if you need formal colour vision testing.'
    };
  }

  return {
    band: BAND_SOON,
    status: 'soon',
    summary:
      'One or more colour vision plates were hard to distinguish on this rough check. An in-clinic colour vision evaluation is advised.'
  };
}

/**
 * Produce the complete independent band-based screening report.
 */
export function evaluateScreeningReport({
  rightEyeResult = {},
  leftEyeResult = {},
  astigmatismRightResult = {},
  astigmatismLeftResult = {},
  contrastResult = {},
  colorResult = {}
}) {
  const rightEye = evaluateSingleEye({
    acuityResult: rightEyeResult,
    astigmatismResult: astigmatismRightResult
  });
  const leftEye = evaluateSingleEye({
    acuityResult: leftEyeResult,
    astigmatismResult: astigmatismLeftResult
  });
  const contrast = interpretContrastResult(contrastResult);
  const color = interpretColorVisionResult(colorResult);

  const hasPrompt = rightEye.status === 'prompt' || leftEye.status === 'prompt';
  const hasSoon =
    rightEye.status === 'soon' ||
    leftEye.status === 'soon' ||
    contrast.status === 'soon' ||
    color.status === 'soon';

  let overallBand = BAND_FINE;
  let overallStatus = 'fine';

  if (hasPrompt) {
    overallBand = BAND_PROMPT;
    overallStatus = 'prompt';
  } else if (hasSoon) {
    overallBand = BAND_SOON;
    overallStatus = 'soon';
  }

  const hasDisplayLimit = Boolean(
    rightEye.reachedDisplayLimit || leftEye.reachedDisplayLimit
  );

  const flaggedAreas = [];
  if (rightEye.status !== 'fine') flaggedAreas.push(`Right eye (${rightEye.band})`);
  if (leftEye.status !== 'fine') flaggedAreas.push(`Left eye (${leftEye.band})`);
  if (contrast.status !== 'fine') flaggedAreas.push(`Contrast (${contrast.band})`);
  if (color.status !== 'fine') flaggedAreas.push(`Colour rough check (${color.band})`);

  return {
    overallBand,
    overallStatus,
    hasDisplayLimit,
    flaggedSummary: flaggedAreas.length > 0 ? flaggedAreas.join(' • ') : null,
    rightEye,
    leftEye,
    contrast,
    color
  };
}

/**
 * Internal clinical summary (Indian 6/6 notation) for front-desk staff records only.
 * Not rendered to patients on user-facing results screens.
 */
export function buildInternalStaffSummary({
  isCalibrated,
  viewingDistanceLabel,
  rightEyeResult = {},
  leftEyeResult = {},
  astigmatismRightResult = {},
  astigmatismLeftResult = {},
  contrastResult = {},
  colorResult = {},
  report
}) {
  const calNote = isCalibrated
    ? `Card Calibrated @ ${viewingDistanceLabel}`
    : 'Uncalibrated / Not Reliable';
  const r66 = rightEyeResult?.achievedAcuity?.snellenMetric || 'N/A';
  const l66 = leftEyeResult?.achievedAcuity?.snellenMetric || 'N/A';
  const rLim = rightEyeResult?.reachedDisplayLimit ? ' (display limit)' : '';
  const lLim = leftEyeResult?.reachedDisplayLimit ? ' (display limit)' : '';
  const rAstig = astigmatismRightResult?.isUniform ? 'even' : 'darker lines';
  const lAstig = astigmatismLeftResult?.isUniform ? 'even' : 'darker lines';

  return `Vision Screen [${calNote}] Overall: ${report?.overallBand || 'Completed'} | R: ${r66}${rLim}, Astig: ${rAstig} | L: ${l66}${lLim}, Astig: ${lAstig} | Contrast: ${contrastResult?.passedLevels ?? 0}/${contrastResult?.totalLevels ?? 5} | Colour rough check: ${colorResult?.testPlatesCorrect ?? 0}/${colorResult?.testPlatesTotal ?? 2}`;
}
