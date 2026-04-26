import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { doc, setDoc, getDoc, Timestamp } from 'firebase/firestore';
import { db } from '../services/firebaseInit';
import { useAuthStore } from '../stores/authStore';

import { Card } from '../components/shared/Card';
import { Button } from '../components/shared/Button';
import { calculateDailyLogXP, calculateCompletionPercentage } from '../services/xpCalculator';
import { updateUserProfile } from '../services/auth';
import { getTodayString } from '../utils/dateHelpers';
import type { DailyLog as DailyLogType } from '../types/dailyLog';
import { ArrowLeft, Save } from 'lucide-react';
import toast from 'react-hot-toast';

export default function DailyLog() {
   const { userProfile, setUserProfile } = useAuthStore();
   const navigate = useNavigate();
   const [saving, setSaving] = useState(false);
   const [formData, setFormData] = useState<Partial<DailyLogType>>({
      wakeUpTime: '09:30',
      exercised: false,
      exerciseMinutes: 0,
      studyMinutes: 30,
      studyTopics: [],
      communicationTask: '',
      mood: 7,
      wentToWork: true,
      talkToColleague: false,
      talkedToNewPerson: false,
      spokeEnglish: false,
      wins: '',
      blockers: '',
   });

   const studyTopicOptions = ['Power BI', 'SQL', 'Python', 'Excel', 'Statistics', 'ML', 'Communication', 'Other'];

   useEffect(() => {
      // Load today's log if it exists
      const loadTodayLog = async () => {
         if (!userProfile) return;

         const todayString = getTodayString();
         const logRef = doc(db, 'users', userProfile.uid, 'dailyLogs', todayString);
         const logSnap = await getDoc(logRef);

         if (logSnap.exists()) {
            const existingLog = logSnap.data() as DailyLogType;
            setFormData(existingLog);
            toast('Editing today\'s log', { icon: '📝' });
         }
      };

      loadTodayLog();
   }, [userProfile]);

   const toggleTopic = (topic: string) => {
      const topics = formData.studyTopics || [];
      if (topics.includes(topic)) {
         setFormData({ ...formData, studyTopics: topics.filter(t => t !== topic) });
      } else {
         setFormData({ ...formData, studyTopics: [...topics, topic] });
      }
   };

   const xpPreview = calculateDailyLogXP(formData);
   const completionPercentage = calculateCompletionPercentage(formData);

   const handleSave = async () => {
      if (!userProfile) return;

      // Validate required fields
      if (!formData.wins || !formData.blockers) {
         toast.error('Please fill in your wins and blockers');
         return;
      }

      setSaving(true);
      try {
         const todayString = getTodayString();
         const logRef = doc(db, 'users', userProfile.uid, 'dailyLogs', todayString);

         const logData: DailyLogType = {
            date: todayString,
            wakeUpTime: formData.wakeUpTime || '09:30',
            exercised: formData.exercised || false,
            exerciseMinutes: formData.exerciseMinutes || 0,
            studyMinutes: formData.studyMinutes || 0,
            studyTopics: formData.studyTopics || [],
            communicationTask: formData.communicationTask || '',
            mood: formData.mood || 5,
            wentToWork: formData.wentToWork ?? true,
            talkToColleague: formData.talkToColleague || false,
            talkedToNewPerson: formData.talkedToNewPerson || false,
            spokeEnglish: formData.spokeEnglish || false,
            wins: formData.wins || '',
            blockers: formData.blockers || '',
            xpEarned: xpPreview,
            completionPercentage,
            createdAt: Timestamp.now(),
            updatedAt: Timestamp.now(),
         };

         // Save the log
         await setDoc(logRef, logData);

         // Update user profile XP and streak
         const newTotalXP = userProfile.totalXP + xpPreview;
         const newStreak = userProfile.streak + 1;
         const newLongestStreak = Math.max(newStreak, userProfile.longestStreak);

         await updateUserProfile(userProfile.uid, {
            totalXP: newTotalXP,
            streak: newStreak,
            longestStreak: newLongestStreak,
         });

         setUserProfile({
            ...userProfile,
            totalXP: newTotalXP,
            streak: newStreak,
            longestStreak: newLongestStreak,
         });

         toast.success(`Log saved! +${xpPreview} XP 🎉`);
         navigate('/dashboard');
      } catch (error: any) {
         console.error('Error saving log:', error);
         toast.error('Failed to save log');
      } finally {
         setSaving(false);
      }
   };

   return (
      <div className="min-h-screen bg-background pb-20">
         {/* Header */}
         <header className="bg-surface border-b border-border px-4 py-4 sticky top-0 z-10">
            <div className="max-w-2xl mx-auto flex items-center justify-between">
               <button
                  onClick={() => navigate('/dashboard')}
                  className="flex items-center gap-2 text-textSecondary hover:text-textPrimary transition-colors"
               >
                  <ArrowLeft size={20} />
                  Back
               </button>
               <h1 className="text-xl font-bold">Daily Log</h1>
               <div className="w-16" /> {/* Spacer for centering */}
            </div>
         </header>

         {/* Content */}
         <main className="max-w-2xl mx-auto px-4 py-6 space-y-6">
            {/* Current Date */}
            <div className="text-center">
               <p className="text-sm text-textSecondary">Today</p>
               <p className="text-lg font-semibold">{new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}</p>
            </div>

            {/* Morning Check */}
            <Card>
               <h3 className="text-lg font-bold mb-4">Morning Check</h3>
               <div className="space-y-4">
                  <div>
                     <label className="block text-sm font-medium mb-2">Wake Up Time</label>
                     <input
                        type="time"
                        className="input w-full"
                        value={formData.wakeUpTime}
                        onChange={(e) => setFormData({ ...formData, wakeUpTime: e.target.value })}
                     />
                     <p className="text-xs text-textSecondary mt-1">
                        {formData.wakeUpTime && formData.wakeUpTime <= '09:30' ? '✅ On time! +20 XP' : 'Before 9:30 AM for bonus XP'}
                     </p>
                  </div>

                  <div className="flex items-center justify-between p-3 bg-surface2 rounded-lg">
                     <span className="font-medium">Did you exercise today?</span>
                     <button
                        onClick={() => setFormData({ ...formData, exercised: !formData.exercised })}
                        className={`px-6 py-2 rounded-lg font-semibold transition-colors ${formData.exercised
                           ? 'bg-accent text-white'
                           : 'bg-surface border border-border text-textSecondary'
                           }`}
                     >
                        {formData.exercised ? 'Yes ✓' : 'No'}
                     </button>
                  </div>

                  {formData.exercised && (
                     <div>
                        <label className="block text-sm font-medium mb-2">Exercise Duration (minutes)</label>
                        <input
                           type="number"
                           className="input w-full"
                           value={formData.exerciseMinutes}
                           onChange={(e) => setFormData({ ...formData, exerciseMinutes: parseInt(e.target.value) || 0 })}
                           min="0"
                           placeholder="30"
                        />
                     </div>
                  )}
               </div>
            </Card>

            {/* Study Session */}
            <Card>
               <h3 className="text-lg font-bold mb-4">Study Session</h3>
               <div className="space-y-4">
                  <div>
                     <label className="block text-sm font-medium mb-2">
                        Study Time: {formData.studyMinutes} minutes
                     </label>
                     <input
                        type="range"
                        className="w-full"
                        min="0"
                        max="180"
                        step="15"
                        value={formData.studyMinutes}
                        onChange={(e) => setFormData({ ...formData, studyMinutes: parseInt(e.target.value) })}
                     />
                     <div className="flex justify-between text-xs text-textSecondary mt-1">
                        <span>0 min</span>
                        <span>90 min</span>
                        <span>180 min</span>
                     </div>
                     {formData.studyMinutes >= 90 && (
                        <p className="text-xs text-success mt-2">🔥 90+ minutes! +100 XP</p>
                     )}
                  </div>

                  <div>
                     <label className="block text-sm font-medium mb-2">What did you study?</label>
                     <div className="flex flex-wrap gap-2">
                        {studyTopicOptions.map((topic) => (
                           <button
                              key={topic}
                              onClick={() => toggleTopic(topic)}
                              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${formData.studyTopics?.includes(topic)
                                 ? 'bg-primary text-white'
                                 : 'bg-surface2 text-textSecondary hover:bg-surface border border-border'
                                 }`}
                           >
                              {topic}
                           </button>
                        ))}
                     </div>
                  </div>
               </div>
            </Card>

            {/* Communication */}
            <Card>
               <h3 className="text-lg font-bold mb-4">Communication</h3>
               <div className="space-y-4">
                  <div>
                     <label className="block text-sm font-medium mb-2">Communication task done today</label>
                     <input
                        type="text"
                        className="input w-full"
                        value={formData.communicationTask}
                        onChange={(e) => setFormData({ ...formData, communicationTask: e.target.value })}
                        placeholder="e.g., Called customer support, asked a question in English..."
                     />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                     <div className="flex items-center gap-2 p-3 bg-surface2 rounded-lg">
                        <input
                           type="checkbox"
                           id="newPerson"
                           checked={formData.talkedToNewPerson}
                           onChange={(e) => setFormData({ ...formData, talkedToNewPerson: e.target.checked })}
                           className="w-5 h-5"
                        />
                        <label htmlFor="newPerson" className="text-sm">Talked to new person</label>
                     </div>
                     <div className="flex items-center gap-2 p-3 bg-surface2 rounded-lg">
                        <input
                           type="checkbox"
                           id="english"
                           checked={formData.spokeEnglish}
                           onChange={(e) => setFormData({ ...formData, spokeEnglish: e.target.checked })}
                           className="w-5 h-5"
                        />
                        <label htmlFor="english" className="text-sm">Spoke English</label>
                     </div>
                  </div>
               </div>
            </Card>

            {/* Work */}
            <Card>
               <h3 className="text-lg font-bold mb-4">Work</h3>
               <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 bg-surface2 rounded-lg">
                     <span className="font-medium">Worked today?</span>
                     <button
                        onClick={() => setFormData({ ...formData, wentToWork: !formData.wentToWork })}
                        className={`px-6 py-2 rounded-lg font-semibold transition-colors ${formData.wentToWork
                           ? 'bg-success text-white'
                           : 'bg-surface border border-border text-textSecondary'
                           }`}
                     >
                        {formData.wentToWork ? 'Yes ✓' : 'No'}
                     </button>
                  </div>

                  {formData.wentToWork && (
                     <div className="flex items-center gap-2 p-3 bg-surface2 rounded-lg">
                        <input
                           type="checkbox"
                           id="colleague"
                           checked={formData.talkToColleague}
                           onChange={(e) => setFormData({ ...formData, talkToColleague: e.target.checked })}
                           className="w-5 h-5"
                        />
                        <label htmlFor="colleague" className="text-sm">Talked to colleague</label>
                     </div>
                  )}
               </div>
            </Card>

            {/* End of Day Reflection */}
            <Card>
               <h3 className="text-lg font-bold mb-4">End of Day Reflection</h3>
               <div className="space-y-4">
                  <div>
                     <label className="block text-sm font-medium mb-2">
                        Mood today: {['😔', '😕', '😐', '🙂', '😊', '😄', '😁', '🤩', '🔥', '🚀'][formData.mood - 1] || '😐'} ({formData.mood}/10)
                     </label>
                     <input
                        type="range"
                        className="w-full"
                        min="1"
                        max="10"
                        value={formData.mood}
                        onChange={(e) => setFormData({ ...formData, mood: parseInt(e.target.value) })}
                     />
                     <div className="flex justify-between text-xs text-textSecondary mt-1">
                        <span>1</span>
                        <span>5</span>
                        <span>10</span>
                     </div>
                  </div>

                  <div>
                     <label className="block text-sm font-medium mb-2">One win today *</label>
                     <textarea
                        className="input w-full min-h-[80px]"
                        value={formData.wins}
                        onChange={(e) => setFormData({ ...formData, wins: e.target.value })}
                        placeholder="What went well today? Even small wins count!"
                        required
                     />
                  </div>

                  <div>
                     <label className="block text-sm font-medium mb-2">What stopped you? *</label>
                     <textarea
                        className="input w-full min-h-[80px]"
                        value={formData.blockers}
                        onChange={(e) => setFormData({ ...formData, blockers: e.target.value })}
                        placeholder="Be specific. 'Lazy' is not an answer - dig deeper."
                        required
                     />
                  </div>
               </div>
            </Card>

            {/* XP Preview */}
            <Card className="bg-gradient-to-r from-gold/20 to-accent/20 border border-gold">
               <div className="text-center space-y-2">
                  <p className="text-sm text-textSecondary">XP You'll Earn</p>
                  <p className="text-4xl font-bold text-gold">+{xpPreview} XP</p>
                  <p className="text-sm text-textSecondary">
                     Completion: {completionPercentage}%
                  </p>
               </div>
            </Card>

            {/* Save Button */}
            <Button
               variant="gold"
               onClick={handleSave}
               isLoading={saving}
               className="w-full text-lg gap-2"
            >
               <Save size={20} />
               Save Log (+{xpPreview} XP)
            </Button>

            <div className="h-8" /> {/* Bottom spacing */}
         </main>
      </div >
   );
}
