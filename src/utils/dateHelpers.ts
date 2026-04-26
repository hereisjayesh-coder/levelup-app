import { format } from 'date-fns';

export function formatDate(date: Date | string): string {
   const d = typeof date === 'string' ? new Date(date) : date;
   return format(d, 'MMM d, yyyy');
}

export function formatTime(time: string): string {
   const [hours, minutes] = time.split(':');
   const h = parseInt(hours);
   const ampm = h >= 12 ? 'PM' : 'AM';
   const displayHour = h % 12 || 12;
   return `${displayHour}:${minutes} ${ampm}`;
}

export function getTodayString(): string {
   return format(new Date(), 'yyyy-MM-dd');
}

export function getDateString(date: Date): string {
   return format(date, 'yyyy-MM-dd');
}

export function getDaysSince(startDate: Date): number {
   const now = new Date();
   const diff = now.getTime() - startDate.getTime();
   return Math.floor(diff / (1000 * 60 * 60 * 24));
}

export function getCurrentWeek(startDate: Date): number {
   const days = getDaysSince(startDate);
   return Math.min(12, Math.floor(days / 7) + 1);
}

export function getCurrentPhase(week: number): number {
   if (week <= 3) return 1;
   if (week <= 6) return 2;
   if (week <= 9) return 3;
   return 4;
}

export function getGreeting(): string {
   const hour = new Date().getHours();
   if (hour < 12) return 'Good morning';
   if (hour < 18) return 'Good afternoon';
   return 'Good evening';
}
