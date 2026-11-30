// Local accounts: registration, sign-in, profile updates and password reset,
// all stored in this browser. Passwords are kept as a salted SHA-256 digest.

import { getSessionId, mutate, nowIso, readDb, setSessionId, uid } from "./storage";

const PROFILE_FIELDS = [
  "display_name",
  "full_name",
  "class_level",
  "board",
  "subjects",
  "focus_topics",
  "onboarding_complete",
  "streak_count",
  "last_study_date",
  "total_focus_minutes",
  "api_key",
  "api_base_url",
  "api_model",
];

async function digest(value) {
  const subtle = globalThis.crypto?.subtle;
  if (!subtle) return btoa(unescape(encodeURIComponent(value)));
  const bytes = new TextEncoder().encode(value);
  const buffer = await subtle.digest("SHA-256", bytes);
  return Array.from(new Uint8Array(buffer))
    .map((byte) => byte.toString(16).padStart(2, "0"))
    .join("");
}

function hashPassword(email, password) {
  return digest(`${String(email).toLowerCase().trim()}::${password}::studyhard`);
}

export function publicUser(user) {
  if (!user) return null;
  const { password_hash, ...rest } = user;
  return rest;
}

export function findUserByEmail(email) {
  const clean = String(email || "").toLowerCase().trim();
  return readDb().users.find((user) => user.email === clean) || null;
}

export function currentUser() {
  const id = getSessionId();
  if (!id) return null;
  return readDb().users.find((user) => user.id === id) || null;
}

export async function signUp({ email, password, full_name }) {
  const clean = String(email || "").toLowerCase().trim();
  const name = String(full_name || "").trim();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(clean)) throw new Error("Enter a valid email address.");
  if (name.length < 2) throw new Error("Enter your name.");
  if (String(password || "").length < 6) throw new Error("Use a password with at least 6 characters.");
  if (findUserByEmail(clean)) throw new Error("An account with this email already exists. Try logging in instead.");

  const user = {
    id: uid("usr"),
    created_date: nowIso(),
    email: clean,
    full_name: name,
    display_name: name,
    password_hash: await hashPassword(clean, password),
    onboarding_complete: false,
    streak_count: 0,
    total_focus_minutes: 0,
    subjects: [],
  };

  mutate((db) => {
    db.users = [...db.users, user];
  });
  setSessionId(user.id);
  return publicUser(user);
}

export async function verifyCredentials({ email, password }) {
  const user = findUserByEmail(email);
  if (!user) throw new Error("No account found with this email. Create one first.");
  const hash = await hashPassword(user.email, password);
  if (hash !== user.password_hash) throw new Error("That password does not match. Please try again.");
  return publicUser(user);
}

export async function signIn({ email, password }) {
  const user = await verifyCredentials({ email, password });
  setSessionId(user.id);
  return user;
}

export function signOut() {
  setSessionId(null);
}

export function updateProfile(patch = {}) {
  const id = getSessionId();
  if (!id) throw new Error("Please sign in to continue.");
  const safePatch = {};
  PROFILE_FIELDS.forEach((field) => {
    if (patch[field] !== undefined) safePatch[field] = patch[field];
  });
  let updated = null;
  mutate((db) => {
    db.users = db.users.map((user) => {
      if (user.id !== id) return user;
      updated = { ...user, ...safePatch, updated_date: nowIso() };
      return updated;
    });
  });
  return publicUser(updated);
}

export async function resetPassword({ email, password }) {
  const user = findUserByEmail(email);
  if (!user) throw new Error("No account found with this email.");
  if (String(password || "").length < 6) throw new Error("Use a password with at least 6 characters.");
  const password_hash = await hashPassword(user.email, password);
  mutate((db) => {
    db.users = db.users.map((item) => (item.id === user.id ? { ...item, password_hash, updated_date: nowIso() } : item));
  });
  return publicUser(user);
}