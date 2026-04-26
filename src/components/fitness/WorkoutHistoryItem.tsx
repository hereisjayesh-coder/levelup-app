import { useState } from 'react';
import { ChevronDown, ChevronUp, Flame } from 'lucide-react';
import { Timestamp } from 'firebase/firestore';

interface Exercise {
   name: string;
   sets: number[];
   totalReps: number;
}

interface WorkoutHistoryItemProps {
   workoutDay: 'Push' | 'Pull' | 'Legs';
   exercises: Exercise[];
   totalXP: number;
   date: Timestamp;
}

export default function WorkoutHistoryItem({ workoutDay, exercises, totalXP, date }: WorkoutHistoryItemProps) {
   const [expanded, setExpanded] = useState(false);

   const formatDate = (timestamp: Timestamp) => {
      return timestamp.toDate().toLocaleDateString('en-US', {
         weekday: 'short',
         month: 'short',
         day: 'numeric',
      });
   };

   const formatTime = (timestamp: Timestamp) => {
      return timestamp.toDate().toLocaleTimeString('en-US', {
         hour: 'numeric',
         minute: '2-digit',
      });
   };

   const totalReps = exercises.reduce((sum, ex) => sum + ex.totalReps, 0);

   const dayEmoji = {
      Push: '💪',
      Pull: '🔽',
      Legs: '🦵',
   };

   const dayColor = {
      Push: '#F87171',
      Pull: '#60A5FA',
      Legs: '#34D399',
   };

   return (
      <div className="card p-4">
         <div
            className="flex items-center justify-between cursor-pointer"
            onClick={() => setExpanded(!expanded)}
         >
            <div className="flex items-center gap-3">
               <div className="text-3xl">{dayEmoji[workoutDay]}</div>
               <div>
                  <h3 className="font-semibold text-textPrimary flex items-center gap-2">
                     <span style={{ color: dayColor[workoutDay] }}>{workoutDay} Day</span>
                  </h3>
                  <p className="text-sm text-textSecondary">
                     {formatDate(date)} • {formatTime(date)}
                  </p>
                  <p className="text-xs text-textTertiary mt-1">
                     {exercises.length} exercises • {totalReps} total reps
                  </p>
               </div>
            </div>

            <div className="flex items-center gap-3">
               <div className="flex items-center gap-1 text-yellow">
                  <Flame size={16} />
                  <span className="font-semibold text-sm">{totalXP} XP</span>
               </div>
               {expanded ? <ChevronUp size={20} className="text-textSecondary" /> : <ChevronDown size={20} className="text-textSecondary" />}
            </div>
         </div>

         {expanded && (
            <div className="mt-4 pt-4 border-t border-border space-y-2">
               {exercises.map((exercise, idx) => (
                  <div key={idx} className="flex items-center justify-between text-sm">
                     <span className="text-textPrimary">{exercise.name}</span>
                     <div className="flex items-center gap-2">
                        <span className="text-textSecondary">
                           {exercise.sets.join(', ')} reps
                        </span>
                        <span className="text-primary font-semibold">
                           {exercise.totalReps} total
                        </span>
                     </div>
                  </div>
               ))}
            </div>
         )}
      </div>
   );
}
