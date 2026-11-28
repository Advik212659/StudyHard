import { useEffect } from "react";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { ArrowRight, BookOpen, Brain, CalendarDays, Check, ClipboardList, Layers, Sparkles, Timer } from "lucide-react";
import { useAuth } from "@/lib/AuthContext";
import BrandLogo from "@/components/BrandLogo";

// Server-rendered on purpose: Google (and social/AI crawlers) must get the real
// page content in the HTML. Site title, description, Open Graph tags, canonical
// and JSON-LD live in src/routes/__root.jsx.
export const Route = createFileRoute("/")({
  component: LandingPage,
});

const features = [
  {
    icon: CalendarDays,
    title: "Class-wise study planner",
    text: "A timetable and reminder list built from your class, board and subjects, so every chapter gets a slot in your week.",
  },
  {
    icon: Timer,
    title: "Pomodoro focus timer",
    text: "25-minute focus sessions with short breaks and a daily streak that keeps your study habit going.",
  },
  {
    icon: Layers,
    title: "Flashcards and revision notes",
    text: "Turn chapters into flashcards, pin the notes you revise most, and see exactly what you have mastered.",
  },
  {
    icon: ClipboardList,
    title: "Mock tests",
    text: "Chapter-wise practice tests with instant scoring and a short explanation for every answer.",
  },
  {
    icon: Brain,
    title: "AI study assistant",
    text: "Ask for step-by-step help in your own board's style, from a tutor that already knows your class and subjects.",
  },
];

const boards = [
  { name: "CBSE", text: "NCERT-aligned revision and practice for Classes 1 to 12." },
  { name: "ICSE", text: "CISCE syllabus coverage with detailed notes and practice tests." },
  { name: "State Board", text: "Study plans that follow your own state syllabus." },
  { name: "IB", text: "Concept-first explanations for MYP and DP students." },
  { name: "IGCSE", text: "Cambridge-style practice questions and revision cards." },
];

const plans = [
  {
    name: "Free",
    price: "₹0",
    note: "forever",
    points: ["10 AI study assistant messages a day", "3 study reminders", "Notes, flashcards and the focus timer"],
  },
  {
    name: "Pro",
    price: "₹300",
    note: "per month",
    featured: true,
    points: ["Unlimited AI study assistant", "Unlimited mock tests and AI flashcards", "Study analytics and AI note summaries"],
  },
];

