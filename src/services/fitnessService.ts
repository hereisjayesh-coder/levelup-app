import { collection, doc, updateDoc, getDocs, query, orderBy, limit, Timestamp, getDoc, setDoc } from 'firebase/firestore';
import { db } from './firebaseInit';
import type { WorkoutDay } from '../constants/workoutPlans';

export interface WorkoutLog {
   workoutDay: 'Push' | 'Pull' | 'Legs';
   exercises: {
      name: string;
      sets: number[];
      totalReps: number;
   }[];
   totalXP: number;
   date: Timestamp;
   duration?: number; // minutes
}

export interface PersonalRecords {
   [exerciseName: string]: {
      maxReps: number;
      date: Timestamp;
   };
}

// Helper function to add timeout to promises
function withTimeout<T>(promise: Promise<T>, timeoutMs: number, operationName: string): Promise<T> {
   return Promise.race([
      promise,
      new Promise<T>((_, reject) =>
         setTimeout(() => reject(new Error(`${operationName} timed out after ${timeoutMs}ms`)), timeoutMs)
      )
   ]);
}

export async function saveWorkoutLog(
   uid: string,
   workoutDay: WorkoutDay,
   completedExercises: Record<string, number[]>,
   totalXP: number
): Promise<void> {
   try {
      console.log('📝 [SAVE] Step 1: Preparing exercise data...');
      const exercises = Object.entries(completedExercises).map(([name, sets]) => ({
         name,
         sets,
         totalReps: sets.reduce((sum, reps) => sum + reps, 0),
      }));
      console.log('✅ [SAVE] Exercise data prepared:', exercises);

      console.log('📦 [SAVE] Step 2: Creating workout log object...');
      const workoutLog: WorkoutLog = {
         workoutDay: workoutDay.name as 'Push' | 'Pull' | 'Legs',
         exercises,
         totalXP,
         date: Timestamp.now(),
      };
      console.log('✅ [SAVE] Workout log object created:', workoutLog);

      console.log('💾 [SAVE] Step 3: Saving to Firestore with setDoc...');
      // Generate a unique ID for the workout log
      const workoutId = `workout_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
      const workoutRef = doc(db, `users/${uid}/workoutLogs`, workoutId);
      console.log('Document path:', workoutRef.path);

      try {
         // Use setDoc instead of addDoc - sometimes more reliable
         const setDocPromise = setDoc(workoutRef, workoutLog);
         await withTimeout(setDocPromise, 10000, 'setDoc');
         console.log('✅ [SAVE] Document saved with ID:', workoutId);
      } catch (saveError) {
         console.error('❌ [SAVE] Error during setDoc:', saveError);
         console.error('Error details:', {
            name: saveError instanceof Error ? saveError.name : 'Unknown',
            message: saveError instanceof Error ? saveError.message : String(saveError),
            code: (saveError as any)?.code,
         });
         throw new Error(`Failed to save workout: ${saveError instanceof Error ? saveError.message : 'Unknown error'}`);
      }

      console.log('📝 [SAVE] Step 4: Updating user last workout info...');
      const userRef = doc(db, 'users', uid);
      try {
         const updatePromise = updateDoc(userRef, {
            lastWorkoutDate: Timestamp.now(),
            lastWorkoutDay: workoutDay.name,
         });
         await withTimeout(updatePromise, 5000, 'updateDoc');
         console.log('✅ [SAVE] User info updated!');
      } catch (updateError) {
         console.warn('⚠️ [SAVE] Could not update user info (non-critical):', updateError);
      }

      console.log('🎉 [SAVE] ALL DONE! Workout saved successfully!');
   } catch (error) {
      console.error('❌ [SAVE] Error saving workout:', error);
      console.error('Error type:', error instanceof Error ? error.constructor.name : typeof error);
      console.error('Error message:', error instanceof Error ? error.message : String(error));
      throw error;
   }
}

/**
 * Update user's total XP
 */
export async function updateUserXP(uid: string, xpToAdd: number): Promise<number> {
   try {
      console.log(`📊 [XP] Updating XP for user ${uid}, adding ${xpToAdd} XP...`);
      const userRef = doc(db, 'users', uid);

      // Get current XP (you'll need to fetch it first, or pass it as param)
      // For now, we'll use Firestore increment
      const { increment } = await import('firebase/firestore');

      await updateDoc(userRef, {
         totalXP: increment(xpToAdd),
      });

      console.log(`✅ [XP] Added ${xpToAdd} XP to user successfully`);
      return xpToAdd;
   } catch (error) {
      console.error('❌ [XP] Error updating XP:', error);
      throw error;
   }
}

/**
 * Get user's workout history
 */
export async function getWorkoutHistory(uid: string, limitCount: number = 10): Promise<WorkoutLog[]> {
   try {
      const workoutLogsRef = collection(db, `users/${uid}/workoutLogs`);
      const q = query(workoutLogsRef, orderBy('date', 'desc'), limit(limitCount));
      const snapshot = await getDocs(q);

      const logs: WorkoutLog[] = [];
      snapshot.forEach((doc) => {
         logs.push(doc.data() as WorkoutLog);
      });

      return logs;
   } catch (error) {
      console.error('❌ Error fetching workout history:', error);
      return [];
   }
}

/**
 * Get personal records for all exercises
 */
export async function getPersonalRecords(uid: string): Promise<PersonalRecords> {
   try {
      const workoutLogsRef = collection(db, `users/${uid}/workoutLogs`);
      const snapshot = await getDocs(workoutLogsRef);

      const records: PersonalRecords = {};

      snapshot.forEach((doc) => {
         const log = doc.data() as WorkoutLog;

         log.exercises.forEach((exercise) => {
            const existing = records[exercise.name];

            if (!existing || exercise.totalReps > existing.maxReps) {
               records[exercise.name] = {
                  maxReps: exercise.totalReps,
                  date: log.date,
               };
            }
         });
      });

      return records;
   } catch (error) {
      console.error('❌ Error fetching personal records:', error);
      return {};
   }
}

/**
 * Check if user is ready for plan upgrade
 */
export async function checkPlanUpgrade(uid: string): Promise<{
   canUpgrade: boolean;
   nextPlan?: 'intermediate' | 'advanced';
   message?: string;
}> {
   try {
      const records = await getPersonalRecords(uid);

      const pullUps = records['Pull-ups']?.maxReps || records['Pull-ups (Assisted)']?.maxReps || 0;
      const pushUps = records['Push-ups']?.maxReps || 0;
      const squats = records['Bodyweight Squats']?.maxReps || records['Pistol Squats']?.maxReps || 0;

      // Check for Advanced upgrade (from Intermediate)
      if (pullUps >= 20 && pushUps >= 50 && squats >= 100) {
         return {
            canUpgrade: true,
            nextPlan: 'advanced',
            message: '🎉 You\'re ready for Advanced! Muscle-ups and one-arm variations await!',
         };
      }

      // Check for Intermediate upgrade (from Beginner)
      if (pullUps >= 10 && pushUps >= 30 && squats >= 50) {
         return {
            canUpgrade: true,
            nextPlan: 'intermediate',
            message: '🔥 You\'re ready for Intermediate! Time to level up!',
         };
      }

      return { canUpgrade: false };
   } catch (error) {
      console.error('❌ Error checking plan upgrade:', error);
      return { canUpgrade: false };
   }
}

/**
 * Get workout statistics
 */
export async function getWorkoutStats(uid: string): Promise<{
   totalWorkouts: number;
   totalReps: number;
   lastWorkoutDate: Timestamp | null;
}> {
   try {
      const workoutLogsRef = collection(db, `users/${uid}/workoutLogs`);
      const snapshot = await getDocs(workoutLogsRef);

      let totalWorkouts = 0;
      let totalReps = 0;
      let lastWorkoutDate: Timestamp | null = null;

      snapshot.forEach((doc) => {
         const log = doc.data() as WorkoutLog;
         totalWorkouts++;

         log.exercises.forEach((exercise) => {
            totalReps += exercise.totalReps;
         });

         if (!lastWorkoutDate || log.date.seconds > lastWorkoutDate.seconds) {
            lastWorkoutDate = log.date;
         }
      });

      return {
         totalWorkouts,
         totalReps,
         lastWorkoutDate,
      };
   } catch (error) {
      console.error('❌ Error fetching workout stats:', error);
      return {
         totalWorkouts: 0,
         totalReps: 0,
         lastWorkoutDate: null,
      };
   }
}

