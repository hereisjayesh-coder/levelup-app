import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { signInWithGoogle } from '../../services/auth';
import { Button } from '../../components/shared/Button';
import { Flame } from 'lucide-react';
import toast from 'react-hot-toast';

export default function Login() {
   const [isLoading, setIsLoading] = useState(false);
   const navigate = useNavigate();

   const handleGoogleSignIn = async () => {
      setIsLoading(true);
      try {
         await signInWithGoogle();
         toast.success('Welcome! 🎉');
         navigate('/onboarding');
      } catch (error: any) {
         console.error('Login error:', error);
         toast.error(error.message || 'Failed to sign in');
      } finally {
         setIsLoading(false);
      }
   };

   return (
      <div className="min-h-screen flex items-center justify-center bg-background px-4">
         <div className="max-w-md w-full space-y-8 text-center">
            {/* Logo/Icon */}
            <div className="flex justify-center">
               <div className="w-24 h-24 bg-gradient-to-br from-gold to-accent rounded-full flex items-center justify-center animate-pulse-glow">
                  <Flame size={48} className="text-white" />
               </div>
            </div>

            {/* Title */}
            <div className="space-y-2">
               <h1 className="text-5xl font-bold bg-gradient-to-r from-gold to-accent bg-clip-text text-transparent">
                  LevelUp
               </h1>
               <p className="text-xl text-textSecondary">
                  Your Personal Development OS
               </p>
            </div>

            {/* Description */}
            <div className="space-y-4 text-textSecondary">
               <p className="text-lg">
                  Track your journey across three pillars:
               </p>
               <div className="flex justify-center gap-6">
                  <div className="text-center">
                     <div className="text-2xl mb-1">💪</div>
                     <div className="text-sm font-semibold" style={{ color: '#E94560' }}>BODY</div>
                  </div>
                  <div className="text-center">
                     <div className="text-2xl mb-1">🧠</div>
                     <div className="text-sm font-semibold" style={{ color: '#1565C0' }}>MIND</div>
                  </div>
                  <div className="text-center">
                     <div className="text-2xl mb-1">📊</div>
                     <div className="text-sm font-semibold" style={{ color: '#2E7D32' }}>CAREER</div>
                  </div>
               </div>
            </div>

            {/* Sign In Button */}
            <div className="pt-8">
               <Button
                  variant="gold"
                  onClick={handleGoogleSignIn}
                  isLoading={isLoading}
                  className="w-full text-lg"
               >
                  <div className="flex items-center justify-center gap-3">
                     <svg className="w-6 h-6" viewBox="0 0 24 24">
                        <path
                           fill="currentColor"
                           d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                        />
                        <path
                           fill="currentColor"
                           d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                        />
                        <path
                           fill="currentColor"
                           d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                        />
                        <path
                           fill="currentColor"
                           d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                        />
                     </svg>
                     Sign in with Google
                  </div>
               </Button>
            </div>

            {/* Footer */}
            <p className="text-sm text-textSecondary pt-8">
               Start your 90-day transformation today
            </p>
         </div>
      </div>
   );
}