function LandingPage() {
  const { isAuthenticated, isLoadingAuth } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!isLoadingAuth && isAuthenticated) navigate({ to: "/dashboard", replace: true });
  }, [isAuthenticated, isLoadingAuth, navigate]);

  return (
    <div className="min-h-screen bg-background">
      <header className="mx-auto flex w-full max-w-6xl items-center justify-between px-5 py-5 sm:px-8">
        <BrandLogo className="h-14" />
        <div className="flex items-center gap-2">
          <Link
            to="/login"
            className="inline-flex min-h-10 items-center rounded-xl border border-border bg-card px-4 text-sm font-semibold transition hover:border-primary/50"
          >
            Log in
          </Link>
          <Link
            to="/register"
            className="hidden min-h-10 items-center rounded-xl bg-primary px-4 text-sm font-semibold text-primary-foreground shadow-soft transition hover:opacity-90 sm:inline-flex"
          >
            Sign up free
          </Link>
        </div>
      </header>

      <main className="mx-auto w-full max-w-6xl px-5 pb-16 sm:px-8">
        <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#D9480F] via-[#C2410C] to-[#8F2E0B] px-6 py-12 text-white shadow-lift sm:px-12 sm:py-16">
          <div className="pointer-events-none absolute -right-16 -top-24 h-64 w-64 rounded-full bg-[#FF8A2B]/40 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 left-1/3 h-56 w-56 rounded-full bg-[#FFB347]/20 blur-3xl" />
          <div className="relative max-w-2xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1.5 text-xs font-semibold ring-1 ring-white/25">
              <Sparkles className="h-3.5 w-3.5" /> Built for Classes 1 to 12
            </span>
            <p className="mt-5 text-sm font-semibold text-white/85">
              Hello User <span aria-hidden="true">👋</span>
            </p>
            <h1 className="mt-2 font-display text-[clamp(2rem,5.4vw,3.4rem)] font-semibold leading-[1.05] tracking-tight">
              Your AI study planner, focus timer and homework helper
            </h1>
            <p className="mt-4 max-w-lg text-base leading-relaxed text-white/85">
              StudyHard plans your revision around your class, board and subjects, keeps you on schedule with smart reminders,
              and answers your doubts with an AI study assistant that already knows your syllabus.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                to="/register"
                className="inline-flex min-h-12 items-center gap-2 rounded-xl bg-white px-6 text-sm font-semibold text-[#8F2E0B] shadow-soft transition hover:bg-white/90"
              >
                Create a free account <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/login"
                className="inline-flex min-h-12 items-center rounded-xl border border-white/30 px-6 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                Log in
              </Link>
            </div>
            <p className="mt-4 text-xs text-white/75">
              Free plan: 10 AI messages a day and 3 study reminders. Pro is ₹300/month.
            </p>
          </div>
        </section>

        <section className="mt-12" aria-labelledby="features-heading">
          <h2 id="features-heading" className="font-display text-2xl font-semibold tracking-tight sm:text-3xl">
            Everything you need to study smarter
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">
            One workspace for planning, revising and practising, instead of five different apps and a notebook.
          </p>
          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {features.map(({ icon: Icon, title, text }) => (
              <article key={title} className="rounded-2xl border border-border bg-card p-5 shadow-soft">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-accent text-accent-foreground">
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="mt-3 text-sm font-semibold">{title}</h3>
                <p className="mt-1 text-[13px] leading-relaxed text-muted-foreground">{text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="mt-12" aria-labelledby="boards-heading">
          <h2 id="boards-heading" className="font-display text-2xl font-semibold tracking-tight sm:text-3xl">
            Built for your board
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">
            Your notes, quizzes and explanations match the syllabus you actually sit exams for.
          </p>
          <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {boards.map((b) => (
              <div key={b.name} className="rounded-2xl border border-border bg-card p-4">
                <h3 className="text-sm font-semibold">{b.name}</h3>
                <p className="mt-1 text-[13px] leading-relaxed text-muted-foreground">{b.text}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-12" aria-labelledby="plans-heading">
          <h2 id="plans-heading" className="font-display text-2xl font-semibold tracking-tight sm:text-3xl">
            Simple plans
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">
            Start free. Upgrade to Pro when you want unlimited AI help and full test analytics.
          </p>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            {plans.map((plan) => (
              <div
                key={plan.name}
                className={`rounded-2xl border p-5 ${plan.featured ? "border-pro/40 bg-card shadow-lift" : "border-border bg-card"}`}
              >
                <div className="flex items-baseline justify-between">
                  <h3 className="font-display text-lg font-semibold">{plan.name}</h3>
                  <p className="text-sm font-semibold">
                    {plan.price} <span className="text-xs font-normal text-muted-foreground">{plan.note}</span>
                  </p>
                </div>
                <ul className="mt-3 space-y-1.5">
                  {plan.points.map((p) => (
                    <li key={p} className="flex items-start gap-2 text-[13px] text-foreground">
                      <Check className={`mt-0.5 h-3.5 w-3.5 shrink-0 ${plan.featured ? "text-pro" : "text-success"}`} strokeWidth={3} />
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      </main>

      <footer className="border-t border-border">
        <div className="mx-auto flex w-full max-w-6xl flex-col items-start justify-between gap-3 px-5 py-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:px-8">
          <div className="flex items-center gap-2">
            <BrandLogo className="h-9" />
          </div>
          <p className="flex items-center gap-1.5">
            <BookOpen className="h-3.5 w-3.5" /> A study workspace for Indian school students, Classes 1 to 12.
          </p>
        </div>
      </footer>
    </div>
  );
}