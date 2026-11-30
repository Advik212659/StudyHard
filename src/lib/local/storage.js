// Browser-only persistence for StudyHard. Everything the app stores lives in
// localStorage, so the app runs on any static host (Render, GitHub Pages, a
// plain file server) with no backend, no API keys and no CORS/auth domain setup.

const DB_KEY = "studyhard:db:v1";
const SESSION_KEY = "studyhard:session:v1";

export const isBrowser = typeof window !== "undefined";

const COLLECTIONS = [
  "users",
  "tasks",
  "notes",
  "flashcards",
  "mockTests",
  "chatMessages",
  "studySessions",
  "subscriptions",
];

function emptyDb() {
  const db = {};
  COLLECTIONS.forEach((key) => {
    db[key] = [];
  });
  return db;
}

export function readDb() {
  const db = emptyDb();
  if (!isBrowser) return db;
  try {
    const raw = window.localStorage.getItem(DB_KEY);
    if (!raw) return db;
    const parsed = JSON.parse(raw);
    COLLECTIONS.forEach((key) => {
      if (Array.isArray(parsed?.[key])) db[key] = parsed[key];
    });
  } catch (err) {
    console.warn("StudyHard could not read saved data", err);
  }
  return db;
}

export function writeDb(db) {
  if (!isBrowser) return;
  try {
    window.localStorage.setItem(DB_KEY, JSON.stringify(db));
  } catch (err) {
    console.warn("StudyHard could not save data", err);
  }
}

export function mutate(fn) {
  const db = readDb();
  const result = fn(db);
  writeDb(db);
  return result;
}

export function getSessionId() {
  if (!isBrowser) return null;
  try {
    return window.localStorage.getItem(SESSION_KEY);
  } catch (err) {
    return null;
  }
}

export function setSessionId(id) {
  if (!isBrowser) return;
  try {
    if (id) window.localStorage.setItem(SESSION_KEY, id);
    else window.localStorage.removeItem(SESSION_KEY);
  } catch (err) {
    console.warn("StudyHard could not update the session", err);
  }
}

let counter = 0;

export function uid(prefix = "rec") {
  counter += 1;
  return `${prefix}_${Date.now().toString(36)}${counter.toString(36)}${Math.random().toString(36).slice(2, 6)}`;
}

export function nowIso() {
  return new Date().toISOString();
}

export function clearAllData() {
  if (!isBrowser) return;
  try {
    window.localStorage.removeItem(DB_KEY);
    window.localStorage.removeItem(SESSION_KEY);
  } catch (err) {
    console.warn("StudyHard could not clear data", err);
  }
}