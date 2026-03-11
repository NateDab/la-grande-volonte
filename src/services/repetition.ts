// ============================================================
// SPACED REPETITION ENGINE — La Grande Volonté
// ============================================================
import {
  collection, doc, getDoc, getDocs,
  setDoc, updateDoc, query, where, orderBy, limit,
} from 'firebase/firestore';
import { db, COLLECTIONS } from './firebase';
import { WordProgress, Word, Exercise, MCQExercise, RepetitionStatus } from '../types';
import { REPETITION_INTERVALS, SESSION_CONFIG } from '../constants/design';

// ---- PROGRESS CRUD ----

export async function getWordProgress(userId: string, wordId: string): Promise<WordProgress | null> {
  const ref = doc(db, COLLECTIONS.REPETITIONS, `${userId}_${wordId}`);
  const snap = await getDoc(ref);
  return snap.exists() ? (snap.data() as WordProgress) : null;
}

export async function initWordProgress(userId: string, wordId: string): Promise<WordProgress> {
  const progress: WordProgress = {
    wordId,
    userId,
    repetitions: 0,
    status: 'new',
    nextReviewDate: new Date().toISOString().split('T')[0],
    lastReviewDate: null,
    correctAnswers: 0,
    wrongAnswers: 0,
    superMemoryUnlocked: false,
    superMemoryCompleted: false,
  };
  await setDoc(doc(db, COLLECTIONS.REPETITIONS, `${userId}_${wordId}`), progress);
  return progress;
}

export async function recordAnswer(
  userId: string,
  wordId: string,
  correct: boolean
): Promise<WordProgress> {
  const ref = doc(db, COLLECTIONS.REPETITIONS, `${userId}_${wordId}`);
  let progress = await getWordProgress(userId, wordId);
  if (!progress) progress = await initWordProgress(userId, wordId);

  const today = new Date();

  if (correct) {
    const newReps = Math.min(progress.repetitions + 1, 5);
    const intervalDays = REPETITION_INTERVALS[newReps - 1] || 90;
    const nextDate = new Date(today);
    nextDate.setDate(nextDate.getDate() + intervalDays);

    let status: RepetitionStatus = 'learning';
    if (newReps >= 5) status = 'acquired';
    if (newReps >= 3) {
      status = newReps >= 5 ? 'acquired' : 'learning';
    }

    const updated: Partial<WordProgress> = {
      repetitions: newReps,
      status,
      nextReviewDate: nextDate.toISOString().split('T')[0],
      lastReviewDate: today.toISOString(),
      correctAnswers: progress.correctAnswers + 1,
      superMemoryUnlocked: newReps >= 3,
    };
    await updateDoc(ref, updated);
    return { ...progress, ...updated };
  } else {
    // Wrong answer: reset repetitions, review tomorrow
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);
    const updated: Partial<WordProgress> = {
      repetitions: 0,
      status: 'learning',
      nextReviewDate: tomorrow.toISOString().split('T')[0],
      lastReviewDate: today.toISOString(),
      wrongAnswers: progress.wrongAnswers + 1,
    };
    await updateDoc(ref, updated);
    return { ...progress, ...updated };
  }
}

// ---- SESSION BUILDER ----

export async function buildDailySession(
  userId: string,
  allWords: Word[]
): Promise<Word[]> {
  const today = new Date().toISOString().split('T')[0];
  const total = SESSION_CONFIG.totalQuestions;

  // Fetch all progress for this user
  const q = query(
    collection(db, COLLECTIONS.REPETITIONS),
    where('userId', '==', userId)
  );
  const snap = await getDocs(q);
  const progressMap = new Map<string, WordProgress>();
  snap.forEach(d => progressMap.set(d.data().wordId, d.data() as WordProgress));

  // Categorize words
  const dueForReview: Word[] = [];
  const recentWords: Word[] = [];
  const newWords: Word[] = [];

  for (const word of allWords) {
    const p = progressMap.get(word.id);
    if (!p) {
      newWords.push(word);
    } else if (p.nextReviewDate <= today && p.status !== 'acquired') {
      dueForReview.push(word);
    } else if (p.lastReviewDate && p.lastReviewDate >= new Date(Date.now() - 7 * 86400000).toISOString()) {
      recentWords.push(word);
    }
  }

  // Build session: 40% review, 40% recent, 20% new
  const reviewCount = Math.floor(total * SESSION_CONFIG.reviewWordsRatio);
  const recentCount = Math.floor(total * SESSION_CONFIG.recentWordsRatio);
  const newCount = Math.min(
    Math.floor(total * SESSION_CONFIG.newWordsRatio),
    SESSION_CONFIG.maxNewWordsPerDay
  );

  const session: Word[] = [
    ...shuffle(dueForReview).slice(0, reviewCount),
    ...shuffle(recentWords).slice(0, recentCount),
    ...shuffle(newWords).slice(0, newCount),
  ];

  return shuffle(session).slice(0, total);
}

// ---- EXERCISE GENERATOR ----

export function generateMCQ(
  word: Word,
  allWords: Word[],
  direction: 'fr_to_he' | 'he_to_fr' = 'fr_to_he'
): MCQExercise {
  // Find 3 distractors from same category/domain
  const sameCategory = allWords.filter(
    w => w.id !== word.id && (w.category === word.category || w.domain === word.domain)
  );
  const distractors = shuffle(sameCategory).slice(0, 3);

  // Fill with random if not enough
  while (distractors.length < 3) {
    const r = allWords[Math.floor(Math.random() * allWords.length)];
    if (r.id !== word.id && !distractors.find(d => d.id === r.id)) {
      distractors.push(r);
    }
  }

  const correctAnswer = direction === 'fr_to_he' ? word.hebrew : word.french;
  const wrongAnswers = distractors.map(d => direction === 'fr_to_he' ? d.hebrew : d.french);
  const options = shuffle([correctAnswer, ...wrongAnswers]);

  return {
    type: 'mcq',
    word,
    question: direction === 'fr_to_he' ? word.french : word.hebrew,
    correctAnswer,
    options,
    direction,
  };
}

// ---- STATS ----

export async function getUserStats(userId: string) {
  const q = query(
    collection(db, COLLECTIONS.REPETITIONS),
    where('userId', '==', userId)
  );
  const snap = await getDocs(q);
  const all = snap.docs.map(d => d.data() as WordProgress);

  return {
    total: all.length,
    new: all.filter(p => p.status === 'new').length,
    learning: all.filter(p => p.status === 'learning').length,
    acquired: all.filter(p => p.status === 'acquired').length,
    superMemory: all.filter(p => p.superMemoryCompleted).length,
  };
}

// ---- STREAK ----

export async function updateStreak(userId: string, profile: { streak: number; lastStudyDate: string | null }) {
  const today = new Date().toISOString().split('T')[0];
  const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0];

  if (profile.lastStudyDate === today) return profile.streak;
  if (profile.lastStudyDate === yesterday) return profile.streak + 1;
  return 1; // reset
}

// ---- UTILS ----

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
