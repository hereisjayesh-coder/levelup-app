import { Timestamp } from 'firebase/firestore';

export interface UserProfile {
   uid: string;
   name: string;
   email: string;
   photoURL: string;
   startDate: Timestamp;
   currentPhase: number; // 1-4
   currentWeek: number; // 1-12
   totalXP: number;
   level: number; // 1-12
   streak: number;
   longestStreak: number;

   // Skills
   activeSkill: string;
   completedSkills: string[];
   skillRoadmap: string[];

   // Fitness
   fitnessLevel: 'beginner' | 'intermediate' | 'advanced';
   currentWorkoutPlan: string;
   bodyWeight?: number;

   // Career
   targetRole: string;

   // Meta
   createdAt: Timestamp;
   lastActive: Timestamp;
}

export interface OnboardingData {
   name: string;
   email: string;
   photoURL: string;
   startDate: Date;
   goals: string[];
   skillLevels: {
      powerbi: number;
      python: number;
      sql: number;
      excel: number;
   };
   maxPullUps: number;
   maxPushUps: number;
   bodyWeight?: number;
}
