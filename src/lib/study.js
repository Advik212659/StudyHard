export const CLASS_LEVELS = Array.from({ length: 12 }, (_, i) => `Class ${i + 1}`);

export const BOARDS = ["CBSE", "ICSE", "State Board", "IB", "IGCSE"];

const PRIMARY = ["English", "Hindi", "Mathematics", "EVS", "Computer"];
const MIDDLE = ["English", "Hindi", "Mathematics", "Science", "Social Science", "Sanskrit", "Computer Science"];
const SECONDARY = ["English", "Hindi", "Mathematics", "Science", "Social Science", "Sanskrit", "Information Technology", "Computer Science"];
const SENIOR = [
  "Physics",
  "Chemistry",
  "Mathematics",
  "Biology",
  "English",
  "Computer Science",
  "Accountancy",
  "Business Studies",
  "Economics",
  "History",
  "Geography",
  "Political Science",
  "Psychology",
];

export function subjectOptions(classLevel) {
  const n = Number(String(classLevel || "").replace(/\D/g, "")) || 10;
  if (n <= 5) return PRIMARY;
  if (n <= 8) return MIDDLE;
  if (n <= 10) return SECONDARY;
  return SENIOR;
}

export function dateKey(d = new Date()) {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

export function addDays(d, n) {
  const copy = new Date(d);
  copy.setDate(copy.getDate() + n);
  return copy;
}

export function parseKey(key) {
  const [y, m, d] = String(key).split("-").map(Number);
  return new Date(y, (m || 1) - 1, d || 1);
}

export function dayLabel(key) {
  const today = dateKey();
  const tomorrow = dateKey(addDays(new Date(), 1));
  if (key === today) return "Today";
  if (key === tomorrow) return "Tomorrow";
  return parseKey(key).toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short" });
}

export function prettyDate(key) {
  return parseKey(key).toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short" });
}

export function prettyTime(hhmm) {
  if (!hhmm) return "";
  const [h, m] = hhmm.split(":").map(Number);
  const suffix = h >= 12 ? "PM" : "AM";
  const hour = h % 12 === 0 ? 12 : h % 12;
  return `${hour}:${String(m || 0).padStart(2, "0")} ${suffix}`;
}

export function nextStreak(user) {
  const today = dateKey();
  const last = user?.last_study_date;
  if (last === today) return Math.max(1, user?.streak_count || 1);
  const yesterday = dateKey(addDays(new Date(), -1));
  if (last === yesterday) return (user?.streak_count || 0) + 1;
  return 1;
}

export function displayName(user) {
  return user?.display_name || user?.full_name || "Student";
}

export function firstName(user) {
  return displayName(user).split(" ")[0];
}

export const FREE_DAILY_LIMIT = 10;

export const PRO_FEATURES = [
  "Unlimited AI tutor chats",
  "Custom chapter mock tests",
  "AI note summarisation",
  "Auto-generated flashcards",
  "Unlimited study reminders",
  "Detailed weekly study analytics",
];