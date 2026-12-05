// Streak = consecutive days with a completed study session.
// Days are the student's own local days, so a session finished at 11:50pm counts
// for that day and the next day starts fresh at midnight.

import { addDays, dateKey, parseKey } from "@/lib/study";

function dayKeys(sessions) {
  const keys = new Set();
  (sessions || []).forEach((session) => {
    if (!session || session.completed === false) return;
    const raw = session.session_date;
    if (!raw) return;
    keys.add(String(raw).slice(0, 10));
  });
  return keys;
}

export function computeStreak(sessions = []) {
  const days = dayKeys(sessions);
  const today = dateKey();
  const todayDone = days.has(today);

  // Count back from today, or from yesterday while today is still open, so the
  // streak is not shown as zero before the student has studied.
  let current = 0;
  let cursor = todayDone ? new Date() : addDays(new Date(), -1);
  while (days.has(dateKey(cursor))) {
    current += 1;
    cursor = addDays(cursor, -1);
  }

  let best = 0;
  let run = 0;
  let previous = null;
  [...days].sort().forEach((key) => {
    run = previous && dateKey(addDays(parseKey(previous), 1)) === key ? run + 1 : 1;
    best = Math.max(best, run);
    previous = key;
  });

  const week = Array.from({ length: 7 }, (_, index) => {
    const date = addDays(new Date(), index - 6);
    const key = dateKey(date);
    return {
      key,
      label: date.toLocaleDateString("en-IN", { weekday: "narrow" }),
      done: days.has(key),
      isToday: key === today,
    };
  });

  return { current, best: Math.max(best, current), todayDone, daysStudied: days.size, week };
}