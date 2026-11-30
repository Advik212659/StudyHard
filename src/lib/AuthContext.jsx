import React, { createContext, useState, useContext, useEffect } from 'react';
import { base44 } from '@/api/base44Client';

/**
 * Session state, resolved from this browser's saved local account. The login
 * gate (src/components/auth/AuthGate.jsx) reads `authQuery` through the router's
 * QueryClient, components read the same visitor with `useAuth()`.
 */
export const authQuery = {
  queryKey: ['auth', 'me'],
  queryFn: async () => {
    try {
      return { user: await base44.auth.me(), error: null };
    } catch (err) {
      if (err?.status === 401) return { user: null, error: null };
      throw err;
    }
  },
  staleTime: 0,
  retry: false,
};

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isLoadingAuth, setIsLoadingAuth] = useState(true);

  const loadUser = async () => {
    try {
      const nextUser = await base44.auth.me();
      setUser(nextUser);
      return nextUser;
    } catch (err) {
      setUser(null);
      return null;
    }
  };

  useEffect(() => {
    let alive = true;
    (async () => {
      try {
        const nextUser = await base44.auth.me();
        if (alive) setUser(nextUser);
      } catch (err) {
        if (alive) setUser(null);
      } finally {
        if (alive) setIsLoadingAuth(false);
      }
    })();
    return () => {
      alive = false;
    };
  }, []);

  const value = {
    user,
    isAuthenticated: !!user,
    isLoadingAuth,
    authError: null,
    refresh: loadUser,
    logout: () => {
      setUser(null);
      base44.auth.logout('/login');
    },
    navigateToLogin: () => {
      if (typeof window === 'undefined') return;
      const back = window.location.pathname + window.location.search;
      window.location.href = `/login?returnTo=${encodeURIComponent(back)}`;
    },
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};