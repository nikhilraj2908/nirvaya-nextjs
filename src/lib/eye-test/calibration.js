/**
 * Nirvaya Eyecare Centre — Screen Calibration & Physical Optotype Sizing Math
 * Uses ISO/IEC 7810 ID-1 credit card width (85.60 mm) and near-vision distance (400 mm).
 */

import { PHYSICAL_CARD_MM, NEAR_VIEWING_DISTANCE_MM } from './constants.js';

export const MIN_GAP_DEVICE_PX = 2;
export const MIN_HEIGHT_CSS_PX = 5;

/**
 * Calculate pixels-per-millimeter (PPM) from measured card width in CSS pixels.
 * Standard credit/debit card width is precisely 85.60 mm.
 */
export function calculatePixelsPerMm(cardWidthPx) {
  if (!cardWidthPx || cardWidthPx <= 0) return getDefaultPixelsPerMm();
  return cardWidthPx / PHYSICAL_CARD_MM.width;
}

/**
 * Uncalibrated fallback pixels-per-millimeter (standard 96 DPI = 3.78 px/mm).
 * Used ONLY when a user explicitly skips physical card calibration (results marked unreliable).
 */
export function getDefaultPixelsPerMm() {
  if (typeof window === 'undefined') return 3.78;
  const isMobile = window.innerWidth < 768;
  if (isMobile) {
    const dpr = window.devicePixelRatio || 1;
    return Math.min(7.5, Math.max(4.5, 3.8 * Math.sqrt(dpr)));
  }
  return 3.78;
}

/**
 * Compute exact real-world Landolt C height in millimeters.
 * Formula: height (mm) = d * tan((N / 20) * 5 arcminutes)
 * Opening / gap width = 1/5 of height.
 *
 * @param {number} acuityDenominator - Snellen denominator N in 20/N (e.g. 200, 100, ..., 20, 16, 12.5)
 * @param {number} distanceMm - Viewing distance in mm (fixed 400 mm = 40 cm for Near Vision Check)
 * @returns {number} Physical height in millimeters
 */
export function calculateOptotypeHeightMm(
  acuityDenominator,
  distanceMm = NEAR_VIEWING_DISTANCE_MM
) {
  const arcMinutes = (acuityDenominator / 20) * 5;
  const thetaRad = (arcMinutes / 60) * (Math.PI / 180);
  return distanceMm * Math.tan(thetaRad);
}

/**
 * Compute Landolt C total height in CSS pixels using calibrated pixelsPerMm.
 * Preserves true physical proportions across acuity levels without an artificial pixel floor.
 *
 * @param {number} acuityDenominator - Snellen denominator N in 20/N
 * @param {number} distanceMm - Viewing distance in mm (default 400 mm)
 * @param {number} pixelsPerMm - Measured px/mm from card calibration
 * @returns {number} Height in CSS pixels
 */
export function calculateOptotypeHeightPx(
  acuityDenominator,
  distanceMm = NEAR_VIEWING_DISTANCE_MM,
  pixelsPerMm = 3.78
) {
  const heightMm = calculateOptotypeHeightMm(acuityDenominator, distanceMm);
  return Math.round(heightMm * pixelsPerMm * 100) / 100;
}

/**
 * Determine whether an acuity level's 1/5 Landolt C gap can still be physically
 * resolved by the display's pixel grid rather than collapsing into a solid dot.
 */
export function isAcuityLevelResolvable(
  acuityDenominator,
  distanceMm = NEAR_VIEWING_DISTANCE_MM,
  pixelsPerMm = 3.78,
  devicePixelRatio
) {
  const dpr =
    typeof devicePixelRatio === 'number' && devicePixelRatio > 0
      ? devicePixelRatio
      : typeof window !== 'undefined'
      ? window.devicePixelRatio || 1
      : 1;

  const heightCssPx = calculateOptotypeHeightPx(
    acuityDenominator,
    distanceMm,
    pixelsPerMm
  );
  const gapDevicePx = (heightCssPx / 5) * dpr;

  return heightCssPx >= MIN_HEIGHT_CSS_PX && gapDevicePx >= MIN_GAP_DEVICE_PX;
}

/**
 * Return the highest 0-based acuity level index resolvable on the current screen.
 * Always guarantees at least index 0 (20/200) so the screening can start.
 */
export function getMaxResolvableLevelIndex(
  levels = [],
  distanceMm = NEAR_VIEWING_DISTANCE_MM,
  pixelsPerMm = 3.78,
  devicePixelRatio
) {
  let maxIdx = 0;
  for (let i = 0; i < levels.length; i++) {
    if (
      isAcuityLevelResolvable(
        levels[i].denominator,
        distanceMm,
        pixelsPerMm,
        devicePixelRatio
      )
    ) {
      maxIdx = i;
    } else {
      break;
    }
  }
  return maxIdx;
}

/**
 * Evaluate physical renderability for every acuity level at a given viewing distance and PPM.
 * Levels with a Landolt C opening gap < 2 device pixels cannot be reliably rendered
 * and are explicitly flagged as "not testable on this screen".
 */
export function getLevelRenderability(
  levels = [],
  distanceMm = NEAR_VIEWING_DISTANCE_MM,
  pixelsPerMm = 3.78,
  devicePixelRatio
) {
  const dpr =
    typeof devicePixelRatio === 'number' && devicePixelRatio > 0
      ? devicePixelRatio
      : typeof window !== 'undefined'
      ? window.devicePixelRatio || 1
      : 1;

  return levels.map((lvl) => {
    const heightMm = calculateOptotypeHeightMm(lvl.denominator, distanceMm);
    const heightCssPx = calculateOptotypeHeightPx(lvl.denominator, distanceMm, pixelsPerMm);
    const gapDevicePx = (heightCssPx / 5) * dpr;
    const testable = heightCssPx >= MIN_HEIGHT_CSS_PX && gapDevicePx >= MIN_GAP_DEVICE_PX;

    return {
      ...lvl,
      heightMm,
      heightCssPx,
      gapDevicePx: Math.round(gapDevicePx * 100) / 100,
      testable,
      statusText: testable ? 'Testable' : 'Not testable on this screen'
    };
  });
}
