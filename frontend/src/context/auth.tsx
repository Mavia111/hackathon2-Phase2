'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { getCookie, isTokenExpired, decodeJWT } from '@/utils/auth/jwt';

interface User {
  id: string;
  email: string;
  name?: string;
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
  signIn: (email: string, password: string) => Promise<void>;
  signUp: (email: string, password: string, name: string) => Promise<void>;
  signOut: () => Promise<void>;
  checkAuthStatus: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  // Check authentication status on mount
  useEffect(() => {
    checkAuthStatus();
  }, []);

  const checkAuthStatus = async () => {
    setIsLoading(true);
    setError(null);

    try {
      const token = getCookie('better-auth-session-token');

      if (token && !isTokenExpired(token)) {
        // Get user details from the API since token only contains user ID
        try {
          const response = await fetch('/auth/me', {
            headers: {
              'Authorization': `Bearer ${token}`
            }
          });

          if (response.ok) {
            const userData = await response.json();
            setUser({
              id: userData.id,
              email: userData.email,
              name: userData.username  // backend returns 'username', not 'name'
            });
            setIsAuthenticated(true);
          } else {
            // If API call fails, try to decode token as fallback
            const decoded = decodeJWT(token);
            if (decoded) {
              setUser({
                id: decoded.userId || decoded.id || decoded.user_id,
                email: '',
                name: ''
              });
              setIsAuthenticated(true);
            } else {
              setIsAuthenticated(false);
              setUser(null);
            }
          }
        } catch (apiError) {
          // Fallback to token decoding if API call fails
          const decoded = decodeJWT(token);
          if (decoded) {
            setUser({
              id: decoded.userId || decoded.id || decoded.user_id,
              email: '',
              name: ''
            });
            setIsAuthenticated(true);
          } else {
            setIsAuthenticated(false);
            setUser(null);
          }
        }
      } else {
        setIsAuthenticated(false);
        setUser(null);
      }
    } catch (err) {
      console.error('Error checking auth status:', err);
      setError('Error checking authentication status');
      setIsAuthenticated(false);
      setUser(null);
    } finally {
      setIsLoading(false);
    }
  };

  const signIn = async (email: string, password: string) => {
    setIsLoading(true);
    setError(null);

    try {
      // This would typically call your backend auth API
      // For now, we'll simulate a successful sign in
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password }),
      });

      if (!response.ok) {
        throw new Error('Sign in failed');
      }

      const data = await response.json();

      // Store the token in a cookie
      if (typeof window !== 'undefined' && data.access_token) {
        document.cookie = `better-auth-session-token=${data.access_token}; path=/; max-age=3600; SameSite=Strict`;
      }

      // After successful sign in, check auth status again
      await checkAuthStatus();
    } catch (err) {
      console.error('Sign in error:', err);
      setError(err instanceof Error ? err.message : 'Sign in failed');
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  const signUp = async (email: string, password: string, name: string) => {
    setIsLoading(true);
    setError(null);

    try {
      // This would typically call your backend auth API
      // For now, we'll simulate a successful sign up
      const response = await fetch('/api/auth/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password, name }),
      });

      if (!response.ok) {
        throw new Error('Sign up failed');
      }

      const data = await response.json();

      // Store the token in a cookie
      if (typeof window !== 'undefined' && data.access_token) {
        document.cookie = `better-auth-session-token=${data.access_token}; path=/; max-age=3600; SameSite=Strict`;
      }

      // After successful sign up, check auth status again
      await checkAuthStatus();
    } catch (err) {
      console.error('Sign up error:', err);
      setError(err instanceof Error ? err.message : 'Sign up failed');
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  const signOut = async () => {
    setIsLoading(true);
    setError(null);

    try {
      // This would typically call your backend logout API
      await fetch('/api/auth/logout', {
        method: 'POST',
      });

      // Remove user data
      setUser(null);
      setIsAuthenticated(false);
    } catch (err) {
      console.error('Sign out error:', err);
      setError(err instanceof Error ? err.message : 'Sign out failed');
    } finally {
      setIsLoading(false);
    }
  };

  const value = {
    user,
    isAuthenticated,
    isLoading,
    error,
    signIn,
    signUp,
    signOut,
    checkAuthStatus,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};