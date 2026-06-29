import { createContext, useContext, useMemo, useState } from 'react';
import { api } from '../api/client';
import { AuthResponse } from '../types';

interface AuthContextValue {
  user: AuthResponse | null;
  login: (username: string, password: string) => Promise<void>;
  register: (payload: { username: string; password: string; email: string; fullName: string }) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<AuthResponse | null>(() => {
    const raw = localStorage.getItem('library_user');
    return raw ? JSON.parse(raw) : null;
  });

  const save = (auth: AuthResponse) => {
    localStorage.setItem('library_token', auth.token);
    localStorage.setItem('library_user', JSON.stringify(auth));
    setUser(auth);
  };

  const value = useMemo<AuthContextValue>(() => ({
    user,
    async login(username, password) {
      const { data } = await api.post<AuthResponse>('/auth/login', { username, password });
      save(data);
    },
    async register(payload) {
      const { data } = await api.post<AuthResponse>('/auth/register', payload);
      save(data);
    },
    logout() {
      localStorage.removeItem('library_token');
      localStorage.removeItem('library_user');
      setUser(null);
    }
  }), [user]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used inside AuthProvider');
  }
  return context;
}
