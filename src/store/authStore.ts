import { create } from 'zustand';
import { mockLogin, mockLogout, readSession } from '../services/authService';
import type { User } from '../types/auth';

interface AuthState {
  user: User | null;
  token: string | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
}

const bootstrap = () => {
  if (typeof window === 'undefined') return { user: null, token: null };
  const session = readSession();
  return session ? { user: session.user, token: session.token } : { user: null, token: null };
};

export const useAuthStore = create<AuthState>((set) => ({
  ...bootstrap(),
  loading: false,
  login: async (email: string, password: string) => {
    set({ loading: true });
    const { token, user } = await mockLogin(email, password);
    set({ user, token, loading: false });
  },
  logout: () => {
    mockLogout();
    set({ user: null, token: null });
  },
}));
