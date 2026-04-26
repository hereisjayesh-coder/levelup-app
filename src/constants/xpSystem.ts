// XP thresholds for each level
export const XP_THRESHOLDS = [
   { level: 1, minXP: 0, maxXP: 499, title: 'Rookie' },
   { level: 2, minXP: 500, maxXP: 1199, title: 'Learner' },
   { level: 3, minXP: 1200, maxXP: 2499, title: 'Grinder' },
   { level: 4, minXP: 2500, maxXP: 4499, title: 'Builder' },
   { level: 5, minXP: 4500, maxXP: 6999, title: 'Analyst' },
   { level: 6, minXP: 7000, maxXP: 9999, title: 'Pro' },
   { level: 7, minXP: 10000, maxXP: 13999, title: 'Expert' },
   { level: 8, minXP: 14000, maxXP: 18999, title: 'Specialist' },
   { level: 9, minXP: 19000, maxXP: 24999, title: 'Elite' },
   { level: 10, minXP: 25000, maxXP: 35999, title: 'Data Master' },
   { level: 11, minXP: 36000, maxXP: 49999, title: 'The Operator' },
   { level: 12, minXP: 50000, maxXP: Infinity, title: 'Silent OP' },
];

// XP rewards for various activities
export const XP_REWARDS = {
   // Daily habits
   DAILY_LOG_COMPLETE: 150,
   WAKE_UP_ON_TIME: 20,
   COMMUNICATION_TASK: 25,
   TALKED_TO_NEW_PERSON: 20,
   WEEKLY_REVIEW: 200,

   // Study/Skill
   STUDY_30_MIN: 40,
   STUDY_60_MIN: 70,
   STUDY_90_MIN: 100,
   SKILL_SUBTOPIC_MIN: 30,
   SKILL_SUBTOPIC_MAX: 60,
   SKILL_COMPLETE: 500,
   SKILL_UNLOCK: 100,

   // Fitness
   WORKOUT_COMPLETE: 80,
   WORKOUT_EXCEEDED: 120,
   NEW_PR: 100,
   WORKOUT_STREAK_7: 200,
   MILESTONE_UNLOCK: 150,
   TEST_DAY: 60,

   // Career
   PROJECT_MILESTONE: 100,
   PROJECT_COMPLETE: 500,
   JOB_APPLICATION: 50,
   INTERVIEW_SCHEDULED: 150,
   JOB_OFFER: 1000,

   // Streaks
   STREAK_7_DAYS: 100,
   STREAK_30_DAYS: 500,
};

// Helper function to get current level from XP
export function getLevelFromXP(xp: number): { level: number; title: string; progress: number } {
   const levelData = XP_THRESHOLDS.find(
      (threshold) => xp >= threshold.minXP && xp <= threshold.maxXP
   ) || XP_THRESHOLDS[XP_THRESHOLDS.length - 1];

   const progress = levelData.maxXP === Infinity
      ? 100
      : ((xp - levelData.minXP) / (levelData.maxXP - levelData.minXP)) * 100;

   return {
      level: levelData.level,
      title: levelData.title,
      progress: Math.min(100, Math.max(0, progress)),
   };
}

// Helper to get XP needed for next level
export function getXPForNextLevel(currentXP: number): number {
   const currentLevel = getLevelFromXP(currentXP);
   const nextLevelData = XP_THRESHOLDS.find(l => l.level === currentLevel.level + 1);

   if (!nextLevelData) return 0; // Max level

   return nextLevelData.minXP - currentXP;
}
