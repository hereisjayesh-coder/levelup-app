import { useEffect } from 'react';
import { useAuthStore } from '../stores/authStore';
import { onAuthChange, getUserProfile } from '../services/auth';

export const useAuth = () => {
   const { user, userProfile, loading, setUser, setUserProfile, setLoading } = useAuthStore();

   useEffect(() => {
      const unsubscribe = onAuthChange(async (firebaseUser) => {
         setUser(firebaseUser);

         if (firebaseUser) {
            // Load user profile from Firestore
            const profile = await getUserProfile(firebaseUser.uid);
            setUserProfile(profile);
         } else {
            setUserProfile(null);
         }

         setLoading(false);
      });

      return () => unsubscribe();
   }, [setUser, setUserProfile, setLoading]);

   return { user, userProfile, loading };
};
