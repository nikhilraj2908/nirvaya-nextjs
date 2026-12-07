/**
 * Nirvaya Eyecare Centre — Vision Screening Adaptive Trial Engine
 * 5 trials per level, random opening direction (no direction >2x in a row),
 * pass threshold >= 4/5, stops after first failed level OR when the next
 * finer level is not testable on the display (gap < 2 device pixels).
 */

import {
  DIRECTIONS,
  ACUITY_LEVELS,
  TRIALS_PER_LEVEL,
  PASS_THRESHOLD,
  NEAR_VIEWING_DISTANCE_MM
} from './constants.js';
import { getLevelRenderability } from './calibration.js';

const ALL_DIRECTIONS = [DIRECTIONS.UP, DIRECTIONS.RIGHT, DIRECTIONS.DOWN, DIRECTIONS.LEFT];

/**
 * Generate a random direction (UP/RIGHT/DOWN/LEFT) ensuring no direction
 * repeats more than twice in a row.
 */
export function generateRandomDirection(recentOrPrev = []) {
  const recent = Array.isArray(recentOrPrev)
    ? recentOrPrev
    : recentOrPrev
    ? [recentOrPrev]
    : [];

  let choices = ALL_DIRECTIONS;
  const len = recent.length;
  if (len >= 2 && recent[len - 1] === recent[len - 2]) {
    choices = ALL_DIRECTIONS.filter((d) => d !== recent[len - 1]);
  }

  const index = Math.floor(Math.random() * choices.length);
  return choices[index];
}

/**
 * Initialize a clean screening state for one eye.
 */
export function createEyeState(displayConfig = {}) {
  const firstDirection = generateRandomDirection([]);
  const distanceMm = displayConfig.distanceMm || NEAR_VIEWING_DISTANCE_MM;
  const pixelsPerMm = displayConfig.pixelsPerMm || 3.78;
  const renderability = getLevelRenderability(
    ACUITY_LEVELS,
    distanceMm,
    pixelsPerMm,
    displayConfig.devicePixelRatio
  );

  return {
    levelIndex: 0,
    trialIndex: 0,
    currentLevel: ACUITY_LEVELS[0],
    currentDirection: firstDirection,
    directionHistory: [firstDirection],
    trialsInCurrentLevel: [],
    levelCorrectCount: 0,
    isComplete: false,
    reachedDisplayLimit: false,
    untestableLevels: renderability.filter((l) => !l.testable).map((l) => l.id),
    viewingDistanceMm: distanceMm,
    achievedAcuity: null,
    history: []
  };
}

/**
 * Process a user's trial choice ('UP' | 'RIGHT' | 'DOWN' | 'LEFT' | 'CANT_SEE').
 * Level passes when >= 4 of 5 trials are correct; unrenderable levels are never
 * presented or counted as passed trials.
 */
export function evaluateTrialAnswer(currentState, userChoice, displayConfig = {}) {
  if (currentState.isComplete) return currentState;

  const distanceMm =
    displayConfig.distanceMm || currentState.viewingDistanceMm || NEAR_VIEWING_DISTANCE_MM;
  const pixelsPerMm = displayConfig.pixelsPerMm || 3.78;
  const renderability = getLevelRenderability(
    ACUITY_LEVELS,
    distanceMm,
    pixelsPerMm,
    displayConfig.devicePixelRatio
  );
  const untestableLevels = renderability.filter((l) => !l.testable).map((l) => l.id);

  // Guard: never count an unrenderable level as a passed trial
  const currentRenderInfo = renderability[currentState.levelIndex];
  if (currentRenderInfo && !currentRenderInfo.testable) {
    const previouslyPassed = currentState.achievedAcuity || null;
    return {
      ...currentState,
      isComplete: true,
      reachedDisplayLimit: Boolean(previouslyPassed),
      untestableLevels,
      viewingDistanceMm: distanceMm,
      achievedAcuity: previouslyPassed
    };
  }

  const isCorrect = userChoice === currentState.currentDirection;
  const currentLevel = ACUITY_LEVELS[currentState.levelIndex];

  const trialRecord = {
    levelIndex: currentState.levelIndex,
    levelId: currentLevel.id,
    target: currentState.currentDirection,
    selected: userChoice,
    isCorrect
  };

  const updatedTrials = [...currentState.trialsInCurrentLevel, trialRecord];
  const updatedHistory = [...currentState.history, trialRecord];
  const newCorrectCount = currentState.levelCorrectCount + (isCorrect ? 1 : 0);
  const nextTrialIndex = currentState.trialIndex + 1;
  const existingDirs = currentState.directionHistory || [currentState.currentDirection];

  if (nextTrialIndex >= TRIALS_PER_LEVEL) {
    const passed = newCorrectCount >= PASS_THRESHOLD;

    if (passed) {
      const isLastLevel = currentState.levelIndex >= ACUITY_LEVELS.length - 1;
      const nextLevelIndex = currentState.levelIndex + 1;
      const nextRenderInfo = !isLastLevel ? renderability[nextLevelIndex] : null;
      const nextIsTestable = Boolean(nextRenderInfo && nextRenderInfo.testable);

      // Stop cleanly if we completed the finest level OR next level is "not testable on this screen"
      if (isLastLevel || !nextIsTestable) {
        return {
          ...currentState,
          trialsInCurrentLevel: updatedTrials,
          levelCorrectCount: newCorrectCount,
          history: updatedHistory,
          isComplete: true,
          reachedDisplayLimit: !isLastLevel && !nextIsTestable,
          untestableLevels,
          viewingDistanceMm: distanceMm,
          achievedAcuity: currentLevel
        };
      }

      const nextLevel = ACUITY_LEVELS[nextLevelIndex];
      const nextDirection = generateRandomDirection(existingDirs);

      return {
        ...currentState,
        levelIndex: nextLevelIndex,
        trialIndex: 0,
        currentLevel: nextLevel,
        currentDirection: nextDirection,
        directionHistory: [...existingDirs, nextDirection],
        trialsInCurrentLevel: [],
        levelCorrectCount: 0,
        untestableLevels,
        viewingDistanceMm: distanceMm,
        achievedAcuity: currentLevel,
        history: updatedHistory
      };
    }

    // Failed this level: stop and record the last passed level (or < 6/90 if failed level 1)
    const achieved =
      currentState.levelIndex > 0
        ? ACUITY_LEVELS[currentState.levelIndex - 1]
        : {
            id: '< 6/90',
            denominator: null,
            snellenMetric: '< 6/90',
            label: 'Below 6/90 baseline'
          };

    return {
      ...currentState,
      trialsInCurrentLevel: updatedTrials,
      levelCorrectCount: newCorrectCount,
      history: updatedHistory,
      isComplete: true,
      reachedDisplayLimit: false,
      untestableLevels,
      viewingDistanceMm: distanceMm,
      achievedAcuity: achieved
    };
  }

  const nextDirection = generateRandomDirection(existingDirs);

  return {
    ...currentState,
    trialIndex: nextTrialIndex,
    currentDirection: nextDirection,
    directionHistory: [...existingDirs, nextDirection],
    trialsInCurrentLevel: updatedTrials,
    levelCorrectCount: newCorrectCount,
    untestableLevels,
    viewingDistanceMm: distanceMm,
    history: updatedHistory
  };
}
