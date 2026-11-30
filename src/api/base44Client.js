// Standalone client. The app no longer talks to any cloud backend: accounts,
// sessions and every record live in this browser's localStorage, so StudyHard
// runs unchanged on any static host (Render, Netlify, GitHub Pages, a USB stick).
// The object keeps the familiar `base44.auth` / `base44.entities` shape so the
// pages stay readable.

import { entityApi } from "@/lib/local/entities";
import { getSessionId, isBrowser } from "@/lib/local/storage";
import { currentUser, resetPassword, signIn, signOut, signUp, updateProfile } from "@/lib/local/users";

function unauthorized() {
  const error = new Error("Please sign in to continue.");
  error.status = 401;
  return error;
}

export const base44 = {
  auth: {
    hasToken: () => (isBrowser ? !!getSessionId() : false),

    isAuthenticated: async () => !!currentUser(),

    me: async () => {
      const user = currentUser();
      if (!user) throw unauthorized();
      const { password_hash, ...safe } = user;
      return safe;
    },

    updateMe: async (patch) => updateProfile(patch),

    signIn: async ({ email, password }) => signIn({ email, password }),
    signUp: async ({ email, password, full_name }) => signUp({ email, password, full_name }),
    resetPassword: async ({ email, password }) => resetPassword({ email, password }),

    logout: (redirectUrl) => {
      signOut();
      if (!isBrowser) return;
      window.location.href = typeof redirectUrl === "string" && redirectUrl ? redirectUrl : "/login";
    },

    redirectToLogin: (nextUrl) => {
      if (!isBrowser) return;
      const target = nextUrl || window.location.href;
      window.location.href = `/login?returnTo=${encodeURIComponent(target)}`;
    },
  },

  entities: entityApi,

  analytics: {
    track: () => {},
  },
};