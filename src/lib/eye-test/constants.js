/**
 * Nirvaya Eyecare Centre — Online Vision Screening Constants & Protocol Definitions
 * Based on ISO 8596 Landolt C optotype angular sizing and Indian 6/6 acuity equivalents.
 *
 * IMPORTANT MEDICAL DISCLAIMER:
 * This is a screening tool, not a medical diagnosis.
 */

export const EYE_TEST_STEPS = {
  WELCOME: 0,
  INSTRUCTIONS: 1,
  CALIBRATION: 2,
  PREPARE_RIGHT: 3,
  TEST_RIGHT: 4,
  PREPARE_LEFT: 5,
  TEST_LEFT: 6,
  CONTRAST_TEST: 7,
  ASTIGMATISM_INTRO: 8,
  ASTIGMATISM_RIGHT: 9,
  ASTIGMATISM_LEFT: 10,
  COLOR_BLINDNESS_TEST: 11,
  OPTIONAL_LEAD: 12,
  COMPLETION: 13
};

export const STEP_NAMES = [
  'Welcome',
  'Instructions',
  'Calibration',
  'Right eye setup',
  'Right eye clarity',
  'Left eye setup',
  'Left eye clarity',
  'Contrast check',
  'Astigmatism guide',
  'Right eye astigmatism',
  'Left eye astigmatism',
  'Colour vision',
  'Save & consent',
  'Result'
];

export const DIRECTIONS = {
  UP: 'UP',
  RIGHT: 'RIGHT',
  DOWN: 'DOWN',
  LEFT: 'LEFT'
};

export const DIRECTION_CONFIG = {
  UP: { label: 'Up', degree: 270, arrow: '↑', key: 'ArrowUp' },
  RIGHT: { label: 'Right', degree: 0, arrow: '→', key: 'ArrowRight' },
  DOWN: { label: 'Down', degree: 90, arrow: '↓', key: 'ArrowDown' },
  LEFT: { label: 'Left', degree: 180, arrow: '←', key: 'ArrowLeft' }
};

// Standard Credit Card physical dimension (ISO/IEC 7810 ID-1)
export const PHYSICAL_CARD_MM = {
  width: 85.60,
  height: 53.98,
  aspectRatio: 85.60 / 53.98
};

// Default 40 cm near viewing distance, with extended distance options for finer levels
export const NEAR_VIEWING_DISTANCE_MM = 400;

export const VIEWING_DISTANCE_OPTIONS = [
  { id: '40cm', mm: 400, label: '40 cm', note: 'Near check' },
  { id: '1m', mm: 1000, label: '1 m', note: 'Finer levels' },
  { id: '1.5m', mm: 1500, label: '1.5 m', note: 'Detailed range' },
  { id: '2m', mm: 2000, label: '2 m', note: 'Finest levels' }
];

export function formatDistanceLabel(distanceMm = NEAR_VIEWING_DISTANCE_MM) {
  if (distanceMm >= 1000) {
    const meters = distanceMm / 1000;
    return `${Number.isInteger(meters) ? meters : meters.toFixed(1)} m`;
  }
  return `${Math.round(distanceMm / 10)} cm`;
}

export const VIEWING_DISTANCES_MM = {
  mobile: NEAR_VIEWING_DISTANCE_MM,
  tablet: NEAR_VIEWING_DISTANCE_MM,
  desktop: NEAR_VIEWING_DISTANCE_MM
};

// Clinical Landolt C levels in Indian 6/6 notation (angular equivalent 20/N mapped via denominator N)
// Includes fine LogMAR steps (6/90..6/38..6/4) so letter C decreases gradually across screens at 40 cm+.
// Total C height (mm) = d * tan((N / 20) * 5 arcminutes), opening = 1/5 height.
export const ACUITY_LEVELS = [
  { level: 1, id: '6/90', denominator: 300, snellenMetric: '6/90', arcMinutes: 75.0, tier: 'coarse' },
  { level: 2, id: '6/75', denominator: 250, snellenMetric: '6/75', arcMinutes: 62.5, tier: 'coarse' },
  { level: 3, id: '6/60', denominator: 200, snellenMetric: '6/60', arcMinutes: 50.0, tier: 'coarse' },
  { level: 4, id: '6/48', denominator: 160, snellenMetric: '6/48', arcMinutes: 40.0, tier: 'coarse' },
  { level: 5, id: '6/38', denominator: 125, snellenMetric: '6/38', arcMinutes: 31.25, tier: 'coarse' },
  { level: 6, id: '6/30', denominator: 100, snellenMetric: '6/30', arcMinutes: 25.0, tier: 'moderate' },
  { level: 7, id: '6/21', denominator: 70, snellenMetric: '6/21', arcMinutes: 17.5, tier: 'moderate' },
  { level: 8, id: '6/15', denominator: 50, snellenMetric: '6/15', arcMinutes: 12.5, tier: 'moderate' },
  { level: 9, id: '6/12', denominator: 40, snellenMetric: '6/12', arcMinutes: 10.0, tier: 'moderate' },
  { level: 10, id: '6/9', denominator: 30, snellenMetric: '6/9', arcMinutes: 7.5, tier: 'standard' },
  { level: 11, id: '6/7.5', denominator: 25, snellenMetric: '6/7.5', arcMinutes: 6.25, tier: 'standard' },
  { level: 12, id: '6/6', denominator: 20, snellenMetric: '6/6', arcMinutes: 5.0, tier: 'standard' },
  { level: 13, id: '6/5', denominator: 16, snellenMetric: '6/5', arcMinutes: 4.0, tier: 'fine' },
  { level: 14, id: '6/4', denominator: 12.5, snellenMetric: '6/4', arcMinutes: 3.125, tier: 'fine' }
];

