import { useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import { ArrowRight, ArrowLeft, Check, Loader2, Sparkles } from "lucide-react";
import { base44 } from "@/api/base44Client";
import { useAuth } from "@/lib/AuthContext";
import { BOARDS, CLASS_LEVELS, subjectOptions, dateKey, addDays } from "@/lib/study";

const steps = ["About you", "Your board", "Subjects"];

function Choice({ active, children, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`min-h-11 rounded-xl border px-3 text-sm font-medium transition ${
        active ? "border-primary bg-accent text-accent-foreground shadow-soft" : "border-border bg-card text-foreground hover:border-primary/50"
      }`}
    >
      {children}
    </button>
  );
}

export default function OnboardingFlow() {
  const { user, applyUser } = useAuth();
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [name, setName] = useState(user?.display_name || user?.full_name || "");
  const [classLevel, setClassLevel] = useState(user?.class_level || "Class 10");
  const [board, setBoard] = useState(user?.board || "CBSE");
  const [subjects, setSubjects] = useState(user?.subjects || []);
  const [focus, setFocus] = useState(user?.focus_topics || "");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const options = subjectOptions(classLevel);
  const toggleSubject = (s) => setSubjects((prev) => (prev.includes(s) ? prev.filter((x) => x !== s) : [...prev, s]));

  const canContinue = step === 0 ? name.trim().length > 1 : step === 1 ? !!board : subjects.length > 0;

  async function finish() {
    setSaving(true);
    setError("");
    try {
      const updated = await base44.auth.updateMe({
        display_name: name.trim(),
        class_level: classLevel,
        board,
        subjects,
        focus_topics: focus.trim(),
        onboarding_complete: true,
        streak_count: user?.streak_count || 0,
      });

      const today = dateKey();
      const tomorrow = dateKey(addDays(new Date(), 1));
      const planned = subjects.slice(0, 4);
      const starter = planned.map((subject, i) => ({
        title: `${subject} · Revise today's chapter`,
        subject,
        type: i % 2 === 1 ? "practice" : "revision",
        due_date: today,
        start_time: `${String(17 + i).padStart(2, "0")}:00`,
        duration_minutes: 25,
        reminder_at: i < 3 ? new Date(`${today}T${String(16 + i).padStart(2, "0")}:45:00`).toISOString() : null,
        priority: i === 0 ? "high" : "medium",
      }));
      starter.push({
        title: `Quick recap of ${focus.trim() || planned[0]}`,
        subject: planned[0],
        type: "revision",
        due_date: tomorrow,
        start_time: "18:00",
        duration_minutes: 20,
        priority: "medium",
      });
      await base44.entities.StudyTask.bulkCreate(starter);

      // The profile (onboarding_complete included) is committed to context and
      // storage before the route change, so /dashboard renders on the first pass.
      applyUser(updated);
      navigate({ to: "/dashboard", replace: true });
    } catch (err) {
      setError(err?.message || "Could not save your details. Please try again.");
      setSaving(false);
    }
  }

  return (
    <div className="min-h-screen bg-background lg:grid lg:grid-cols-[420px_1fr]">
      <aside className="relative overflow-hidden bg-gradient-to-br from-[#D9480F] via-[#C2410C] to-[#8F2E0B] px-6 py-8 text-white lg:px-10 lg:py-12">
        <div className="pointer-events-none absolute -right-20 -top-24 h-64 w-64 rounded-full bg-[#FF8A2B]/40 blur-3xl" />
        <div className="relative">
          <div className="flex items-center gap-2">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-white/15 text-base font-bold">S</span>
            <span className="font-display text-xl font-semibold tracking-tight">StudyHard</span>
          </div>
          <h1 className="mt-8 font-display text-[clamp(1.8rem,3.2vw,2.6rem)] font-semibold leading-tight">
            Your study space, built around your syllabus.
          </h1>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-white/85">
            Tell us what you study and StudyHard plans your revision, reminds you at the right time, and teaches in your own board&rsquo;s style.
          </p>
          <ul className="mt-8 space-y-3 text-sm">
            {["Smart reminders that follow your timetable", "AI Study Buddy that knows your class and subjects", "Focus timer with streaks you'll want to keep"].map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-white/90">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#FFD08A]" strokeWidth={3} /> {item}
              </li>
            ))}
          </ul>
        </div>
      </aside>

      <main className="flex items-center justify-center px-5 py-8 lg:px-10">
        <div className="w-full max-w-xl">
          <div className="flex items-center gap-2">
            {steps.map((label, i) => (
              <div key={label} className="flex flex-1 items-center gap-2">
                <div className={`h-1.5 flex-1 rounded-full ${i <= step ? "bg-primary" : "bg-border"}`} />
              </div>
            ))}
          </div>
          <p className="mt-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Step {step + 1} of 3 · {steps[step]}
          </p>

          {step === 0 && (
            <div className="mt-6 animate-rise">
              <h2 className="font-display text-2xl font-semibold">What should we call you?</h2>
              <p className="mt-1 text-sm text-muted-foreground">We&rsquo;ll use your name to keep things friendly.</p>
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name"
                className="mt-4 min-h-12 w-full rounded-xl border border-border bg-card px-4 text-base outline-none focus:border-primary"
              />
              <p className="mt-6 text-sm font-semibold">Which class are you in?</p>
              <div className="mt-2 grid grid-cols-4 gap-2 sm:grid-cols-6">
                {CLASS_LEVELS.map((c) => (
                  <Choice key={c} active={classLevel === c} onClick={() => setClassLevel(c)}>
                    {c.replace("Class ", "")}
                  </Choice>
                ))}
              </div>
            </div>
          )}

          {step === 1 && (
            <div className="mt-6 animate-rise">
              <h2 className="font-display text-2xl font-semibold">Which board do you follow?</h2>
              <p className="mt-1 text-sm text-muted-foreground">Your notes, quizzes and explanations match this syllabus.</p>
              <div className="mt-4 grid grid-cols-2 gap-2">
                {BOARDS.map((b) => (
                  <button
                    key={b}
                    type="button"
                    onClick={() => setBoard(b)}
                    className={`flex min-h-[68px] items-center justify-between rounded-2xl border px-4 text-left transition ${
                      board === b ? "border-primary bg-accent shadow-soft" : "border-border bg-card hover:border-primary/50"
                    }`}
                  >
                    <span>
                      <span className="block text-sm font-semibold">{b}</span>
                      <span className="text-[11px] text-muted-foreground">{b === "State Board" ? "Your state syllabus" : b === "IB" || b === "IGCSE" ? "International" : "National"}</span>
                    </span>
                    {board === b && <Check className="h-4 w-4 text-primary" strokeWidth={3} />}
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="mt-6 animate-rise">
              <h2 className="font-display text-2xl font-semibold">What do you study?</h2>
              <p className="mt-1 text-sm text-muted-foreground">Pick every subject you want help with.</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {options.map((s) => (
                  <Choice key={s} active={subjects.includes(s)} onClick={() => toggleSubject(s)}>
                    {s}
                  </Choice>
                ))}
              </div>
              <label className="mt-6 block text-sm font-semibold" htmlFor="focus">
                Which topics feel hardest right now?
              </label>
              <textarea
                id="focus"
                value={focus}
                onChange={(e) => setFocus(e.target.value)}
                rows={3}
                placeholder="e.g. Trigonometry, chemical equations, map work"
                className="mt-2 w-full rounded-xl border border-border bg-card px-4 py-3 text-sm outline-none focus:border-primary"
              />
            </div>
          )}

          {error && <p className="mt-4 rounded-lg bg-destructive/10 px-3 py-2 text-sm text-destructive">{error}</p>}

          <div className="mt-8 flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => setStep((s) => Math.max(0, s - 1))}
              disabled={step === 0}
              className="inline-flex min-h-11 items-center gap-1.5 rounded-xl px-3 text-sm font-semibold text-muted-foreground disabled:opacity-40"
            >
              <ArrowLeft className="h-4 w-4" /> Back
            </button>
            <button
              type="button"
              onClick={() => (step === 2 ? finish() : setStep((s) => s + 1))}
              disabled={!canContinue || saving}
              className="inline-flex min-h-12 items-center gap-2 rounded-xl bg-primary px-6 text-sm font-semibold text-primary-foreground shadow-soft transition hover:opacity-90 disabled:opacity-50"
            >
              {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : step === 2 ? <Sparkles className="h-4 w-4" /> : null}
              {saving ? "Setting up…" : step === 2 ? "Start studying" : "Continue"}
              {!saving && step < 2 && <ArrowRight className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}