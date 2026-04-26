import { signInWithPopup, signOut, onAuthStateChanged } from 'firebase/auth';
import type { User } from 'firebase/auth';
import { doc, getDoc, setDoc, Timestamp } from 'firebase/firestore';
import { auth, googleProvider, db } from './firebaseInit';
import type { UserProfile } from '../types/user';

export const signInWithGoogle = async (): Promise<User> => {
   try {
      const result = await signInWithPopup(auth, googleProvider);
      return result.user;
   } catch (error) {
      console.error('Error signing in with Google:', error);
      throw error;
   }
};

export const signOutUser = async (): Promise<void> => {
   try {
      await signOut(auth);
   } catch (error) {
      console.error('Error signing out:', error);
      throw error;
   }
};

export const getUserProfile = async (uid: string): Promise<UserProfile | null> => {
   try {
      const userDoc = await getDoc(doc(db, 'users', uid));
      if (userDoc.exists()) {
         return userDoc.data() as UserProfile;
      }
      return null;
   } catch (error) {
      console.error('Error getting user profile:', error);
      throw error;
   }
};

export const createUserProfile = async (
   user: User,
   additionalData: Partial<UserProfile> = {}
): Promise<UserProfile> => {
   const userRef = doc(db, 'users', user.uid);

   const newProfile: UserProfile = {
      uid: user.uid,
      name: user.displayName || 'User',
      email: user.email || '',
      photoURL: user.photoURL || '',
      startDate: Timestamp.now(),
      currentPhase: 1,
      currentWeek: 1,
      totalXP: 0,
      level: 1,
      streak: 0,
      longestStreak: 0,
      activeSkill: 'powerbi',
      completedSkills: [],
      skillRoadmap: ['powerbi', 'sql', 'python_eda1', 'python_eda2', 'statistics', 'ml_basics'],
      fitnessLevel: 'beginner',
      currentWorkoutPlan: 'beginner_calisthenics',
      targetRole: 'Data Analyst',
      createdAt: Timestamp.now(),
      lastActive: Timestamp.now(),
      ...additionalData,
   };

   await setDoc(userRef, newProfile);
   return newProfile;
};

export const updateUserProfile = async (
   uid: string,
   updates: Partial<UserProfile>
): Promise<void> => {
   const userRef = doc(db, 'users', uid);
   await setDoc(userRef, { ...updates, lastActive: Timestamp.now() }, { merge: true });
};

export const onAuthChange = (callback: (user: User | null) => void) => {
   return onAuthStateChanged(auth, callback);
};
