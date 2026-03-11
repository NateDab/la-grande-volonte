// ============================================================
// TYPES — La Grande Volonté
// ============================================================

export type Level = 1 | 2 | 3;
export type Domain = 'general' | 'medicine' | 'law' | 'business';
export type ExerciseType = 'mcq' | 'super_memory';
export type RepetitionStatus = 'new' | 'learning' | 'acquired' | 'super_memory';

// ---------- USER ----------
export interface UserProfile {
  uid: string;
  email: string;
  firstName: string;
  pseudo: string;
  photoURL?: string;
  xp: number;
  level: number;
  streak: number;
  lastStudyDate: string | null;
  totalStudyTime: number; // minutes
  createdAt: string;
  friends: string[]; // uids
  inviteCode: string;
  referredBy?: string;
  settings: UserSettings;
}

export interface UserSettings {
  darkMode: boolean;
  notificationsEnabled: boolean;
  dailyGoal: number; // minutes
  reminderTime: string; // "08:00"
}

// ---------- WORD ----------
export interface Word {
  id: string;
  hebrew: string;
  transliteration: string;
  french: string;
  level: Level;
  domain: Domain;
  category: string;
  audioUrl?: string;
  examples: string[]; // phrase ids
}

// ---------- PHRASE ----------
export interface Phrase {
  id: string;
  hebrew: string;
  transliteration: string;
  french: string;
  level: Level;
  domain: Domain;
  wordIds: string[]; // words used in this phrase
  audioUrl?: string;
}

// ---------- PROGRESS ----------
export interface WordProgress {
  wordId: string;
  userId: string;
  repetitions: number;        // 0–5
  status: RepetitionStatus;
  nextReviewDate: string;     // ISO date
  lastReviewDate: string | null;
  correctAnswers: number;
  wrongAnswers: number;
  superMemoryUnlocked: boolean;
  superMemoryCompleted: boolean;
}

export interface DailySession {
  id: string;
  userId: string;
  date: string;               // YYYY-MM-DD
  wordsStudied: number;
  newWords: number;
  reviewedWords: number;
  correctAnswers: number;
  wrongAnswers: number;
  xpEarned: number;
  duration: number;           // seconds
}

// ---------- EXERCISE ----------
export interface MCQExercise {
  type: 'mcq';
  word: Word;
  question: string;           // French word
  correctAnswer: string;      // Hebrew
  options: string[];          // 4 options including correct
  direction: 'fr_to_he' | 'he_to_fr';
}

export interface SuperMemoryExercise {
  type: 'super_memory';
  word: Word;
  prompt: string;             // French word
  expectedAnswer: string;     // Hebrew written answer
}

export type Exercise = MCQExercise | SuperMemoryExercise;

// ---------- SOCIAL ----------
export interface Friend {
  uid: string;
  firstName: string;
  pseudo: string;
  photoURL?: string;
  xp: number;
  streak: number;
  weeklyXp: number;
}

export interface Challenge {
  id: string;
  fromUid: string;
  toUid: string;
  type: 'quiz' | 'streak' | 'words';
  status: 'pending' | 'active' | 'completed';
  createdAt: string;
  expiresAt: string;
  result?: {
    winnerId: string;
    fromScore: number;
    toScore: number;
  };
}

// ---------- NAVIGATION ----------
export type RootStackParamList = {
  Auth: undefined;
  Main: undefined;
  Onboarding: undefined;
};

export type AuthStackParamList = {
  Welcome: undefined;
  Login: undefined;
  Register: { provider: 'google' | 'facebook' };
};

export type MainTabParamList = {
  Home: undefined;
  Learn: undefined;
  Progress: undefined;
  Social: undefined;
  Profile: undefined;
};

export type LearnStackParamList = {
  LevelSelect: undefined;
  CategorySelect: { level: Level };
  Session: { level: Level; domain: Domain; mode: 'daily' | 'review' | 'new' };
  Result: { sessionData: Partial<DailySession>; wordsLearned: Word[] };
};
