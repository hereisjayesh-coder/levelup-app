import { Timestamp } from 'firebase/firestore';

export interface Recommendation {
   area: 'fitness' | 'skill' | 'career' | 'habit';
   priority: 'critical' | 'high' | 'medium';
   title: string;
   detail: string;
   actionItem: string;
   basedOn: string;
}

export interface AIRecommendations {
   generatedAt: Timestamp;
   weeklyFocusArea: 'fitness' | 'skill' | 'career' | 'habit';
   aiInsight: string;
   nextSkillUnlock?: string;
   recommendations: Recommendation[];
}

export interface PatternFlags {
   // Fitness patterns
   missedWorkouts: number;
   workoutFrequency: number;
   fitnessTrend: 'declining' | 'steady' | 'improving';
   daysSinceLastWorkout: number;

   // Study patterns
   studyDropoff: boolean;
   avgStudyTime: number;
   studyStreak: number;

   // Skill patterns
   skillStuck: boolean;
   daysSinceLastSubtopic: number;
   skillMomentum: 'stalled' | 'steady' | 'strong';
   skillNearComplete: boolean;
   activeSkillProgress: number;

   // Career patterns
   daysSinceLastJobApp: number;
   applicationRate: number;

   // Habit patterns
   streakRisk: boolean;
   consistencyScore: number;
   moodTrend: 'declining' | 'steady' | 'improving';
   avgMood: number;

   // Meta
   hasLoggedToday: boolean;
   currentHour: number;
}

export interface JobApplication {
   id: string;
   company: string;
   role: string;
   platform: string; // "Naukri", "LinkedIn", etc.
   appliedDate: Timestamp;
   status: 'applied' | 'screening' | 'interview_scheduled' | 'interviewed' | 'rejected' | 'offer';
   jobDescription?: string;
   salaryRange?: string;
   notes?: string;
   nextAction?: string;
   nextActionDate?: Timestamp;
   updatedAt: Timestamp;
}
