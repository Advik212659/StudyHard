import { createFileRoute } from "@tanstack/react-router";
import { useAuth } from "@/lib/AuthContext";
import usePlan from "@/hooks/usePlan";
import DashboardHero from "@/components/dashboard/DashboardHero";
import StreakCard from "@/components/dashboard/StreakCard";
import PomodoroCard from "@/components/dashboard/PomodoroCard";
import TimetableCard from "@/components/dashboard/TimetableCard";
import SubjectProgressCard from "@/components/dashboard/SubjectProgressCard";
import SubjectCards from "@/components/dashboard/SubjectCards";
import { base44 } from "@/api/base44Client";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { dateKey, nextStreak, prettyTime } from "@/lib/study";
import { computeStreak } from "@/lib/streak";

export const Route = createFileRoute("/_authed/dashboard")({
  head: () => ({ meta: [{ title: "Dashboard — StudyHard" }] }),
  component: DashboardPage,
});

const tones = [
  "bg-accent text-accent-foreground",
  "bg-[#E0F2FE] text-[#075985]",
  "bg-success/10 text-success",
  "bg-pro/10 text-pro",
  "bg-[#FEF3C7] text-[#92400E]",
  "bg-[#FCE7F3] text-[#9D174D]",
];

function DashboardPage() {
  const { user, applyUser } = useAuth();
  const { isPro } = usePlan();
  const [tasks, setTasks] = useState([]);
  const [notes, setNotes] = useState([]);
  const [cards, setCards] = useState([]);
  const [sessions, setSessions] = useState([]);
  const [loading, setLoading] = useState(true);
  const today = dateKey();

  useEffect(() => {
    let alive = true;
    (async () => {
      try {
        const [taskPage, notePage, cardPage, sessionPage] = await Promise.all([
          base44.entities.StudyTask.list({ sort: "-due_date", limit: 200 }),
          base44.entities.Note.list({ sort: "-created_date", limit: 100 }),
          base44.entities.Flashcard.list({ sort: "-created_date", limit: 100 }),
          base44.entities.StudySession.list({ sort: "-session_date", limit: 500 }),
        ]);
        if (!alive) return;
        const sessionRows = sessionPage?.items || [];
        setTasks(taskPage?.items || []);
        setNotes(notePage?.items || []);
        setCards(cardPage?.items || []);
        setSessions(sessionRows);

        // Keep the saved counter in step with the streak calculated from the sessions,
        // so the top bar and analytics agree with the card on this page.
        const computed = computeStreak(sessionRows);
        if (computed.current !== (user?.streak_count || 0)) {
          const updated = await base44.auth.updateMe({
            streak_count: computed.current,
            last_study_date: computed.todayDone ? dateKey() : user?.last_study_date,
          });
          if (alive) applyUser(updated);
        }
      } finally {
        if (alive) setLoading(false);
      }
    })();
    return () => {
      alive = false;
    };
  }, []);

  const subjects = user?.subjects?.length ? user.subjects : ["Mathematics", "Science"];
  const streakInfo = computeStreak(sessions);

  const todayTasks = tasks
    .filter((t) => t.due_date === today)
    .sort((a, b) => (a.start_time || "99:99").localeCompare(b.start_time || "99:99"))
    .map((t) => ({ id: t.id, title: t.title, subject: t.subject, time: t.start_time ? prettyTime(t.start_time) : "Anytime", type: t.type, done: !!t.completed }));

  const progress = subjects.slice(0, 5).map((name) => {
    const mine = tasks.filter((t) => t.subject === name);
    const done = mine.filter((t) => t.completed).length;
    return {
      name,
      pct: mine.length ? Math.round((done / mine.length) * 100) : 0,
      detail: mine.length ? `${done} of ${mine.length} tasks done` : "No tasks planned yet",
    };
  });

  const subjectCards = subjects.slice(0, 6).map((name, i) => {
    const lastNote = notes.find((n) => n.subject === name);
    return {
      name,
      chapter: lastNote?.chapter || "Add your first note",
      notes: notes.filter((n) => n.subject === name).length,
      cards: cards.filter((c) => c.subject === name).length,
      tone: tones[i % tones.length],
    };
  });

  async function saveStreak(count, extraMinutes = 0) {
    const updated = await base44.auth.updateMe({
      streak_count: count,
      last_study_date: dateKey(),
      total_focus_minutes: (user?.total_focus_minutes || 0) + extraMinutes,
    });
    applyUser(updated);
    return count;
  }

  async function toggleTask(task) {
    setTasks((prev) => prev.map((t) => (t.id === task.id ? { ...t, completed: !t.completed } : t)));
    await base44.entities.StudyTask.update(task.id, { completed: !task.completed });
    // Finishing today's plan also marks the day as studied.
    if (!task.done && !streakInfo.todayDone) {
      await saveStreak(Math.max(streakInfo.current, nextStreak(user)));
    }
  }

  async function onSessionComplete(minutes) {
    try {
      const created = await base44.entities.StudySession.create({
        subject: subjects[0],
        minutes,
        session_date: dateKey(),
        kind: "focus",
      });
      const nextSessions = [...sessions, created];
      setSessions(nextSessions);
      const next = computeStreak(nextSessions);
      await saveStreak(next.current, minutes);
      toast.success(`${minutes} focused minutes done`, { description: `You're on a ${next.current} day streak.` });
    } catch (err) {
      toast.error("Could not save this focus session.");
    }
  }

  if (loading) {
    return <div className="h-64 animate-pulse rounded-3xl border border-border bg-card" />;
  }

  return (
    <div className="space-y-5">
      <DashboardHero
        name={user?.display_name || user?.full_name}
        board={user?.board}
        className={user?.class_level}
        streak={streakInfo.current}
        focusSubject={subjects[0]}
      />

      <StreakCard streak={streakInfo} />

      <div className="grid gap-5 lg:grid-cols-5">
        <div className="lg:col-span-2">
          <PomodoroCard subject={subjects[0]} onComplete={onSessionComplete} />
        </div>
        <div className="lg:col-span-3">
          <TimetableCard tasks={todayTasks} onToggle={toggleTask} />
        </div>
      </div>

      <div className="grid gap-5 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <SubjectProgressCard subjects={progress} />
        </div>
        <div className="rounded-3xl border border-border bg-card p-5 shadow-soft">
          <p className="text-sm font-semibold">Your study stats</p>
          <div className="mt-4 grid grid-cols-2 gap-3">
            <div className="rounded-2xl bg-accent/70 px-3 py-3">
              <p className="font-display text-2xl font-semibold text-accent-foreground">{streakInfo.current}</p>
              <p className="text-[11px] text-accent-foreground/80">day streak</p>
            </div>
            <div className="rounded-2xl bg-secondary px-3 py-3">
              <p className="font-display text-2xl font-semibold">{user?.total_focus_minutes || 0}</p>
              <p className="text-[11px] text-muted-foreground">focus minutes</p>
            </div>
            <div className="rounded-2xl bg-secondary px-3 py-3">
              <p className="font-display text-2xl font-semibold">{notes.length}</p>
              <p className="text-[11px] text-muted-foreground">revision notes</p>
            </div>
            <div className="rounded-2xl bg-secondary px-3 py-3">
              <p className="font-display text-2xl font-semibold">{cards.length}</p>
              <p className="text-[11px] text-muted-foreground">flashcards</p>
            </div>
          </div>
          <p className="mt-3 text-[11px] text-muted-foreground">
            {isPro ? "Pro member · unlimited AI tutor" : "Free plan · 10 AI messages and 3 reminders"}
          </p>
        </div>
      </div>

      <section>
        <div className="mb-3 flex items-center justify-between">
          <h2 className="font-display text-lg font-semibold">Pick up where you left off</h2>
          <span className="text-xs text-muted-foreground">Your subjects</span>
        </div>
        <SubjectCards subjects={subjectCards} />
      </section>
    </div>
  );
}