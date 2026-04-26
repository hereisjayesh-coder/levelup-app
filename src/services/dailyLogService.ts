/**
 * Daily logging service - LocalStorage
 */

export interface DailyLogEntry {
   id: string;
   uid: string;
   date: string; // YYYY-MM-DD
   mood: 1 | 2 | 3 | 4 | 5;
   energy: 1 | 2 | 3 | 4 | 5;
   gratitude: string[];
   wins: string[];
   challenges: string[];
   tomorrowGoals: string[];
   habits: {
      [habitId: string]: boolean;
   };
   notes: string;
}

export interface Habit {
   id: string;
   name: string;
   emoji: string;
   category: 'health' | 'learning' | 'productivity' | 'social';
   active: boolean;
}

const STORAGE_KEYS = {
   DAILY_LOGS: 'levelup_daily_logs',
   HABITS: 'levelup_habits',
   STREAKS: 'levelup_streaks',
};

// ========== DAILY LOGS ==========

export function getDailyLog(uid: string, date: string): DailyLogEntry | null {
   try {
      const data = localStorage.getItem(`${STORAGE_KEYS.DAILY_LOGS}_${uid}_${date}`);
      return data ? JSON.parse(data) : null;
   } catch (error) {
      console.error('Error reading daily log:', error);
      return null;
   }
}

export function saveDailyLog(uid: string, log: Omit<DailyLogEntry, 'id' | 'uid'>): DailyLogEntry {
   try {
      const entry: DailyLogEntry = {
         id: `log_${Date.now()}`,
         uid,
         ...log,
      };

      localStorage.setItem(
         `${STORAGE_KEYS.DAILY_LOGS}_${uid}_${log.date}`,
         JSON.stringify(entry)
      );

      return entry;
   } catch (error) {
      console.error('Error saving daily log:', error);
      throw error;
   }
}

export function getAllDailyLogs(uid: string, limit: number = 30): DailyLogEntry[] {
   try {
      const logs: DailyLogEntry[] = [];
      const today = new Date();

      // Get last N days
      for (let i = 0; i < limit; i++) {
         const date = new Date(today);
         date.setDate(date.getDate() - i);
         const dateStr = date.toISOString().split('T')[0];

         const log = getDailyLog(uid, dateStr);
         if (log) {
            logs.push(log);
         }
      }

      return logs;
   } catch (error) {
      console.error('Error reading daily logs:', error);
      return [];
   }
}

// ========== HABITS ==========

export function getHabits(uid: string): Habit[] {
   try {
      const data = localStorage.getItem(`${STORAGE_KEYS.HABITS}_${uid}`);
      return data ? JSON.parse(data) : getDefaultHabits();
   } catch (error) {
      console.error('Error reading habits:', error);
      return getDefaultHabits();
   }
}

export function saveHabits(uid: string, habits: Habit[]): void {
   try {
      localStorage.setItem(`${STORAGE_KEYS.HABITS}_${uid}`, JSON.stringify(habits));
   } catch (error) {
      console.error('Error saving habits:', error);
      throw error;
   }
}

function getDefaultHabits(): Habit[] {
   return [
      { id: 'workout', name: 'Workout', emoji: '💪', category: 'health', active: true },
      { id: 'water', name: '8 glasses of water', emoji: '💧', category: 'health', active: true },
      { id: 'meditation', name: 'Meditate', emoji: '🧘', category: 'health', active: true },
      { id: 'reading', name: 'Read 30 min', emoji: '📚', category: 'learning', active: true },
      { id: 'learning', name: 'Learn new skill', emoji: '🎓', category: 'learning', active: true },
      { id: 'deepwork', name: 'Deep work  2hr', emoji: '⚡', category: 'productivity', active: true },
   ];
}

// ========== STREAKS ==========

export function getCurrentStreak(uid: string, habitId?: string): number {
   try {
      if (habitId) {
         // Calculate streak for specific habit
         const logs = getAllDailyLogs(uid, 365);
         let streak = 0;
         const today = new Date().toISOString().split('T')[0];

         for (let i = 0; i < logs.length; i++) {
            const log = logs[i];
            if (log.habits[habitId]) {
               streak++;
            } else if (log.date !== today) {
               // Don't break streak if today's log isn't done yet
               break;
            }
         }

         return streak;
      } else {
         // Calculate overall logging streak
         const logs = getAllDailyLogs(uid, 365);
         let streak = 0;

         for (let i = 0; i < logs.length; i++) {
            const expectedDate = new Date();
            expectedDate.setDate(expectedDate.getDate() - i);
            const expectedDateStr = expectedDate.toISOString().split('T')[0];

            const log = logs.find(l => l.date === expectedDateStr);
            if (log) {
               streak++;
            } else {
               break;
            }
         }

         return streak;
      }
   } catch (error) {
      console.error('Error calculating streak:', error);
      return 0;
   }
}

export function getHabitCompletionRate(uid: string, habitId: string, days: number = 30): number {
   try {
      const logs = getAllDailyLogs(uid, days);
      if (logs.length === 0) return 0;

      const completed = logs.filter(log => log.habits[habitId]).length;
      return Math.round((completed / logs.length) * 100);
   } catch (error) {
      console.error('Error calculating completion rate:', error);
      return 0;
   }
}
