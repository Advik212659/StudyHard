import React, { createContext, useState, useContext, useEffect } from 'react';
import { useRouter } from '@tanstack/react-router';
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
  const router = useRouter();
  const queryClient = router?.options?.context?.queryClient;

  /**
   * Publish the signed-in student to React state and to the router's auth query in
   * the same tick. Sign-up, login and onboarding completion call this before they
   * navigate, so the guard on the next screen already sees the new profile instead
   * of the previous cached visitor (which is what left the screen blank).
   */
  const applyUser = (nextUser) => {
    const value = nextUser || null;
    setUser(nextUser);
    queryClient?.setQueryData(authQuery.queryKey, { user: value, error: null });
    return nextUser;
  };

  const loadUser = async () => {
    try {
      return applyUser(await base44.auth.me());
    } catch (err) {
      return applyUser(null);
    }
  };

  useEffect(() => {
    let alive = true;
    (async () => {
      try {
        const nextUser = await base44.auth.me();
        if (alive) applyUser(nextUser);
      } catch (err) {
        if (alive) applyUser(null);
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
    applyUser,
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