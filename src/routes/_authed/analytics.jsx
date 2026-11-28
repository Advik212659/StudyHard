import { useEffect, useMemo, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";
import { Flame, Clock, CheckCircle2, Trophy } from "lucide-react";
import { base44 } from "@/api/base44Client";
import { useAuth } from "@/lib/AuthContext";
import ProGate from "@/components/ProGate";
import { addDays, dateKey, parseKey } from "@/lib/study";

export const Route = createFileRoute("/_authed/analytics")({
  head: () => ({ meta: [{ title: "Study Analytics — StudyHard" }] }),
  component: AnalyticsPage,
});

function AnalyticsPage() {
  const { user } = useAuth();
  const [sessions, setSessions] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [tests, setTests] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      const [sessionPage, taskPage, testPage] = await Promise.all([
        base44.entities.StudySession.list({ sort: "-session_date", limit: 200 }),
        base44.entities.StudyTask.list({ sort: "-due_date", limit: 200 }),
        base44.entities.MockTest.list({ sort: "-created_date", limit: 40 }),
      ]);
      setSessions(sessionPage?.items || []);
      setTasks(taskPage?.items || []);
      setTests(testPage?.items || []);
      setLoading(false);
    })();
  }, []);

  const week = useMemo(() => {
    return Array.from({ length: 7 }, (_, i) => {
      const d = addDays(new Date(), i - 6);
      const key = dateKey(d);
      const minutes = sessions.filter((s) => s.session_date === key).reduce((n, s) => n + (s.minutes || 0), 0);
      return { key, label: parseKey(key).toLocaleDateString("en-IN", { weekday: "short" }), minutes };
    });
  }, [sessions]);

  const weekKeys = week.map((w) => w.key);
  const weekMinutes = week.reduce((n, w) => n + w.minutes, 0);
  const weekTasks = tasks.filter((t) => weekKeys.includes(t.due_date) && t.completed).length;
  const completedTests = tests.filter((t) => t.status === "completed");
  const avgScore = completedTests.length
    ? Math.round(completedTests.reduce((n, t) => n + (t.total ? (t.score / t.total) * 100 : 0), 0) / completedTests.length)
    : 0;

  const subjectSplit = useMemo(() => {
    const map = new Map();
    sessions.forEach((s) => {
      const key = s.subject || "General";
      map.set(key, (map.get(key) || 0) + (s.minutes || 0));
    });
    return Array.from(map.entries()).sort((a, b) => b[1] - a[1]);
  }, [sessions]);

  const maxMinutes = Math.max(1, ...subjectSplit.map(([, m]) => m));

  return (
    <div className="space-y-4">
      <div>
        <h1 className="font-display text-2xl font-semibold">Study analytics</h1>
        <p className="mt-0.5 text-sm text-muted-foreground">Your last seven days, honestly measured.</p>
      </div>

      <ProGate title="Detailed weekly analytics" description="See how many focused minutes you actually logged each day, which subject is slipping, and how your test scores are trending.">
        {loading ? (
          <div className="h-48 animate-pulse rounded-3xl border border-border bg-card" />
        ) : (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
              {[
                { label: "Focus this week", value: `${weekMinutes}m`, icon: Clock, tone: "text-primary" },
                { label: "Day streak", value: user?.streak_count || 0, icon: Flame, tone: "text-primary" },
                { label: "Tasks completed", value: weekTasks, icon: CheckCircle2, tone: "text-success" },
                { label: "Avg test score", value: `${avgScore}%`, icon: Trophy, tone: "text-pro" },
              ].map((s) => {
                const Icon = s.icon;
                return (
                  <div key={s.label} className="rounded-3xl border border-border bg-card p-4 shadow-soft">
                    <Icon className={`h-4 w-4 ${s.tone}`} />
                    <p className="mt-2 font-display text-2xl font-semibold">{s.value}</p>
                    <p className="text-[11px] text-muted-foreground">{s.label}</p>
                  </div>
                );
              })}
            </div>

            <div className="rounded-3xl border border-border bg-card p-5 shadow-soft">
              <p className="text-sm font-semibold">Focused minutes per day</p>
              <div className="mt-4 h-56 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={week} margin={{ top: 4, right: 4, left: -20, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" />
                    <XAxis dataKey="label" tickLine={false} axisLine={false} fontSize={11} stroke="hsl(var(--muted-foreground))" />
                    <YAxis tickLine={false} axisLine={false} fontSize={11} stroke="hsl(var(--muted-foreground))" />
                    <Tooltip
                      contentStyle={{ borderRadius: 12, border: "1px solid hsl(var(--border))", fontSize: 12 }}
                      formatter={(v) => [`${v} min`, "Focused"]}
                    />
                    <Bar dataKey="minutes" fill="hsl(var(--primary))" radius={[8, 8, 0, 0]} maxBarSize={38} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="rounded-3xl border border-border bg-card p-5 shadow-soft">
              <p className="text-sm font-semibold">Where your time went</p>
              {subjectSplit.length === 0 ? (
                <p className="mt-2 text-sm text-muted-foreground">Finish a focus session and your subject split appears here.</p>
              ) : (
                <div className="mt-4 space-y-3">
                  {subjectSplit.map(([name, minutes]) => (
                    <div key={name}>
                      <div className="flex items-baseline justify-between">
                        <p className="text-[13px] font-semibold">{name}</p>
                        <p className="text-[11px] text-muted-foreground">{minutes} min</p>
                      </div>
                      <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-secondary">
                        <div className="h-full rounded-full bg-pro" style={{ width: `${(minutes / maxMinutes) * 100}%` }} />
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {completedTests.length > 0 && (
              <div className="rounded-3xl border border-border bg-card p-5 shadow-soft">
                <p className="text-sm font-semibold">Recent test scores</p>
                <ul className="mt-3 space-y-2">
                  {completedTests.slice(0, 5).map((t) => (
                    <li key={t.id} className="flex items-center justify-between rounded-xl bg-secondary px-3 py-2">
                      <span className="min-w-0 truncate text-[12px] font-medium">{t.title}</span>
                      <span className="ml-2 shrink-0 text-[12px] font-semibold text-pro">{t.score}/{t.total}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}
      </ProGate>
    </div>
  );
}