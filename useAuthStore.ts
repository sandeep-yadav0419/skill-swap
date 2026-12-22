import { create } from 'zustand';
import { setAccessToken } from '@/lib/api';
import { AuthUser } from '@/types/auth';

interface AuthState {
  user: AuthUser | null;
  isAuthenticated: boolean;
  setSession: (user: AuthUser, token: string) => void;
  clearSession: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  isAuthenticated: false,
  setSession: (user, token) => {
    setAccessToken(token);
    set({ user, isAuthenticated: true });
  },
  clearSession: () => {
    setAccessToken(null);
    set({ user: null, isAuthenticated: false });
  },
}));
