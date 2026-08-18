import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { apiClient, setAuthToken, getAuthToken, onAuthError } from '../api/client';

type AuthState = 'loading' | 'authenticated' | 'unauthenticated';

interface AuthContextData {
  status: AuthState;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextData | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [status, setStatus] = useState<AuthState>('loading');

  const login = useCallback(async (email: string, password: string) => {
    try {
      const response = await apiClient.post('/auth/login', { email, password });
      const data = response.data.data;
      const accessToken = data.accessToken || data.token;
      if (accessToken) {
        setAuthToken(accessToken);
        setStatus('authenticated');
      }
    } catch (error) {
      console.error('Login failed:', error);
      setStatus('unauthenticated');
      throw error;
    }
  }, []);

  const logout = useCallback(() => {
    setAuthToken(null);
    setStatus('unauthenticated');
  }, []);

  useEffect(() => {
    const unsubscribe = onAuthError(() => {
      setStatus('unauthenticated');
    });

    const initAuth = async () => {
      const token = getAuthToken();
      if (token) {
        try {
          await apiClient.get('/auth/me');
          setStatus('authenticated');
          return;
        } catch {
          // Token expired or invalid
          setAuthToken(null);
        }
      }

      // Auto-authenticate with default development credentials if available
      try {
        await login('admin@lifeos.com', 'password123');
      } catch {
        setStatus('unauthenticated');
      }
    };

    initAuth();

    return () => {
      unsubscribe();
    };
  }, [login]);

  if (status === 'loading') {
    return null; // Splash screen placeholder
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
