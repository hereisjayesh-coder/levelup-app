import { Timestamp } from 'firebase/firestore';

export interface DailyLog {
   date: string; // "YYYY-MM-DD"
   wakeUpTime: string; // "HH:MM"
   exercised: boolean;
   exerciseMinutes: number;
   studyMinutes: number;
   studyTopics: string[];
   communicationTask: string;
   mood: number; // 1-10
   wentToWork: boolean;
   talkToColleague: boolean;
   talkedToNewPerson: boolean;
   spokeEnglish: boolean;
   wins: string;
   blockers: string;
   xpEarned: number;
   completionPercentage: number;
   createdAt: Timestamp;
   updatedAt: Timestamp;
}

export interface WeeklyReview {
   weekNumber: number;
   dateRange: string; // "Mar 10 – Mar 16"
   targetsCompleted: number;
   targetsTotal: number;
   bestMoment: string;
   biggestBlock: string;
   communicationRating: number; // 1-10
   studyHours: number;
   planForNextWeek: string;
   leveledUp: boolean;
   xpEarned: number;
   createdAt: Timestamp;
}
