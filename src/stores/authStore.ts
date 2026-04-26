import { create } from 'zustand';
import type { User } from 'firebase/auth';
import type { UserProfile } from '../types/user';

interface AuthStore {
   user: User | null;
   userProfile: UserProfile | null;
   loading: boolean;
   setUser: (user: User | null) => void;
   setUserProfile: (profile: UserProfile | null) => void;
   setLoading: (loading: boolean) => void;
   logout: () => void;
}

export const useAuthStore = create<AuthStore>((set) => ({
   user: null,
   userProfile: null,
   loading: true,
   setUser: (user) => set({ user }),
   setUserProfile: (profile) => set({ userProfile: profile }),
   setLoading: (loading) => set({ loading }),
   logout: () => set({ user: null, userProfile: null }),
}));
