// ============================================================
// AUTH CONTEXT — La Grande Volonté
// ============================================================
import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  User,
  GoogleAuthProvider,
  FacebookAuthProvider,
  signInWithPopup,
  signOut as firebaseSignOut,
  onAuthStateChanged,
} from 'firebase/auth';
import { doc, getDoc, setDoc, updateDoc } from 'firebase/firestore';
import { auth, db, COLLECTIONS } from './firebase';
import { UserProfile } from '../types';

interface AuthContextType {
  user: User | null;
  profile: UserProfile | null;
  loading: boolean;
  signInWithGoogle: () => Promise<void>;
  signInWithFacebook: () => Promise<void>;
  signOut: () => Promise<void>;
  updateProfile: (data: Partial<UserProfile>) => Promise<void>;
  completeOnboarding: (firstName: string, pseudo: string) => Promise<void>;
  needsOnboarding: boolean;
}

const AuthContext = createContext<AuthContextType | null>(null);

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
};

function generateInviteCode(): string {
  return Math.random().toString(36).substring(2, 8).toUpperCase();
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [needsOnboarding, setNeedsOnboarding] = useState(false);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (u) => {
      setUser(u);
      if (u) {
        const ref = doc(db, COLLECTIONS.USERS, u.uid);
        const snap = await getDoc(ref);
        if (snap.exists()) {
          const data = snap.data() as UserProfile;
          setProfile(data);
          setNeedsOnboarding(!data.firstName || !data.pseudo);
        } else {
          setNeedsOnboarding(true);
        }
      } else {
        setProfile(null);
        setNeedsOnboarding(false);
      }
      setLoading(false);
    });
    return unsub;
  }, []);

  const signInWithGoogle = async () => {
    const provider = new GoogleAuthProvider();
    await signInWithPopup(auth, provider);
  };

  const signInWithFacebook = async () => {
    const provider = new FacebookAuthProvider();
    await signInWithPopup(auth, provider);
  };

  const signOut = async () => {
    await firebaseSignOut(auth);
    setProfile(null);
  };

  const completeOnboarding = async (firstName: string, pseudo: string) => {
    if (!user) return;
    const ref = doc(db, COLLECTIONS.USERS, user.uid);
    const newProfile: UserProfile = {
      uid: user.uid,
      email: user.email || '',
      firstName,
      pseudo,
      photoURL: user.photoURL || undefined,
      xp: 0,
      level: 1,
      streak: 0,
      lastStudyDate: null,
      totalStudyTime: 0,
      createdAt: new Date().toISOString(),
      friends: [],
      inviteCode: generateInviteCode(),
      settings: {
        darkMode: false,
        notificationsEnabled: true,
        dailyGoal: 10,
        reminderTime: '08:00',
      },
    };
    await setDoc(ref, newProfile);
    setProfile(newProfile);
    setNeedsOnboarding(false);
  };

  const updateProfile = async (data: Partial<UserProfile>) => {
    if (!user || !profile) return;
    const ref = doc(db, COLLECTIONS.USERS, user.uid);
    await updateDoc(ref, data as any);
    setProfile({ ...profile, ...data });
  };

  return (
    <AuthContext.Provider value={{
      user, profile, loading, needsOnboarding,
      signInWithGoogle, signInWithFacebook, signOut,
      updateProfile, completeOnboarding,
    }}>
      {children}
    </AuthContext.Provider>
  );
}
