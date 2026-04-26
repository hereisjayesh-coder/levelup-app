import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '../../stores/authStore';
import { createUserProfile } from '../../services/auth';
import { Button } from '../../components/shared/Button';
import { Card } from '../../components/shared/Card';
import toast from 'react-hot-toast';

export default function Onboarding() {
   const { user, setUserProfile } = useAuthStore();
   const navigate = useNavigate();
   const [step, setStep] = useState(1);
   const [isLoading, setIsLoading] = useState(false);

   const [formData, setFormData] = useState({
      name: user?.displayName || '',
      startDate: new Date(),
      maxPullUps: 0,
      maxPushUps: 0,
      targetRole: 'Data Analyst',
   });

   const handleComplete = async () => {
      if (!user) return;

      setIsLoading(true);
      try {
         // Determine fitness level based on numbers
         let fitnessLevel: 'beginner' | 'intermediate' | 'advanced' = 'beginner';
         if (formData.maxPullUps >= 8 || formData.maxPushUps >= 30) {
            fitnessLevel = 'advanced';
         } else if (formData.maxPullUps >= 4 || formData.maxPushUps >= 15) {
            fitnessLevel = 'intermediate';
         }

         const profile = await createUserProfile(user, {
            name: formData.name,
            fitnessLevel,
            targetRole: formData.targetRole,
         });

         setUserProfile(profile);
         toast.success('Welcome to LevelUp! 🎉');
         navigate('/dashboard');
      } catch (error: any) {
         console.error('Onboarding error:', error);
         toast.error('Failed to complete setup');
      } finally {
         setIsLoading(false);
      }
   };

   if (step === 1) {
      return (
         <div className="min-h-screen bg-background flex items-center justify-center px-4">
            <Card className="max-w-lg w-full space-y-6">
               <div className="text-center">
                  <h2 className="text-3xl font-bold mb-2">Welcome! 👋</h2>
                  <p className="text-textSecondary">Let's set up your personal leveling system</p>
               </div>

               <div className="space-y-4">
                  <div>
                     <label className="block text-sm font-medium mb-2">Your Name</label>
                     <input
                        type="text"
                        className="input w-full"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="Enter your name"
                     />
                  </div>

                  <div>
                     <label className="block text-sm font-medium mb-2">Target Role</label>
                     <input
                        type="text"
                        className="input w-full"
                        value={formData.targetRole}
                        onChange={(e) => setFormData({ ...formData, targetRole: e.target.value })}
                        placeholder="e.g., Data Analyst"
                     />
                  </div>
               </div>

               <Button variant="gold" onClick={() => setStep(2)} className="w-full">
                  Next: Fitness Assessment →
               </Button>
            </Card>
         </div>
      );
   }

   if (step === 2) {
      return (
         <div className="min-h-screen bg-background flex items-center justify-center px-4">
            <Card className="max-w-lg w-full space-y-6">
               <div className="text-center">
                  <h2 className="text-3xl font-bold mb-2">Quick Fitness Check 💪</h2>
                  <p className="text-textSecondary">This helps us assign the right workout plan</p>
               </div>

               <div className="space-y-4">
                  <div>
                     <label className="block text-sm font-medium mb-2">
                        How many pull-ups can you do right now?
                     </label>
                     <input
                        type="number"
                        className="input w-full"
                        value={formData.maxPullUps}
                        onChange={(e) => setFormData({ ...formData, maxPullUps: parseInt(e.target.value) || 0 })}
                        min="0"
                        placeholder="0"
                     />
                  </div>

                  <div>
                     <label className="block text-sm font-medium mb-2">
                        How many push-ups in one set?
                     </label>
                     <input
                        type="number"
                        className="input w-full"
                        value={formData.maxPushUps}
                        onChange={(e) => setFormData({ ...formData, maxPushUps: parseInt(e.target.value) || 0 })}
                        min="0"
                        placeholder="0"
                     />
                  </div>

                  <div className="bg-surface2 rounded-lg p-4 text-sm text-textSecondary">
                     <p className="font-semibold mb-2">Your plan will be:</p>
                     <p>
                        {formData.maxPullUps >= 8 || formData.maxPushUps >= 30
                           ? '🔥 Advanced - Ready for intense training!'
                           : formData.maxPullUps >= 4 || formData.maxPushUps >= 15
                              ? '💪 Intermediate - Building strength!'
                              : '🌱 Beginner - Starting your journey!'}
                     </p>
                  </div>
               </div>

               <div className="flex gap-3">
                  <Button variant="secondary" onClick={() => setStep(1)} className="flex-1">
                     ← Back
                  </Button>
                  <Button variant="gold" onClick={handleComplete} isLoading={isLoading} className="flex-1">
                     Complete Setup! 🎉
                  </Button>
               </div>
            </Card>
         </div>
      );
   }

   return null;
}
