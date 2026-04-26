import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, BookOpen, Plus, Trophy, Clock } from 'lucide-react';
import { useAuthStore } from '../stores/authStore';
import { SKILLS, SKILL_CATEGORIES } from '../constants/skills';
import * as skillsService from '../services/skillsService';

export default function SkillsRoadmap() {
   const navigate = useNavigate();
   const { userProfile } = useAuthStore();
   const [activeSkills, setActiveSkills] = useState<string[]>([]);
   const [skillProgress, setSkillProgress] = useState<Record<string, any>>({});
   const [showAddModal, setShowAddModal] = useState(false);

   useEffect(() => {
      if (userProfile) {
         loadSkills();
      }
   }, [userProfile]);

   const loadSkills = () => {
      if (!userProfile) return;

      const active = skillsService.getActiveSkills(userProfile.uid);
      const progress = skillsService.getAllSkillProgress(userProfile.uid);

      setActiveSkills(active);
      setSkillProgress(progress);
   };

   const addSkill = (skillId: string) => {
      if (!userProfile) return;

      const current = skillsService.getActiveSkills(userProfile.uid);
      if (current.length >= 5) {
         alert('You can only track up to 5 skills at a time!');
         return;
      }

      if (!current.includes(skillId)) {
         const updated = [...current, skillId];
         skillsService.setActiveSkills(userProfile.uid, updated);
         skillsService.initializeSkillProgress(userProfile.uid, skillId);
         loadSkills();
      }
      setShowAddModal(false);
   };

   const getProgressPercentage = (skillId: string) => {
      const progress = skillProgress[skillId];
      if (!progress) return 0;

      const levelTargets = { beginner: 1000, intermediate: 3000, advanced: 6000, expert: 10000 };
      const target = levelTargets[progress.level as keyof typeof levelTargets];
      return Math.min((progress.xp / target) * 100, 100);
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
            </div>

            <h1 className="text-3xl font-bold text-textPrimary mb-2 flex items-center gap-2">
               <BookOpen size={28} />
               Skills Roadmap
            </h1>
            <p className="text-textSecondary mb-6">Track your learning journey and level up your skills</p>

            {/* Add Skill Button */}
            {activeSkills.length < 5 && (
               <button
                  onClick={() => setShowAddModal(true)}
                  className="btn-primary w-full mb-6 flex items-center justify-center gap-2"
               >
                  <Plus size={20} />
                  Add New Skill ({activeSkills.length}/5)
               </button>
            )}

            {/* Active Skills */}
            {activeSkills.length === 0 ? (
               <div className="card p-12 text-center">
                  <BookOpen size={64} className="mx-auto mb-4 text-textTertiary" />
                  <h3 className="text-xl font-semibold text-textPrimary mb-2">Start Your Learning Journey</h3>
                  <p className="text-textSecondary mb-6">Choose skills to track and level up your expertise</p>
                  <button onClick={() => setShowAddModal(true)} className="btn-primary">
                     <Plus size={20} />
                     Add Your First Skill
                  </button>
               </div>
            ) : (
               <div className="space-y-4">
                  {activeSkills.map((skillId) => {
                     const skill = SKILLS[skillId];
                     const progress = skillProgress[skillId];
                     if (!skill) return null;

                     return (
                        <div
                           key={skillId}
                           className="card p-6 cursor-pointer hover:bg-surface2 transition"
                           onClick={() => navigate(`/skills/${skillId}`)}
                        >
                           <div className="flex items-start justify-between mb-4">
                              <div className="flex items-center gap-3">
                                 <span className="text-4xl">{skill.emoji}</span>
                                 <div>
                                    <h3 className="text-lg font-semibold text-textPrimary">{skill.name}</h3>
                                    <p className="text-sm text-textSecondary">{skill.description}</p>
                                 </div>
                              </div>
                              {progress && (
                                 <div className="text-right">
                                    <div className="text-sm font-semibold text-primary capitalize">
                                       {progress.level}
                                    </div>
                                    <div className="text-xs text-textSecondary">{progress.xp} XP</div>
                                 </div>
                              )}
                           </div>

                           {/* Progress Bar */}
                           {progress && (
                              <div className="mb-4">
                                 <div className="flex justify-between text-xs text-textSecondary mb-1">
                                    <span>Progress to next level</span>
                                    <span>{Math.round(getProgressPercentage(skillId))}%</span>
                                 </div>
                                 <div className="w-full bg-surface2 rounded-full h-2">
                                    <div
                                       className="bg-primary h-2 rounded-full transition-all"
                                       style={{ width: `${getProgressPercentage(skillId)}%` }}
                                    />
                                 </div>
                              </div>
                           )}

                           {/* Stats */}
                           {progress && (
                              <div className="grid grid-cols-3 gap-3 text-center">
                                 <div className="bg-surface2 rounded p-2">
                                    <Clock size={16} className="mx-auto mb-1 text-textSecondary" />
                                    <div className="text-sm font-semibold text-textPrimary">
                                       {progress.practiceCount}
                                    </div>
                                    <div className="text-xs text-textSecondary">Sessions</div>
                                 </div>
                                 <div className="bg-surface2 rounded p-2">
                                    <Trophy size={16} className="mx-auto mb-1 text-yellow" />
                                    <div className="text-sm font-semibold text-textPrimary">
                                       {progress.completedMilestones.length}
                                    </div>
                                    <div className="text-xs text-textSecondary">Milestones</div>
                                 </div>
                                 <div className="bg-surface2 rounded p-2">
                                    <span className="text-lg mb-1 block">🔥</span>
                                    <div className="text-sm font-semibold text-textPrimary">
                                       {progress.lastPracticeDate
                                          ? Math.floor(
                                             (Date.now() - new Date(progress.lastPracticeDate).getTime()) /
                                             (1000 * 60 * 60 * 24)
                                          ) === 0
                                             ? 'Today'
                                             : `${Math.floor(
                                                (Date.now() - new Date(progress.lastPracticeDate).getTime()) /
                                                (1000 * 60 * 60 * 24)
                                             )}d ago`
                                          : 'Never'}
                                    </div>
                                    <div className="text-xs text-textSecondary">Last Practice</div>
                                 </div>
                              </div>
                           )}
                        </div>
                     );
                  })}
               </div>
            )}

            {/* Add Skill Modal */}
            {showAddModal && (
               <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
                  <div className="bg-background rounded-lg p-6 max-w-2xl w-full max-h-[80vh] overflow-y-auto">
                     <h2 className="text-2xl font-bold text-textPrimary mb-4">Choose a Skill</h2>

                     {Object.entries(SKILL_CATEGORIES).map(([key, category]) => {
                        const categorySkills = Object.values(SKILLS).filter((s) => s.category === key);

                        return (
                           <div key={key} className="mb-6">
                              <h3 className="text-lg font-semibold text-textPrimary mb-3 flex items-center gap-2">
                                 <span>{category.emoji}</span>
                                 {category.name}
                              </h3>
                              <div className="grid grid-cols-2 gap-3">
                                 {categorySkills.map((skill) => (
                                    <button
                                       key={skill.id}
                                       onClick={() => addSkill(skill.id)}
                                       disabled={activeSkills.includes(skill.id)}
                                       className={`card p-4 text-left transition ${activeSkills.includes(skill.id)
                                             ? 'opacity-50 cursor-not-allowed'
                                             : 'hover:bg-surface2 cursor-pointer'
                                          }`}
                                    >
                                       <div className="flex items-center gap-3">
                                          <span className="text-3xl">{skill.emoji}</span>
                                          <div>
                                             <div className="font-semibold text-textPrimary">{skill.name}</div>
                                             <div className="text-xs text-textSecondary">
                                                {skill.description}
                                             </div>
                                          </div>
                                       </div>
                                       {activeSkills.includes(skill.id) && (
                                          <div className="text-xs text-green mt-2">✓ Already tracking</div>
                                       )}
                                    </button>
                                 ))}
                              </div>
                           </div>
                        );
                     })}

                     <button
                        onClick={() => setShowAddModal(false)}
                        className="w-full btn-secondary mt-4"
                     >
                        Close
                     </button>
                  </div>
               </div>
            )}
         </div>
      </div>
   );
}
