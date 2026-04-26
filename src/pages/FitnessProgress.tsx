import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, TrendingUp, Trophy, Dumbbell, Activity, Calendar } from 'lucide-react';
import { useAuthStore } from '../stores/authStore';
import { updateDoc, doc } from 'firebase/firestore';
import { db } from '../services/firebaseInit';
import {
   getWorkoutHistory,
   getPersonalRecords,
   checkPlanUpgrade,
   getWorkoutStats,
   type WorkoutLog,
   type PersonalRecords,
} from '../services/fitnessService';
import { WORKOUT_PLANS } from '../constants/workoutPlans';
// Use localStorage service as fallback for Firestore
import * as localStorageService from '../services/localStorageService';
import PRCard from '../components/fitness/PRCard';
import WorkoutHistoryItem from '../components/fitness/WorkoutHistoryItem';
import PlanUpgradeBanner from '../components/fitness/PlanUpgradeBanner';

export default function FitnessProgress() {
   const navigate = useNavigate();
   const { userProfile } = useAuthStore();
   const [loading, setLoading] = useState(true);
   const [workoutHistory, setWorkoutHistory] = useState<WorkoutLog[]>([]);
   const [personalRecords, setPersonalRecords] = useState<PersonalRecords>({});
   const [stats, setStats] = useState({ totalWorkouts: 0, totalReps: 0, lastWorkoutDate: null });
   const [upgradeInfo, setUpgradeInfo] = useState<{
      canUpgrade: boolean;
      nextPlan?: 'intermediate' | 'advanced';
      message?: string;
   }>({ canUpgrade: false });

   useEffect(() => {
      if (userProfile) {
         loadData();
      }
   }, [userProfile]);

   const loadData = () => {
      if (!userProfile) return;

      setLoading(true);
      try {
         // Load data from localStorage (instant!)
         const history = localStorageService.getWorkoutLogs(userProfile.uid);
         const records = localStorageService.getPersonalRecords(userProfile.uid);
         const workoutStats = localStorageService.getWorkoutStats(userProfile.uid);

         // Convert localStorage format to expected format
         const formattedHistory = history.slice(-10).reverse();
         const formattedRecords: any = {};
         Object.entries(records).forEach(([name, record]) => {
            formattedRecords[name] = {
               maxReps: record.maxReps,
               date: { seconds: new Date(record.date).getTime() / 1000 },
            };
         });

         setWorkoutHistory(formattedHistory as any);
         setPersonalRecords(formattedRecords);
         setStats({
            ...workoutStats,
            lastWorkoutDate: workoutStats.lastWorkoutDate
               ? { seconds: new Date(workoutStats.lastWorkoutDate).getTime() / 1000 }
               : null,
         } as any);

         // Check for plan upgrade (TODO: implement check logic)
         setUpgradeInfo({ canUpgrade: false });
      } catch (error) {
         console.error('Error loading progress data:', error);
      } finally {
         setLoading(false);
      }
   };

   const handleUpgrade = async () => {
      if (!userProfile || !upgradeInfo.nextPlan) return;

      try {
         const userRef = doc(db, 'users', userProfile.uid);
         await updateDoc(userRef, {
            currentWorkoutPlan: upgradeInfo.nextPlan,
         });

         alert(`🎉 Upgraded to ${upgradeInfo.nextPlan.charAt(0).toUpperCase() + upgradeInfo.nextPlan.slice(1)}!`);
         window.location.reload(); // Reload to update all data
      } catch (error) {
         console.error('Error upgrading plan:', error);
         alert('Error upgrading plan. Please try again.');
      }
   };

   const formatDaysAgo = (date: any) => {
      if (!date) return 'Never';
      const days = Math.floor((Date.now() - date.seconds * 1000) / (1000 * 60 * 60 * 24));
      if (days === 0) return 'Today';
      if (days === 1) return 'Yesterday';
      return `${days} days ago`;
   };

   if (loading) {
      return (
         <div className="min-h-screen bg-background flex items-center justify-center">
            <div className="text-center">
               <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4" />
               <p className="text-textSecondary">Loading your progress...</p>
            </div>
         </div>
      );
   }

   const currentPlanName = userProfile?.currentWorkoutPlan || 'beginner';
   const currentPlan = WORKOUT_PLANS[currentPlanName as keyof typeof WORKOUT_PLANS];

   // Get unique exercises from current plan for PR display
   const allExercises = currentPlan.schedule
      .flatMap((day) => day.exercises)
      .reduce((acc, ex) => {
         if (!acc.find((e) => e.name === ex.name)) {
            acc.push(ex);
         }
         return acc;
      }, [] as any[]);

   const isRecent = (date: any) => {
      const days = Math.floor((Date.now() - date.seconds * 1000) / (1000 * 60 * 60 * 24));
      return days <= 7;
   };

   return (
      <div className="min-h-screen bg-background p-4 pb-24">
         <div className="max-w-4xl mx-auto">
            {/* Header */}
            <div className="flex items-center justify-between mb-6">
               <button
                  onClick={() => navigate('/dashboard')}
                  className="flex items-center gap-2 text-textSecondary hover:text-textPrimary transition"
               >
                  <ArrowLeft size={20} />
                  Back to Dashboard
               </button>
               <button
                  onClick={() => navigate('/workout')}
                  className="btn-primary text-sm"
               >
                  <Dumbbell size={16} />
                  Today's Workout
               </button>
            </div>

            <h1 className="text-3xl font-bold text-textPrimary mb-6 flex items-center gap-2">
               <TrendingUp size={28} />
               Progress
            </h1>

            {/* Upgrade Banner */}
            {upgradeInfo.canUpgrade && upgradeInfo.message && upgradeInfo.nextPlan && (
               <div className="mb-6">
                  <PlanUpgradeBanner
                     currentPlan={currentPlanName as any}
                     nextPlan={upgradeInfo.nextPlan}
                     message={upgradeInfo.message}
                     onUpgrade={handleUpgrade}
                  />
               </div>
            )}

            {/* Stats Overview */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
               <div className="card p-4 text-center">
                  <Dumbbell size={24} className="mx-auto mb-2 text-primary" />
                  <div className="text-2xl font-bold text-textPrimary">{stats.totalWorkouts}</div>
                  <p className="text-xs text-textSecondary">Total Workouts</p>
               </div>
               <div className="card p-4 text-center">
                  <Activity size={24} className="mx-auto mb-2 text-green" />
                  <div className="text-2xl font-bold text-textPrimary">{stats.totalReps}</div>
                  <p className="text-xs text-textSecondary">Total Reps</p>
               </div>
               <div className="card p-4 text-center">
                  <Trophy size={24} className="mx-auto mb-2 text-yellow" />
                  <div className="text-2xl font-bold text-textPrimary">{Object.keys(personalRecords).length}</div>
                  <p className="text-xs text-textSecondary">Personal Records</p>
               </div>
               <div className="card p-4 text-center">
                  <Calendar size={24} className="mx-auto mb-2 text-purple" />
                  <div className="text-sm font-bold text-textPrimary">{formatDaysAgo(stats.lastWorkoutDate)}</div>
                  <p className="text-xs text-textSecondary">Last Workout</p>
               </div>
            </div>

            {/* Current Plan Badge */}
            <div className="card p-4 mb-6 text-center">
               <div className="flex items-center justify-center gap-2">
                  <span className="text-2xl">💪</span>
                  <div>
                     <h3 className="text-lg font-semibold text-textPrimary">
                        {currentPlan.name}
                     </h3>
                     <p className="text-sm text-textSecondary">{currentPlan.description}</p>
                  </div>
               </div>
            </div>

            {/* Personal Records */}
            <div className="mb-6">
               <h2 className="text-xl font-bold text-textPrimary mb-4 flex items-center gap-2">
                  <Trophy size={20} className="text-yellow" />
                  Personal Records
               </h2>

               {Object.keys(personalRecords).length === 0 ? (
                  <div className="card p-8 text-center">
                     <Trophy size={48} className="mx-auto mb-3 text-textTertiary" />
                     <p className="text-textSecondary">No personal records yet</p>
                     <p className="text-sm text-textTertiary mt-1">
                        Complete your first workout to start tracking!
                     </p>
                     <button
                        onClick={() => navigate('/workout')}
                        className="btn-primary mt-4"
                     >
                        Start a Workout
                     </button>
                  </div>
               ) : (
                  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
                     {allExercises.map((exercise) => {
                        const record = personalRecords[exercise.name];
                        if (!record) return null;

                        return (
                           <PRCard
                              key={exercise.name}
                              exerciseName={exercise.name}
                              emoji={exercise.emoji}
                              maxReps={record.maxReps}
                              date={record.date}
                              isRecent={isRecent(record.date)}
                           />
                        );
                     })}
                  </div>
               )}
            </div>

            {/* Workout History */}
            <div>
               <h2 className="text-xl font-bold text-textPrimary mb-4 flex items-center gap-2">
                  <Activity size={20} className="text-primary" />
                  Workout History
               </h2>

               {workoutHistory.length === 0 ? (
                  <div className="card p-8 text-center">
                     <Activity size={48} className="mx-auto mb-3 text-textTertiary" />
                     <p className="text-textSecondary">No workout history yet</p>
                     <p className="text-sm text-textTertiary mt-1">
                        Your completed workouts will appear here
                     </p>
                  </div>
               ) : (
                  <div className="space-y-3">
                     {workoutHistory.map((workout, idx) => (
                        <WorkoutHistoryItem
                           key={idx}
                           workoutDay={workout.workoutDay}
                           exercises={workout.exercises}
                           totalXP={workout.totalXP}
                           date={workout.date}
                        />
                     ))}
                  </div>
               )}
            </div>
         </div>
      </div>
   );
}