export const TRIALS_PER_LEVEL = 5;
export const PASS_THRESHOLD = 4; // At least 4 correct out of 5 to pass a level
export const CANT_SEE_CHOICE = 'CANT_SEE';

// Contrast check: 3 Landolt C trials per contrast level (>= 2/3 passes level; reduces guessing to ~15%)
export const CONTRAST_TRIALS_PER_LEVEL = 3;
export const CONTRAST_PASS_THRESHOLD = 2;

export const CONTRAST_LEVELS = [
  { step: 1, contrastPct: '100%', color: '#000000', label: 'High contrast' },
  { step: 2, contrastPct: '50%', color: '#475569', label: 'Medium-high contrast' },
  { step: 3, contrastPct: '25%', color: '#64748B', label: 'Medium contrast' },
  { step: 4, contrastPct: '12%', color: '#94A3B8', label: 'Low contrast' },
  { step: 5, contrastPct: '5%', color: '#CBD5E1', label: 'Very faint contrast' }
];

// Intro demo plate ("12") always shown first so user understands the task
export const DEMO_COLOR_PLATE = {
  id: 'plate-12-demo',
  isDemo: true,
  number: '12',
  correctAnswer: '12',
  options: ['12', '72', '21', 'Nothing'],
  targetColors: ['#E06A4B', '#EA7D5F'],
  bgColors: ['#5E8B63', '#6D9A72', '#4F7A54']
};

// Isoluminant pseudoisochromatic screening plates (matched luminance between foreground red/orange & background green)
export const COLOR_PLATE_POOL = [
  {
    id: 'plate-74',
    number: '74',
    correctAnswer: '74',
    options: ['74', '21', '71', 'Nothing'],
    targetColors: ['#B86B58', '#C67A67', '#A95D4B'],
    bgColors: ['#6F8757', '#7D9564', '#61794A']
  },
  {
    id: 'plate-29',
    number: '29',
    correctAnswer: '29',
    options: ['29', '70', '26', 'Nothing'],
    targetColors: ['#C0685A', '#CC7668', '#B15B4D'],
    bgColors: ['#6A895C', '#78976A', '#5D7B50']
  },
  {
    id: 'plate-57',
    number: '57',
    correctAnswer: '57',
    options: ['57', '35', '51', 'Nothing'],
    targetColors: ['#BE6E4E', '#CA7C5C', '#AF6041'],
    bgColors: ['#6A8A58', '#789866', '#5D7C4C']
  },
  {
    id: 'plate-8',
    number: '8',
    correctAnswer: '8',
    options: ['8', '3', '6', 'Nothing'],
    targetColors: ['#B96C5E', '#C77B6D', '#AA5E50'],
    bgColors: ['#6B895B', '#7A986A', '#5E7B4E']
  },
  {
    id: 'plate-15',
    number: '15',
    correctAnswer: '15',
    options: ['15', '17', '13', 'Nothing'],
    targetColors: ['#C26D52', '#CE7B60', '#B35F45'],
    bgColors: ['#6C8858', '#7A9666', '#5F7A4C']
  },
  {
    id: 'plate-45',
    number: '45',
    correctAnswer: '45',
    options: ['45', '42', '15', 'Nothing'],
    targetColors: ['#B76F58', '#C57D66', '#A8614A'],
    bgColors: ['#688B5D', '#76996B', '#5B7D50']
  },
  {
    id: 'plate-16',
    number: '16',
    correctAnswer: '16',
    options: ['16', '18', '76', 'Nothing'],
    targetColors: ['#BD6A55', '#C97863', '#AE5C48'],
    bgColors: ['#6E8755', '#7C9563', '#617948']
  }
];

/**
 * Picks 3 colour vision plates: Plate 1 is always the "12" demo plate,
 * followed by 2 randomized isoluminant screening plates (rough check).
 */
export function getRandomColorPlates(count = 3) {
  const shuffled = [...COLOR_PLATE_POOL].sort(() => 0.5 - Math.random());
  const screeningCount = Math.max(0, count - 1);
  return [DEMO_COLOR_PLATE, ...shuffled.slice(0, screeningCount)];
}

export const CLINICAL_DISCLAIMER =
  'This is a screening tool, not a medical diagnosis. It cannot replace a comprehensive eye examination by an eye specialist (ophthalmologist).';
