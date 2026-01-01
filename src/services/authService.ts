import type { User } from '../types/auth';

const AUTH_KEY = 'dt_auth_token';

export interface AuthResponse {
  token: string;
  user: User;
}

export const mockLogin = async (email: string, password: string): Promise<AuthResponse> => {
  if (!email || !password) {
    throw new Error('Email and password are required');
  }
  const token = `mock-token-${Date.now()}`;
  const user = { email };
  localStorage.setItem(AUTH_KEY, token);
  localStorage.setItem(`${AUTH_KEY}_user`, JSON.stringify(user));
  return { token, user };
};

export const mockLogout = () => {
  localStorage.removeItem(AUTH_KEY);
  localStorage.removeItem(`${AUTH_KEY}_user`);
};

export const readSession = () => {
  const token = localStorage.getItem(AUTH_KEY);
  const rawUser = localStorage.getItem(`${AUTH_KEY}_user`);
  const user = rawUser ? (JSON.parse(rawUser) as User) : null;
  return token && user ? { token, user } : null;
};
