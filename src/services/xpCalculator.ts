import type { DailyLog } from '../types/dailyLog';
import { XP_REWARDS } from '../constants/xpSystem';

export function calculateDailyLogXP(log: Partial<DailyLog>): number {
   let xp = 0;

   // Wake up on time (before 9:30 AM)
   if (log.wakeUpTime) {
      const [hours, minutes] = log.wakeUpTime.split(':').map(Number);
      const wakeMinutes = hours * 60 + minutes;
      const targetMinutes = 9 * 60 + 30; // 9:30 AM

      if (wakeMinutes <= targetMinutes) {
         xp += XP_REWARDS.WAKE_UP_ON_TIME;
      }
   }

   // Exercise
   if (log.exercised) {
      xp += XP_REWARDS.WORKOUT_COMPLETE;
   }

   // Study time
   if (log.studyMinutes) {
      if (log.studyMinutes >= 90) {
         xp += XP_REWARDS.STUDY_90_MIN;
      } else if (log.studyMinutes >= 60) {
         xp += XP_REWARDS.STUDY_60_MIN;
      } else if (log.studyMinutes >= 30) {
         xp += XP_REWARDS.STUDY_30_MIN;
      }
   }

   // Communication task
   if (log.communicationTask && log.communicationTask.trim().length > 0) {
      xp += XP_REWARDS.COMMUNICATION_TASK;
   }

   // Talked to new person
   if (log.talkedToNewPerson) {
      xp += XP_REWARDS.TALKED_TO_NEW_PERSON;
   }

   // Completion bonus (all required fields filled)
   const requiredFields = [
      log.wakeUpTime,
      log.studyMinutes !== undefined,
      log.communicationTask,
      log.mood,
      log.wins,
      log.blockers,
   ];

   const completionPercentage = (requiredFields.filter(Boolean).length / requiredFields.length) * 100;

   if (completionPercentage === 100) {
      xp += XP_REWARDS.DAILY_LOG_COMPLETE;
   }

   return xp;
}

export function calculateCompletionPercentage(log: Partial<DailyLog>): number {
   const fields = [
      log.wakeUpTime,
      log.exercised !== undefined,
      log.studyMinutes !== undefined,
      log.studyTopics && log.studyTopics.length > 0,
      log.communicationTask,
      log.mood !== undefined,
      log.wentToWork !== undefined,
      log.wins,
      log.blockers,
   ];

   const filled = fields.filter(Boolean).length;
   return Math.round((filled / fields.length) * 100);
}
