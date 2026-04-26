/**
 * LocalStorage service for offline data persistence
 * Temporary fallback until Firestore connection is fixed
 */

import type { WorkoutDay } from '../constants/workoutPlans';

export interface WorkoutLog {
   id: string;
   workoutDay: 'Push' | 'Pull' | 'Legs';
   exercises: {
      name: string;
      sets: number[];
      totalReps: number;
   }[];
   totalXP: number;
   date: string; // ISO string
}

const STORAGE_KEYS = {
   WORKOUT_LOGS: 'levelup_workout_logs',
   USER_XP: 'levelup_user_xp',
   PERSONAL_RECORDS: 'levelup_personal_records',
};

/**
 * Save workout log to localStorage
 */
export function saveWorkoutLog(
   uid: string,
   workoutDay: WorkoutDay,
   completedExercises: Record<string, number[]>,
   totalXP: number
): void {
   try {
      // Get existing logs
      const logs = getWorkoutLogs(uid);

      // Create new log
      const newLog: WorkoutLog = {
         id: `workout_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
         workoutDay: workoutDay.name as 'Push' | 'Pull' | 'Legs',
         exercises: Object.entries(completedExercises).map(([name, sets]) => ({
            name,
            sets,
            totalReps: sets.reduce((sum, reps) => sum + reps, 0),
         })),
         totalXP,
         date: new Date().toISOString(),
      };

      // Add to logs
      logs.push(newLog);

      // Save to localStorage
      localStorage.setItem(`${STORAGE_KEYS.WORKOUT_LOGS}_${uid}`, JSON.stringify(logs));

      console.log('✅ Workout saved to localStorage:', newLog);
   } catch (error) {
      console.error('❌ Error saving to localStorage:', error);
      throw error;
   }
}

/**
 * Get all workout logs for a user
 */
export function getWorkoutLogs(uid: string): WorkoutLog[] {
   try {
      const data = localStorage.getItem(`${STORAGE_KEYS.WORKOUT_LOGS}_${uid}`);
      return data ? JSON.parse(data) : [];
   } catch (error) {
      console.error('Error reading workout logs:', error);
      return [];
   }
}

/**
 * Update user's total XP
 */
export function updateUserXP(uid: string, xpToAdd: number): number {
   try {
      const currentXP = getUserXP(uid);
      const newXP = currentXP + xpToAdd;
      localStorage.setItem(`${STORAGE_KEYS.USER_XP}_${uid}`, String(newXP));
      console.log(`✅ Updated XP: ${currentXP} → ${newXP} (+${xpToAdd})`);
      return newXP;
   } catch (error) {
      console.error('Error updating XP:', error);
      throw error;
   }
}

/**
 * Get user's total XP
 */
export function getUserXP(uid: string): number {
   try {
      const xp = localStorage.getItem(`${STORAGE_KEYS.USER_XP}_${uid}`);
      return xp ? parseInt(xp, 10) : 0;
   } catch (error) {
      console.error('Error reading XP:', error);
      return 0;
   }
}

/**
 * Get personal records (max reps for each exercise)
 */
export function getPersonalRecords(uid: string): Record<string, { maxReps: number; date: string }> {
   const logs = getWorkoutLogs(uid);
   const records: Record<string, { maxReps: number; date: string }> = {};

   logs.forEach((log) => {
      log.exercises.forEach((exercise) => {
         const maxRepsInWorkout = Math.max(...exercise.sets);

         if (!records[exercise.name] || maxRepsInWorkout > records[exercise.name].maxReps) {
            records[exercise.name] = {
               maxReps: maxRepsInWorkout,
               date: log.date,
            };
         }
      });
   });

   return records;
}

/**
 * Get workout statistics
 */
export function getWorkoutStats(uid: string): {
   totalWorkouts: number;
   totalReps: number;
   lastWorkoutDate: string | null;
} {
   const logs = getWorkoutLogs(uid);

   const totalWorkouts = logs.length;
   const totalReps = logs.reduce((sum, log) => {
      return sum + log.exercises.reduce((exerciseSum, ex) => exerciseSum + ex.totalReps, 0);
   }, 0);
   const lastWorkoutDate = logs.length > 0 ? logs[logs.length - 1].date : null;

   return {
      totalWorkouts,
      totalReps,
      lastWorkoutDate,
   };
}
