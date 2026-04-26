import { useAuthStore } from '../stores/authStore';
import { useNavigate } from 'react-router-dom';
import { signOutUser } from '../services/auth';
import { Card } from '../components/shared/Card';
import { Button } from '../components/shared/Button';
import { getLevelFromXP } from '../constants/xpSystem';
import { getGreeting, getDaysSince, getCurrentWeek, getCurrentPhase } from '../utils/dateHelpers';
import { Flame, Calendar, TrendingUp, LogOut, FileEdit } from 'lucide-react';
import toast from 'react-hot-toast';

export default function Dashboard() {
   const { userProfile } = useAuthStore();
   const navigate = useNavigate();

   if (!userProfile) {
      return null;
   }

   const levelInfo = getLevelFromXP(userProfile.totalXP);
   const daysSinceStart = getDaysSince(userProfile.startDate.toDate());
   const currentWeek = getCurrentWeek(userProfile.startDate.toDate());
   const currentPhase = getCurrentPhase(currentWeek);

   const handleLogout = async () => {
      await signOutUser();
      toast.success('Logged out successfully');
      navigate('/login');
   };

   const phaseNames = ['', 'FOUNDATION', 'POWER UP', 'MOMENTUM', 'MASTERY'];

   return (
      <div className="min-h-screen bg-background pb-20">
         {/* Header */}
         <header className="bg-surface border-b border-border px-4 py-4">
            <div className="max-w-4xl mx-auto flex items-center justify-between">
               <div>
                  <h1 className="text-2xl font-bold flex items-center gap-2">
                     <Flame className="text-gold" size={28} />
                     LevelUp
                  </h1>
                  <p className="text-sm text-textSecondary">{getGreeting()}, {userProfile.name}!</p>
               </div>
               <div className="flex items-center gap-3">
                  <img
                     src={userProfile.photoURL}
                     alt={userProfile.name}
                     className="w-10 h-10 rounded-full border-2 border-gold"
                  />
                  <Button variant="secondary" onClick={handleLogout} className="!p-2 !min-h-0">
                     <LogOut size={18} />
                  </Button>
               </div>
            </div>
         </header>

         {/* Main Content */}
         <main className="max-w-4xl mx-auto px-4 py-6 space-y-4">
            {/* Status Bar */}
            <Card className="border-l-4 border-primary">
               <div className="space-y-2">
                  <div className="flex items-center justify-between">
                     <h3 className="text-lg font-bold">PHASE {currentPhase} — {phaseNames[currentPhase]}</h3>
                     <span className="text-sm text-textSecondary">Week {currentWeek} of 12</span>
                  </div>
                  <div className="progress-bar">
                     <div
                        className="progress-fill"
                        style={{ width: `${(currentWeek / 12) * 100}%` }}
                     />
                  </div>
                  <p className="text-sm text-textSecondary">Day {daysSinceStart + 1} of your journey</p>
               </div>
            </Card>

            {/* XP & Level Card */}
            <Card className="bg-gradient-to-br from-surface to-surface2">
               <div className="flex items-center justify-between">
                  <div>
                     <p className="text-sm text-textSecondary">Current Level</p>
                     <h2 className="text-3xl font-bold text-gold">
                        Level {levelInfo.level}
                     </h2>
                     <p className="text-lg text-textPrimary">{levelInfo.title}</p>
                  </div>
                  <div className="text-right">
                     <p className="text-sm text-textSecondary">Total XP</p>
                     <p className="text-2xl font-bold text-accent">{userProfile.totalXP.toLocaleString()}</p>
                     <p className="text-sm text-textSecondary mt-1">
                        🔥 {userProfile.streak} day streak
                     </p>
                  </div>
               </div>
               <div className="mt-4">
                  <div className="progress-bar">
                     <div
                        className="progress-fill"
                        style={{ width: `${levelInfo.progress}%` }}
                     />
                  </div>
                  <p className="text-xs text-textSecondary mt-1">
                     {levelInfo.progress.toFixed(0)}% to next level
                  </p>
               </div>
            </Card>

            {/* Today's Snapshot */}
            <Card>
               <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-bold flex items-center gap-2">
                     <Calendar size={20} />
                     Today's Progress
                  </h3>
               </div>
               <div className="text-center py-8">
                  <p className="text-textSecondary mb-4">
                     You haven't logged today yet
                  </p>
                  <Button variant="gold" onClick={() => navigate('/daily-log')} className="gap-2">
                     <FileEdit size={20} />
                     Log Today →
                  </Button>
               </div>
            </Card>

            {/* Three Pillars */}
            <div className="grid grid-cols-3 gap-3">
               <Card className="text-center cursor-pointer hover:bg-surface2 transition" onClick={() => navigate('/workout')}>
                  <div className="text-3xl mb-2">💪</div>
                  <p className="text-sm font-semibold" style={{ color: '#E94560' }}>BODY</p>
                  <p className="text-xs text-textSecondary mt-1">{userProfile.fitnessLevel}</p>
                  <button
                     onClick={(e) => { e.stopPropagation(); navigate('/fitness/progress'); }}
                     className="text-xs text-primary hover:text-blue mt-2 transition"
                  >
                     View Progress →
                  </button>
               </Card>
               <Card
                  className="text-center cursor-pointer hover:bg-surface2 transition"
                  onClick={() => navigate('/skills')}
               >
                  <div className="text-3xl mb-2">🧠</div>
                  <p className="text-sm font-semibold" style={{ color: '#1565C0' }}>
                     MIND
                  </p>
                  <p className="text-xs text-textSecondary mt-1">
                     {userProfile.activeSkill}
                  </p>
                  <button
                     onClick={(e) => { e.stopPropagation(); navigate('/skills'); }}
                     className="text-xs text-primary hover:text-blue mt-2 transition"
                  >
                     View Skills →
                  </button>
               </Card>
               <Card
                  className="text-center cursor-pointer hover:bg-surface2 transition"
                  onClick={() => navigate('/career')}
               >
                  <div className="text-3xl mb-2">📊</div>
                  <p className="text-sm font-semibold" style={{ color: '#2E7D32' }}>
                     CAREER
                  </p>
                  <p className="text-xs text-textSecondary mt-1">
                     {userProfile.targetRole}
                  </p>
                  <button
                     onClick={(e) => { e.stopPropagation(); navigate('/career'); }}
                     className="text-xs text-primary hover:text-green mt-2 transition"
                  >
                     Track Jobs →
                  </button>
               </Card>
            </div>

            {/* Quick Actions */}
            <Card>
               <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                  <TrendingUp size={20} />
                  Quick Actions
               </h3>
               <div className="space-y-2">
                  <Button variant="gold" className="w-full" onClick={() => navigate('/daily-log')}>
                     📝 Log Today's Activity
                  </Button>
                  <Button variant="primary" className="w-full" disabled>
                     💪 Start Workout (Coming Soon)
                  </Button>
                  <Button variant="success" className="w-full" disabled>
                     📚 Track Study Session (Coming Soon)
                  </Button>
               </div>
            </Card>
         </main>
      </div>
   );
}
