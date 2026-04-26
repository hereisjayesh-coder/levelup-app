import { Sparkles, ArrowRight } from 'lucide-react';

interface PlanUpgradeBannerProps {
   currentPlan: 'beginner' | 'intermediate' | 'advanced';
   nextPlan: 'intermediate' | 'advanced';
   message: string;
   onUpgrade: () => void;
}

export default function PlanUpgradeBanner({ currentPlan, nextPlan, message, onUpgrade }: PlanUpgradeBannerProps) {
   const nextPlanName = nextPlan === 'intermediate' ? 'Intermediate' : 'Advanced';

   return (
      <div className="card p-6 bg-gradient-to-r from-purple/20 to-primary/20 border-2 border-primary/50">
         <div className="flex items-center gap-4">
            <div className="text-5xl">🎉</div>
            <div className="flex-1">
               <div className="flex items-center gap-2 mb-2">
                  <Sparkles size={20} className="text-yellow" />
                  <h3 className="text-lg font-bold text-textPrimary">Ready to Level Up!</h3>
               </div>
               <p className="text-textSecondary mb-3">{message}</p>
               <div className="flex items-center gap-2 text-sm">
                  <span className="px-3 py-1 bg-surface rounded-full text-textSecondary">
                     {currentPlan.charAt(0).toUpperCase() + currentPlan.slice(1)}
                  </span>
                  <ArrowRight size={16} className="text-textTertiary" />
                  <span className="px-3 py-1 bg-primary text-white rounded-full font-semibold">
                     {nextPlanName}
                  </span>
               </div>
            </div>
            <button
               onClick={onUpgrade}
               className="btn-accent whitespace-nowrap"
            >
               Upgrade Now
            </button>
         </div>
      </div>
   );
}
