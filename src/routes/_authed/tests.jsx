import { useEffect, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { Loader2, Sparkles, ClipboardList, Play, Trophy, Lock } from "lucide-react";
import { toast } from "sonner";
import { base44 } from "@/api/base44Client";
import { useAuth } from "@/lib/AuthContext";
import usePlan from "@/hooks/usePlan";
import ProGate from "@/components/ProGate";
import TestRunner from "@/components/tests/TestRunner";
import { generateMockTest } from "@/lib/server-fns";

export const Route = createFileRoute("/_authed/tests")({
  head: () => ({ meta: [{ title: "Mock Tests — StudyHard" }] }),
  component: TestsPage,
});

function TestForm({ onCreated }) {
  const { user } = useAuth();
  const { isPro } = usePlan();
  const generate = useServerFn(generateMockTest);
  const subjects = user?.subjects?.length ? user.subjects : ["Mathematics", "Science"];
  const [form, setForm] = useState({ subject: subjects[0], chapter: "", difficulty: "medium" });
  const [busy, setBusy] = useState(false);

  const field = "mt-1 min-h-11 w-full rounded-xl border border-border bg-card px-3 text-base outline-none focus:border-primary sm:text-sm";

  async function create() {
    if (!form.chapter.trim()) {
      toast.error("Which chapter should the test cover?");
      return;
    }
    setBusy(true);
    try {
      const res = await generate({ data: { subject: form.subject, chapter: form.chapter.trim(), difficulty: form.difficulty } });
      if (res.proRequired) {
        toast.error("Custom mock tests are a Pro feature.");
        return;
      }
      onCreated(res.test);
      toast.success("Your mock test is ready");
      setForm({ ...form, chapter: "" });
    } catch (err) {
      toast.error("Could not build the test. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="rounded-3xl border border-border bg-card p-5 shadow-soft">
      <p className="flex items-center gap-1.5 text-sm font-semibold"><Sparkles className="h-4 w-4 text-pro" /> Build a chapter test</p>
      <p className="mt-1 text-xs text-muted-foreground">8 exam-style questions written for your board and class.</p>
      <div className="mt-3 grid gap-2 sm:grid-cols-3">
        <div>
          <label className="text-xs font-semibold" htmlFor="test-subject">Subject</label>
          <select id="test-subject" value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} className={field}>
            {subjects.map((s) => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>
        <div>
          <label className="text-xs font-semibold" htmlFor="test-chapter">Chapter</label>
          <input id="test-chapter" value={form.chapter} onChange={(e) => setForm({ ...form, chapter: e.target.value })} placeholder="e.g. Trigonometry" className={field} />
        </div>
        <div>
          <label className="text-xs font-semibold" htmlFor="test-difficulty">Difficulty</label>
          <select id="test-difficulty" value={form.difficulty} onChange={(e) => setForm({ ...form, difficulty: e.target.value })} className={`${field} capitalize`}>
            {["easy", "medium", "hard"].map((d) => <option key={d} value={d} className="capitalize">{d}</option>)}
          </select>
        </div>
      </div>
      <button
        onClick={create}
        disabled={busy || !isPro}
        className="mt-3 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-pro text-sm font-semibold text-pro-foreground disabled:opacity-50 sm:w-auto sm:px-5"
      >
        {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : isPro ? <Sparkles className="h-4 w-4" /> : <Lock className="h-4 w-4" />}
        {isPro ? "Generate mock test" : "Pro only"}
      </button>
    </div>
  );
}

function TestsPage() {
  const [tests, setTests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [active, setActive] = useState(null);

  useEffect(() => {
    (async () => {
      const page = await base44.entities.MockTest.list({ sort: "-created_date", limit: 40 });
      setTests(page?.items || []);
      setLoading(false);
    })();
  }, []);

  return (
    <div className="space-y-4">
      <div>
        <h1 className="font-display text-2xl font-semibold">Mock tests</h1>
        <p className="mt-0.5 text-sm text-muted-foreground">Chapter-wise practice that shows exactly what to fix.</p>
      </div>

      <ProGate title="Custom chapter mock tests" description="Pro builds an 8-question test on any chapter of your syllabus, checks it instantly and keeps your score history.">
        <TestForm onCreated={(test) => setTests((prev) => [test, ...prev])} />

        {loading ? (
          <div className="mt-4 h-32 animate-pulse rounded-3xl border border-border bg-card" />
        ) : tests.length === 0 ? (
          <div className="mt-4 rounded-3xl border border-dashed border-border bg-card px-5 py-12 text-center">
            <ClipboardList className="mx-auto h-8 w-8 text-muted-foreground/60" />
            <p className="mt-3 font-display text-lg font-semibold">No tests yet</p>
            <p className="mt-1 text-sm text-muted-foreground">Pick a chapter above and your first test is ready in seconds.</p>
          </div>
        ) : (
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {tests.map((t) => (
              <div key={t.id} className="rounded-3xl border border-border bg-card p-4 shadow-soft">
                <div className="flex items-center justify-between">
                  <span className="rounded-full bg-secondary px-2 py-0.5 text-[10px] font-semibold capitalize text-muted-foreground">{t.difficulty}</span>
                  {t.status === "completed" ? (
                    <span className="inline-flex items-center gap-1 rounded-full bg-success/10 px-2 py-0.5 text-[11px] font-semibold text-success">
                      <Trophy className="h-3 w-3" /> {t.score}/{t.total}
                    </span>
                  ) : (
                    <span className="text-[11px] font-semibold text-pro">Ready</span>
                  )}
                </div>
                <p className="mt-2 font-display text-base font-semibold leading-snug">{t.title}</p>
                <p className="mt-0.5 text-[11px] text-muted-foreground">{(t.questions || []).length} questions</p>
                <button
                  onClick={() => setActive(t)}
                  className="mt-3 inline-flex min-h-10 w-full items-center justify-center gap-1.5 rounded-xl bg-foreground text-xs font-semibold text-background"
                >
                  <Play className="h-3.5 w-3.5" /> {t.status === "completed" ? "Review answers" : "Start test"}
                </button>
              </div>
            ))}
          </div>
        )}
      </ProGate>

      <TestRunner
        test={active}
        open={!!active}
        onOpenChange={(o) => !o && setActive(null)}
        onFinished={(updated) => {
          setTests((prev) => prev.map((t) => (t.id === updated.id ? updated : t)));
          setActive(updated);
        }}
      />
    </div>
  );
}