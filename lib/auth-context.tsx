'use client';

import { createContext, useState, useContext, ReactNode, useEffect, useMemo } from 'react';
import {jwtDecode} from 'jwt-decode';

interface AuthContextType {
  token: string | null;
  userId: string | null;
  username: string | null;
  login: (token: string, username: string) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [token, setToken] = useState<string | null>(null);
  const [userId, setUserId] = useState<string | null>(null);
  const [username, setUsername] = useState<string | null>(null);

  useEffect(() => {
    const storedToken = localStorage.getItem('token');
    const storedUsername = localStorage.getItem('username');
    if (storedToken) {
      try {
        const decoded = jwtDecode<{ userId: string }>(storedToken);
        setToken(storedToken);
        setUserId(decoded.userId);
        setUsername(storedUsername);
      } catch {
        localStorage.removeItem('token');
        localStorage.removeItem('username');
      }
    }
  }, []);

  const login = (newToken: string, newUsername: string) => {
    try {
      const decoded = jwtDecode<{ userId: string }>(newToken);
      setToken(newToken);
      setUserId(decoded.userId);
      setUsername(newUsername);
      localStorage.setItem('token', newToken);
      localStorage.setItem('username', newUsername);
    } catch {
      console.error("Invalid token passed to login()");
    }
  };

  const logout = () => {
    setToken(null);
    setUserId(null);
    setUsername(null);
    localStorage.removeItem('token');
    localStorage.removeItem('username');
  };

  const value = useMemo(() => ({
    token,
    userId,
    username,
    login,
    logout,
  }), [token, userId, username]);

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within an AuthProvider');
  return context;
}
