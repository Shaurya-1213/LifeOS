import React, { createContext, useContext, useState } from 'react';

type AuthState = 'loading' | 'authenticated' | 'unauthenticated';

interface AuthContextData {
  status: AuthState;
  login: () => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextData | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [status, setStatus] = useState<AuthState>('unauthenticated');

  const login = () => setStatus('authenticated');
  const logout = () => setStatus('unauthenticated');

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
