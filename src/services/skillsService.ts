/**
 * Skills Service - LocalStorage implementation
 */

import type { Skill } from '../constants/skills';

export interface SkillProgress {
   skillId: string;
   level: 'beginner' | 'intermediate' | 'advanced' | 'expert';
   xp: number;
   completedMilestones: string[];
   startedDate: string;
   lastPracticeDate: string | null;
   practiceCount: number;
}

export interface PracticeLog {
   id: string;
   skillId: string;
   date: string;
   duration: number; // minutes
   notes: string;
   xpEarned: number;
}

const STORAGE_KEYS = {
   ACTIVE_SKILLS: 'levelup_active_skills',
   SKILL_PROGRESS: 'levelup_skill_progress',
   PRACTICE_LOGS: 'levelup_practice_logs',
};

/**
 * Get user's active skills
 */
export function getActiveSkills(uid: string): string[] {
   try {
      const data = localStorage.getItem(`${STORAGE_KEYS.ACTIVE_SKILLS}_${uid}`);
      return data ? JSON.parse(data) : [];
   } catch (error) {
      console.error('Error reading active skills:', error);
      return [];
   }
}

/**
 * Set user's active skills
 */
export function setActiveSkills(uid: string, skillIds: string[]): void {
   try {
      localStorage.setItem(`${STORAGE_KEYS.ACTIVE_SKILLS}_${uid}`, JSON.stringify(skillIds));
   } catch (error) {
      console.error('Error saving active skills:', error);
      throw error;
   }
}

/**
 * Get skill progress for a specific skill
 */
export function getSkillProgress(uid: string, skillId: string): SkillProgress | null {
   try {
      const data = localStorage.getItem(`${STORAGE_KEYS.SKILL_PROGRESS}_${uid}_${skillId}`);
      return data ? JSON.parse(data) : null;
   } catch (error) {
      console.error('Error reading skill progress:', error);
      return null;
   }
}

/**
 * Initialize skill progress
 */
export function initializeSkillProgress(uid: string, skillId: string): SkillProgress {
   const progress: SkillProgress = {
      skillId,
      level: 'beginner',
      xp: 0,
      completedMilestones: [],
      startedDate: new Date().toISOString(),
      lastPracticeDate: null,
      practiceCount: 0,
   };

   try {
      localStorage.setItem(
         `${STORAGE_KEYS.SKILL_PROGRESS}_${uid}_${skillId}`,
         JSON.stringify(progress)
      );
      return progress;
   } catch (error) {
      console.error('Error initializing skill progress:', error);
      throw error;
   }
}

/**
 * Log practice session
 */
export function logPractice(
   uid: string,
   skillId: string,
   duration: number,
   notes: string
): PracticeLog {
   try {
      // Create practice log
      const log: PracticeLog = {
         id: `practice_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
         skillId,
         date: new Date().toISOString(),
         duration,
         notes,
         xpEarned: Math.floor(duration * 2), // 2 XP per minute
      };

      // Save log
      const logs = getPracticeLogs(uid, skillId);
      logs.push(log);
      localStorage.setItem(`${STORAGE_KEYS.PRACTICE_LOGS}_${uid}_${skillId}`, JSON.stringify(logs));

      // Update skill progress
      let progress = getSkillProgress(uid, skillId);
      if (!progress) {
         progress = initializeSkillProgress(uid, skillId);
      }

      progress.xp += log.xpEarned;
      progress.lastPracticeDate = log.date;
      progress.practiceCount += 1;

      // Check for level up
      if (progress.xp >= 1000 && progress.level === 'beginner') {
         progress.level = 'intermediate';
      } else if (progress.xp >= 3000 && progress.level === 'intermediate') {
         progress.level = 'advanced';
      } else if (progress.xp >= 6000 && progress.level === 'advanced') {
         progress.level = 'expert';
      }

      localStorage.setItem(
         `${STORAGE_KEYS.SKILL_PROGRESS}_${uid}_${skillId}`,
         JSON.stringify(progress)
      );

      return log;
   } catch (error) {
      console.error('Error logging practice:', error);
      throw error;
   }
}

/**
 * Get practice logs for a skill
 */
export function getPracticeLogs(uid: string, skillId: string): PracticeLog[] {
   try {
      const data = localStorage.getItem(`${STORAGE_KEYS.PRACTICE_LOGS}_${uid}_${skillId}`);
      return data ? JSON.parse(data) : [];
   } catch (error) {
      console.error('Error reading practice logs:', error);
      return [];
   }
}

/**
 * Complete a milestone
 */
export function completeMilestone(uid: string, skillId: string, milestoneTitle: string, xp: number): void {
   try {
      let progress = getSkillProgress(uid, skillId);
      if (!progress) {
         progress = initializeSkillProgress(uid, skillId);
      }

      if (!progress.completedMilestones.includes(milestoneTitle)) {
         progress.completedMilestones.push(milestoneTitle);
         progress.xp += xp;

         localStorage.setItem(
            `${STORAGE_KEYS.SKILL_PROGRESS}_${uid}_${skillId}`,
            JSON.stringify(progress)
         );
      }
   } catch (error) {
      console.error('Error completing milestone:', error);
      throw error;
   }
}

/**
 * Get all skill progress for user
 */
export function getAllSkillProgress(uid: string): Record<string, SkillProgress> {
   const activeSkills = getActiveSkills(uid);
   const allProgress: Record<string, SkillProgress> = {};

   activeSkills.forEach((skillId) => {
      const progress = getSkillProgress(uid, skillId);
      if (progress) {
         allProgress[skillId] = progress;
      }
   });

   return allProgress;
}
