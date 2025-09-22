import React, { createContext, useContext, useState, ReactNode } from 'react';
import { authAPI } from '@/lib/api';
import { toast } from '@/components/ui/sonner';

interface User {
  id: string;
  name: string;
  email: string;
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  signup: (name: string, email: string, password: string) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const isAuthenticated = !!user;

  const login = async (email: string, password: string) => {
    setIsLoading(true);
    try {
      const data = await authAPI.login({ email, password });
      // assuming API returns { token, user }
      if (data?.token) localStorage.setItem('jeton_token', data.token);
      if (data?.user) {
        localStorage.setItem('jeton_user', JSON.stringify(data.user));
        setUser(data.user);
      }
      toast.success('Logged in successfully');
    } catch (error: any) {
      const msg = error?.response?.data?.message || error?.message || 'Login failed';
      toast.error(msg);
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const signup = async (name: string, email: string, password: string) => {
    setIsLoading(true);
    try {
      const data = await authAPI.signup({ name, email, password });
      if (data?.token) localStorage.setItem('jeton_token', data.token);
      if (data?.user) {
        localStorage.setItem('jeton_user', JSON.stringify(data.user));
        setUser(data.user);
      }
      toast.success('Account created');
    } catch (error: any) {
      const msg = error?.response?.data?.message || error?.message || 'Signup failed';
      toast.error(msg);
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const logout = () => {
    localStorage.removeItem('jeton_token');
    localStorage.removeItem('jeton_user');
    setUser(null);
    toast.success('Logged out');
  };

  return (
    <AuthContext.Provider value={{
      user,
      isAuthenticated,
      isLoading,
      login,
      signup,
      logout
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};