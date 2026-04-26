import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Flame, ArrowLeft, Trophy } from 'lucide-react';
import { useAuthStore } from '../stores/authStore';
import ExerciseCard from '../components/fitness/ExerciseCard';
import { WORKOUT_PLANS, getCurrentWorkoutDay, type WorkoutDay } from '../constants/workoutPlans';
// Use localStorage service as fallback for Firestore
import * as localStorageService from '../services/localStorageService';

export default function TodaysWorkout() {
   const navigate = useNavigate();
   const { userProfile } = useAuthStore();
   const [currentDay, setCurrentDay] = useState<WorkoutDay | null>(null);
   const [completedExercises, setCompletedExercises] = useState<Record<string, number[]>>({});
   const [totalXP, setTotalXP] = useState(0);

   useEffect(() => {
      if (userProfile) {
         const plan = WORKOUT_PLANS[userProfile.currentWorkoutPlan as keyof typeof WORKOUT_PLANS] || WORKOUT_PLANS.beginner;

         // Determine today's workout day
         const dayName = getCurrentWorkoutDay(null, null); // TODO: Get from user's last workout
         const day = plan.schedule.find((d) => d.name === dayName);

         if (day) {
            setCurrentDay(day);
         }
      }
   }, [userProfile]);

   const handleExerciseComplete = (exerciseName: string, sets: number[]) => {
      setCompletedExercises((prev) => ({
         ...prev,
         [exerciseName]: sets,
      }));

      // Calculate XP (5 XP per rep)
      const reps = sets.reduce((sum, r) => sum + r, 0);
      setTotalXP((prev) => prev + reps * 5);
   };

   const handleFinishWorkout = () => {
      if (!userProfile || !currentDay) return;

      const allExercisesCompleted = currentDay.exercises.length === Object.keys(completedExercises).length;

      if (!allExercisesCompleted) {
         const confirm = window.confirm(
            'You haven\'t completed all exercises. Finish workout anyway?'
         );
         if (!confirm) return;
      }

      try {
         const baseXP = totalXP;
         const bonusXP = 50; // Completion bonus
         const totalEarnedXP = baseXP + bonusXP;

         // Save workout to localStorage (fast & reliable!)
         localStorageService.saveWorkoutLog(
            userProfile.uid,
            currentDay,
            completedExercises,
            totalEarnedXP
         );

         // Update user's total XP
         localStorageService.updateUserXP(userProfile.uid, totalEarnedXP);

         // Show success and redirect
         alert(`🎉 Workout complete! + ${totalEarnedXP} XP earned!\n\nCheck your progress page!`);
         navigate('/fitness/progress');
      } catch (error) {
         console.error('❌ Error saving workout:', error);
         alert(`Error saving workout: ${error instanceof Error ? error.message : 'Unknown error'} `);
      }
   };

   if (!currentDay) {
      return (
         <div className="min-h-screen bg-background flex items-center justify-center">
            <div className="text-center">
               <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4" />
               <p className="text-textSecondary">Loading your workout...</p>
            </div>
         </div>
      );
   }

   if (currentDay.name === 'Rest') {
      return (
         <div className="min-h-screen bg-background p-4">
            <div className="max-w-2xl mx-auto">
               <button
                  onClick={() => navigate('/dashboard')}
                  className="flex items-center gap-2 text-textSecondary hover:text-textPrimary mb-6 transition"
               >
                  <ArrowLeft size={20} />
                  Back to Dashboard
               </button>

               <div className="text-center py-16">
                  <span className="text-8xl mb-4 block">😴</span>
                  <h1 className="text-3xl font-bold text-textPrimary mb-2">Rest Day</h1>
                  <p className="text-textSecondary mb-6">Your muscles grow during rest. Take it easy today!</p>

                  <div className="card max-w-md mx-auto p-6">
                     <h3 className="text-lg font-semibold text-textPrimary mb-3">Recovery Tips</h3>
                     <ul className="text-left text-textSecondary space-y-2 text-sm">
                        <li>💧 Drink plenty of water</li>
                        <li>🥗 Eat protein-rich foods</li>
                        <li>🛌 Get 7-9 hours of sleep</li>
                        <li>🧘 Light stretching or yoga</li>
                        <li>🚶 Easy walk if you want to move</li>
                     </ul>
                  </div>

                  <button
                     onClick={() => navigate('/dashboard')}
                     className="btn-primary mt-6"
                  >
                     Back to Dashboard
                  </button>
               </div>
            </div>
         </div>
      );
   }

   const progress = (Object.keys(completedExercises).length / currentDay.exercises.length) * 100;

   return (
      <div className="min-h-screen bg-background p-4 pb-24">
         <div className="max-w-2xl mx-auto">
            {/* Header */}
            <div className="flex items-center justify-between mb-6">
               <button
                  onClick={() => navigate('/dashboard')}
                  className="flex items-center gap-2 text-textSecondary hover:text-textPrimary transition"
               >
                  <ArrowLeft size={20} />
                  Back
               </button>
               <div className="flex items-center gap-2 text-yellow">
                  <Flame size={20} />
                  <span className="font-semibold">{totalXP} XP</span>
               </div>
            </div>

            {/* Workout Header */}
            <div className="card-gradient mb-6 text-center">
               <span className="text-6xl mb-3 block">{currentDay.emoji}</span>
               <h1 className="text-3xl font-bold text-textPrimary mb-2">
                  {currentDay.name} Day
               </h1>
               <p className="text-textSecondary mb-4">
                  {currentDay.exercises.length} exercises • ~30-40 minutes
               </p>

               {/* Progress Bar */}
               <div className="progress-bar">
                  <div
                     className="progress-fill"
                     style={{ width: `${progress}% ` }}
                  />
               </div>
               <p className="text-sm text-textTertiary mt-2">
                  {Object.keys(completedExercises).length} / {currentDay.exercises.length} completed
               </p>
            </div>

            {/* Exercises */}
            <div className="space-y-4 mb-6">
               {currentDay.exercises.map((exercise) => (
                  <ExerciseCard
                     key={exercise.name}
                     exercise={exercise}
                     onComplete={(sets) => handleExerciseComplete(exercise.name, sets)}
                     personalRecord={undefined} // TODO: Fetch from Firestore
                  />
               ))}
            </div>

            {/* Finish Button */}
            {Object.keys(completedExercises).length > 0 && (
               <div className="fixed bottom-0 left-0 right-0 p-4 bg-background border-t border-border">
                  <div className="max-w-2xl mx-auto">
                     <button
                        onClick={handleFinishWorkout}
                        className="btn-success w-full text-lg"
                        disabled={Object.keys(completedExercises).length === 0}
                     >
                        <Trophy size={20} />
                        Finish Workout
                        <span className="text-sm opacity-90">+{totalXP + 50} XP</span>
                     </button>
                  </div>
               </div>
            )}
         </div>
      </div>
   );
}
