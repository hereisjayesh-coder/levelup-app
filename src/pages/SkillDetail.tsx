import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, BookOpen, Trophy, Clock, ExternalLink, Play } from 'lucide-react';
import { useAuthStore } from '../stores/authStore';
import { SKILLS } from '../constants/skills';
import * as skillsService from '../services/skillsService';

export default function SkillDetail() {
   const { skillId } = useParams<{ skillId: string }>();
   const navigate = useNavigate();
   const { userProfile } = useAuthStore();
   const [progress, setProgress] = useState<any>(null);
   const [practiceLogs, setPracticeLogs] = useState<any[]>([]);
   const [showPracticeModal, setShowPracticeModal] = useState(false);
   const [practiceForm, setPracticeForm] = useState({ duration: 30, notes: '' });

   const skill = skillId ? SKILLS[skillId] : null;

   useEffect(() => {
      if (userProfile && skillId) {
         loadSkillData();
      }
   }, [userProfile, skillId]);

   const loadSkillData = () => {
      if (!userProfile || !skillId) return;

      const skillProgress = skillsService.getSkillProgress(userProfile.uid, skillId);
      const logs = skillsService.getPracticeLogs(userProfile.uid, skillId);

      setProgress(skillProgress);
      setPracticeLogs(logs);
   };

   const handleLogPractice = () => {
      if (!userProfile || !skillId) return;

      try {
         skillsService.logPractice(
            userProfile.uid,
            skillId,
            practiceForm.duration,
            practiceForm.notes
         );

         setShowPracticeModal(false);
         setPracticeForm({ duration: 30, notes: '' });
         loadSkillData();
         alert(`🎉 +${practiceForm.duration * 2} XP earned!`);
      } catch (error) {
         alert('Error logging practice');
      }
   };

   const handleCompleteMilestone = (milestoneTitle: string, xp: number) => {
      if (!userProfile || !skillId) return;

      try {
         skillsService.completeMilestone(userProfile.uid, skillId, milestoneTitle, xp);
         loadSkillData();
         alert(`🏆 Milestone completed! +${xp} XP`);
      } catch (error) {
         alert('Error completing milestone');
      }
   };

   if (!skill) {
      return (
         <div className="min-h-screen bg-background flex items-center justify-center">
            <div className="text-center">
               <p className="text-textSecondary">Skill not found</p>
               <button onClick={() => navigate('/skills')} className="btn-primary mt-4">
                  Back to Skills
               </button>
            </div>
         </div>
      );
   }

   return (
      <div className="min-h-screen bg-background p-4 pb-24">
         <div className="max-w-4xl mx-auto">
            {/* Header */}
            <div className="flex items-center justify-between mb-6">
               <button
                  onClick={() => navigate('/skills')}
                  className="flex items-center gap-2 text-textSecondary hover:text-textPrimary transition"
               >
                  <ArrowLeft size={20} />
                  Back to Skills
               </button>
            </div>

            {/* Skill Header */}
            <div className="card p-6 mb-6">
               <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-4">
                     <span className="text-5xl">{skill.emoji}</span>
                     <div>
                        <h1 className="text-3xl font-bold text-textPrimary">{skill.name}</h1>
                        <p className="text-textSecondary">{skill.description}</p>
                     </div>
                  </div>
                  {progress && (
                     <div className="text-right">
                        <div className="text-2xl font-bold text-primary capitalize">{progress.level}</div>
                        <div className="text-sm text-textSecondary">{progress.xp} XP</div>
                     </div>
                  )}
               </div>

               <button onClick={() => setShowPracticeModal(true)} className="btn-primary w-full">
                  <Play size={20} />
                  Log Practice Session
               </button>
            </div>

            {/* Learning Path */}
            <div className="card p-6 mb-6">
               <h2 className="text-xl font-bold text-textPrimary mb-4 flex items-center gap-2">
                  <BookOpen size={20} />
                  Learning Path
               </h2>
               <div className="space-y-3">
                  {Object.entries(skill.levels).map(([level, description]) => (
                     <div
                        key={level}
                        className={`p-4 rounded-lg border-2 ${progress?.level === level
                           ? 'border-primary bg-primary/10'
                           : 'border-surface2 bg-surface1'
                           }`}
                     >
                        <div className="flex items-center gap-2 mb-2">
                           {progress?.level === level && <span className="text-primary">→</span>}
                           <span className="font-semibold text-textPrimary capitalize">{level}</span>
                           {progress &&
                              ['beginner', 'intermediate', 'advanced', 'expert'].indexOf(progress.level) >
                              ['beginner', 'intermediate', 'advanced', 'expert'].indexOf(level) && (
                                 <span className="text-green text-sm">✓ Completed</span>
                              )}
                        </div>
                        <p className="text-sm text-textSecondary">{description}</p>
                     </div>
                  ))}
               </div>
            </div>

            {/* Milestones */}
            <div className="card p-6 mb-6">
               <h2 className="text-xl font-bold text-textPrimary mb-4 flex items-center gap-2">
                  <Trophy size={20} className="text-yellow" />
                  Milestones
               </h2>
               <div className="space-y-3">
                  {skill.milestones.map((milestone) => {
                     const isCompleted = progress?.completedMilestones.includes(milestone.title);
                     return (
                        <div
                           key={milestone.title}
                           className={`p-4 rounded-lg border-2 ${isCompleted ? 'border-green bg-green/10' : 'border-surface2 bg-surface1'
                              }`}
                        >
                           <div className="flex items-start justify-between">
                              <div className="flex-1">
                                 <div className="flex items-center gap-2 mb-1">
                                    {isCompleted && <span className="text-green">✓</span>}
                                    <h3 className="font-semibold text-textPrimary">{milestone.title}</h3>
                                 </div>
                                 <p className="text-sm text-textSecondary mb-2">{milestone.description}</p>
                                 <span className="text-xs font-semibold text-primary">+{milestone.xp} XP</span>
                              </div>
                              {!isCompleted && (
                                 <button
                                    onClick={() => handleCompleteMilestone(milestone.title, milestone.xp)}
                                    className="btn-secondary text-sm ml-4"
                                 >
                                    Mark Complete
                                 </button>
                              )}
                           </div>
                        </div>
                     );
                  })}
               </div>
            </div>

            {/* Resources */}
            <div className="card p-6 mb-6">
               <h2 className="text-xl font-bold text-textPrimary mb-4 flex items-center gap-2">
                  <BookOpen size={20} />
                  Learning Resources
               </h2>
               <div className="grid gap-3">
                  {skill.resources.map((resource, idx) => (
                     <a
                        key={idx}
                        href={resource.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="card p-4 hover:bg-surface2 transition flex items-center justify-between"
                     >
                        <div>
                           <div className="font-semibold text-textPrimary mb-1">{resource.title}</div>
                           <div className="text-sm text-textSecondary capitalize flex items-center gap-2">
                              {resource.type}
                              {resource.duration && <span>• {resource.duration}</span>}
                           </div>
                        </div>
                        <ExternalLink size={20} className="text-textSecondary" />
                     </a>
                  ))}
               </div>
            </div>

            {/* Practice History */}
            <div className="card p-6">
               <h2 className="text-xl font-bold text-textPrimary mb-4 flex items-center gap-2">
                  <Clock size={20} />
                  Practice History
               </h2>
               {practiceLogs.length === 0 ? (
                  <p className="text-textSecondary text-center py-8">No practice logged yet</p>
               ) : (
                  <div className="space-y-3">
                     {practiceLogs.slice(-10).reverse().map((log) => (
                        <div key={log.id} className="border-l-4 border-primary pl-4 py-2">
                           <div className="flex justify-between items-start mb-1">
                              <span className="text-sm text-textSecondary">
                                 {new Date(log.date).toLocaleDateString()}
                              </span>
                              <span className="text-sm font-semibold text-primary">+{log.xpEarned} XP</span>
                           </div>
                           <div className="text-sm text-textPrimary mb-1">{log.duration} minutes</div>
                           {log.notes && <p className="text-sm text-textSecondary italic">{log.notes}</p>}
                        </div>
                     ))}
                  </div>
               )}
            </div>

            {/* Practice Modal */}
            {showPracticeModal && (
               <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
                  <div className="bg-background rounded-lg p-6 max-w-md w-full">
                     <h2 className="text-2xl font-bold text-textPrimary mb-4">Log Practice Session</h2>

                     <div className="mb-4">
                        <label className="block text-sm font-semibold text-textPrimary mb-2">
                           Duration (minutes)
                        </label>
                        <input
                           type="number"
                           value={practiceForm.duration}
                           onChange={(e) =>
                              setPracticeForm({ ...practiceForm, duration: parseInt(e.target.value) || 0 })
                           }
                           className="w-full px-4 py-2 rounded bg-surface1 border-2 border-surface2 text-textPrimary focus:border-primary outline-none"
                           min="1"
                           max="480"
                        />
                        <p className="text-xs text-textSecondary mt-1">
                           You'll earn {practiceForm.duration * 2} XP (2 XP per minute)
                        </p>
                     </div>

                     <div className="mb-6">
                        <label className="block text-sm font-semibold text-textPrimary mb-2">
                           Notes (optional)
                        </label>
                        <textarea
                           value={practiceForm.notes}
                           onChange={(e) => setPracticeForm({ ...practiceForm, notes: e.target.value })}
                           className="w-full px-4 py-2 rounded bg-surface1 border-2 border-surface2 text-textPrimary focus:border-primary outline-none resize-none"
                           rows={3}
                           placeholder="What did you learn or practice?"
                        />
                     </div>

                     <div className="flex gap-3">
                        <button onClick={() => setShowPracticeModal(false)} className="btn-secondary flex-1">
                           Cancel
                        </button>
                        <button onClick={handleLogPractice} className="btn-primary flex-1">
                           Log Practice
                        </button>
                     </div>
                  </div>
               </div>
            )}
         </div>
      </div>
   );
}
