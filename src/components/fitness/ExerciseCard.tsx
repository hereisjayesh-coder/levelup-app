import React, { useState } from 'react';
import type { Exercise } from '../../constants/workoutPlans';

interface ExerciseCardProps {
   exercise: Exercise;
   onComplete: (sets: number[]) => void;
   personalRecord?: number;
}

export default function ExerciseCard({ exercise, onComplete, personalRecord }: ExerciseCardProps) {
   const [reps, setReps] = useState<string[]>(Array(exercise.sets).fill(''));
   const [completed, setCompleted] = useState(false);

   const handleRepChange = (setIndex: number, value: string) => {
      const newReps = [...reps];
      newReps[setIndex] = value;
      setReps(newReps);

      // Auto-complete if all sets filled
      const allFilled = newReps.every((r) => r && parseInt(r) > 0);
      if (allFilled) {
         const repsNumbers = newReps.map((r) => parseInt(r));
         onComplete(repsNumbers);
         setCompleted(true);
      }
   };

   const totalReps = reps.reduce((sum, r) => sum + (parseInt(r) || 0), 0);
   const isNewPR = personalRecord && totalReps > personalRecord;

   return (
      <div
         className={`card p-4 transition-all ${completed ? 'border-2 border-green bg-surface2' : ''
            }`}
      >
         <div className="flex items-start justify-between mb-3">
            <div className="flex items-center gap-2">
               <span className="text-3xl">{exercise.emoji}</span>
               <div>
                  <h3 className="text-lg font-semibold text-textPrimary">{exercise.name}</h3>
                  <p className="text-sm text-textSecondary">
                     {exercise.sets} sets × {exercise.repsMin}-{exercise.repsMax} reps
                  </p>
               </div>
            </div>
            {completed && (
               <div className="flex items-center gap-1 text-green">
                  <span className="text-xl">✓</span>
               </div>
            )}
         </div>

         {exercise.notes && (
            <p className="text-xs text-textTertiary mb-3 italic">💡 {exercise.notes}</p>
         )}

         <div className="grid grid-cols-3 gap-2 mb-3">
            {Array.from({ length: exercise.sets }, (_, i) => (
               <div key={i}>
                  <label className="text-xs text-textSecondary block mb-1">Set {i + 1}</label>
                  <input
                     type="number"
                     min="0"
                     placeholder={`${exercise.repsMin}-${exercise.repsMax}`}
                     value={reps[i]}
                     onChange={(e) => handleRepChange(i, e.target.value)}
                     className="input w-full text-center py-2 text-sm"
                  />
               </div>
            ))}
         </div>

         {totalReps > 0 && (
            <div className="flex items-center justify-between text-sm">
               <span className="text-textSecondary">Total: {totalReps} reps</span>
               {personalRecord && (
                  <span className={`font-semibold ${isNewPR ? 'text-yellow' : 'text-textTertiary'}`}>
                     {isNewPR ? '🎉 New PR!' : `PR: ${personalRecord}`}
                  </span>
               )}
            </div>
         )}
      </div>
   );
}
