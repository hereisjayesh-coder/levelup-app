import { Timestamp } from 'firebase/firestore';

export interface WorkoutLog {
   date: string; // "YYYY-MM-DD"
   planId: string;
   exercisesCompleted: ExerciseLog[];
   durationMinutes: number;
   difficulty: 'too_easy' | 'just_right' | 'hard' | 'failed';
   bodyWeight?: number;
   xpEarned: number;
   createdAt: Timestamp;
}

export interface ExerciseLog {
   exerciseId: string;
   name: string;
   setsCompleted: number;
   repsPerSet: number[]; // actual reps e.g. [8, 7, 6]
   targetReps: number;
   notes?: string;
}

export interface FitnessProgress {
   maxPullUps: number;
   maxChinUps: number;
   maxPushUps: number;
   maxDiamondPushUps: number;
   maxPikePushUps: number;
   maxArcherPushUps: number;
   maxHangTime: number; // seconds
   maxLegRaises: number;
   maxDips: number;
   unlockedMilestones: string[];
   currentPlan: string;
   planStartDate: Timestamp;
   lastTestDate: Timestamp | null;
   lastUpdated: Timestamp;
}

export interface WorkoutPlan {
   id: string;
   name: string;
   level: 'beginner' | 'intermediate' | 'advanced';
   daysPerWeek: number;
   description: string;
   weeks: WorkoutWeek[];
}

export interface WorkoutWeek {
   weekNumber: number;
   days: WorkoutDay[];
}

export interface WorkoutDay {
   dayNumber: number;
   type: 'push' | 'pull' | 'legs' | 'full_body' | 'rest';
   exercises: Exercise[];
}

export interface Exercise {
   id: string;
   name: string;
   sets: number;
   reps: number | string; // number or "max" or "20s"
   notes?: string;
   difficulty: 'beginner' | 'intermediate' | 'advanced';
   primaryMuscles: string[];
   equipment: string[];
   instructions?: string[];
   commonMistakes?: string[];
}

export interface FitnessMilestone {
   id: string;
   label: string;
   requirement: {
      exercise: string;
      count: number;
      unit: 'reps' | 'seconds';
   };
   unlocked: boolean;
   unlockedAt?: Timestamp;
}
