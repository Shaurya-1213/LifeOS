import React, { createContext, useContext, useState, useEffect } from 'react';
import { apiClient, setAuthToken, getAuthToken } from '../api/client';

type AuthState = 'loading' | 'authenticated' | 'unauthenticated';

interface AuthContextData {
  status: AuthState;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextData | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [status, setStatus] = useState<AuthState>('loading');

  useEffect(() => {
    const token = getAuthToken();
    if (token) {
      setStatus('authenticated');
    } else {
      setStatus('unauthenticated');
    }
  }, []);

  const login = async (email: string, password: string) => {
    try {
      const response = await apiClient.post('/auth/login', { email, password });
      const { accessToken } = response.data.data;
      setAuthToken(accessToken);
      setStatus('authenticated');
    } catch (error) {
      console.error('Login failed:', error);
      throw error;
    }
  };

  const logout = () => {
    setAuthToken(null);
    setStatus('unauthenticated');
  };

  if (status === 'loading') {
    return null; // Or a splash screen
  }

  return (
    <AuthContext.Provider value={{ status, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
