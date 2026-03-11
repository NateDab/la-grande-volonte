// ============================================================
// DESIGN SYSTEM — La Grande Volonté
// ============================================================

export const COLORS = {
  // Core palette
  primary: '#0038A8',       // Bleu drapeau Israël
  primaryLight: '#3A6FD8',
  primaryLighter: '#EBF1FF',
  secondary: '#5B9BD5',     // Bleu clair
  secondaryLight: '#D6E8F8',
  accent: '#FF6B35',        // Orange Super Mémoire
  accentLight: '#FFF0EB',

  // Neutral
  white: '#FFFFFF',
  background: '#F8F9FC',
  surface: '#FFFFFF',
  border: '#E8EDF5',
  borderLight: '#F2F5FA',

  // Text
  text: '#1A2340',
  textSecondary: '#5A6A85',
  textMuted: '#9AAABF',
  textInverse: '#FFFFFF',

  // Status
  success: '#22C55E',
  successLight: '#DCFCE7',
  error: '#EF4444',
  errorLight: '#FEE2E2',
  warning: '#F59E0B',
  warningLight: '#FEF3C7',

  // Dark mode
  darkBg: '#0F1629',
  darkSurface: '#1A2340',
  darkBorder: '#2A3556',
  darkText: '#E8EDF5',
  darkTextSecondary: '#9AAABF',

  // Levels
  level1: '#22C55E',
  level2: '#0038A8',
  level3: '#8B5CF6',

  // Gradient stops
  gradientStart: '#0038A8',
  gradientEnd: '#3A6FD8',
};

export const FONTS = {
  // System fonts (no custom load needed)
  regular: 'System',
  medium: 'System',
  semiBold: 'System',
  bold: 'System',

  // Sizes
  xs: 11,
  sm: 13,
  base: 15,
  md: 17,
  lg: 19,
  xl: 22,
  '2xl': 26,
  '3xl': 32,
  '4xl': 40,
};

export const SPACING = {
  xs: 4,
  sm: 8,
  md: 12,
  base: 16,
  lg: 20,
  xl: 24,
  '2xl': 32,
  '3xl': 40,
  '4xl': 48,
  '5xl': 64,
};

export const RADIUS = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  '2xl': 24,
  full: 9999,
};

export const SHADOWS = {
  sm: {
    shadowColor: '#0038A8',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
  md: {
    shadowColor: '#0038A8',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 16,
    elevation: 4,
  },
  lg: {
    shadowColor: '#0038A8',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.15,
    shadowRadius: 24,
    elevation: 8,
  },
};

// XP thresholds per level
export const XP_LEVELS = [
  0, 100, 300, 600, 1000, 1500, 2200, 3000, 4000, 5500, 7500,
  10000, 13000, 17000, 22000, 28000, 35000, 43000, 52000, 62000,
];

export const getXpLevel = (xp: number): number => {
  for (let i = XP_LEVELS.length - 1; i >= 0; i--) {
    if (xp >= XP_LEVELS[i]) return i + 1;
  }
  return 1;
};

export const getXpProgress = (xp: number): number => {
  const level = getXpLevel(xp);
  const current = XP_LEVELS[level - 1] || 0;
  const next = XP_LEVELS[level] || XP_LEVELS[XP_LEVELS.length - 1];
  return (xp - current) / (next - current);
};

// Spaced repetition intervals (days)
export const REPETITION_INTERVALS = [1, 3, 7, 30, 90];

// Daily session config
export const SESSION_CONFIG = {
  totalQuestions: 20,
  newWordsRatio: 0.2,
  recentWordsRatio: 0.4,
  reviewWordsRatio: 0.4,
  maxNewWordsPerDay: 10,
  idealDurationMin: 5,
  idealDurationMax: 10,
};

// Motivational messages
export const MOTIVATION_MESSAGES = {
  correct: ['כן! (Oui !)', 'מצוין! (Excellent !)', 'יפה! (Bravo !)'],
  wrong: ['לא נכון (Incorrect)', 'כמעט! (Presque !)', 'זה בסדר (C\'est ok)'],
  streak: (days: number) => `${days} jours consécutifs ! 🔥`,
  levelUp: (name: string, level: number) => `Bravo ${name} ! Tu atteins le niveau ${level} ! 🎉`,
  encouragement: (name: string) => [
    `Continue comme ça ${name} !`,
    `Tu progresses bien ${name} !`,
    `Excellent travail ${name} !`,
    `${name}, tu es sur la bonne voie !`,
  ],
};
