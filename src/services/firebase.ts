// ============================================================
// FIREBASE CONFIG — La Grande Volonté
// ⚠️  Remplace ces valeurs par tes clés Firebase réelles
// ============================================================
import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';

const firebaseConfig = {
  apiKey: "TON_API_KEY",
  authDomain: "ton-projet.firebaseapp.com",
  projectId: "ton-projet",
  storageBucket: "ton-projet.appspot.com",
  messagingSenderId: "TON_SENDER_ID",
  appId: "TON_APP_ID",
};

export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);

// ============================================================
// FIRESTORE COLLECTIONS
// ============================================================
export const COLLECTIONS = {
  USERS: 'users',
  WORDS: 'words',
  PHRASES: 'phrases',
  DOMAINS: 'domains',
  PROGRESS: 'progress',
  REPETITIONS: 'repetitions',
  SESSIONS: 'sessions',
  FRIENDS: 'friends',
  CHALLENGES: 'challenges',
  LEADERBOARD: 'leaderboard',
};
