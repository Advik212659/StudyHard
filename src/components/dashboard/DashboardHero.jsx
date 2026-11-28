import { Link } from "@tanstack/react-router";
import { Play, CalendarDays } from "lucide-react";
import StreakBadge from "@/components/dashboard/StreakBadge";

export default function DashboardHero({ name, board, className, streak = 0, focusSubject = "Mathematics" }) {
  const first = (name || "there").split(" ")[0];
  return (
    <section className="relative -mx-4 overflow-hidden bg-gradient-to-br from-[#D9480F] via-[#C2410C] to-[#8F2E0B] px-5 py-7 text-white sm:mx-0 sm:rounded-3xl sm:px-8 sm:py-9 sm:shadow-lift">
      <div className="pointer-events-none absolute -right-16 -top-24 h-64 w-64 rounded-full bg-[#FF8A2B]/40 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 left-1/3 h-56 w-56 rounded-full bg-[#FFB347]/20 blur-3xl" />
      <div className="relative">
        <div className="flex flex-wrap items-center gap-2">
          <StreakBadge count={streak} />
          <span className="rounded-full bg-white/10 px-3 py-1.5 text-xs font-semibold text-white ring-1 ring-white/20">
            {board || "CBSE"} · {className || "Class 10"}
          </span>
        </div>
        <h1 className="mt-4 font-display text-[clamp(1.85rem,4vw,3rem)] font-semibold leading-[1.07] tracking-tight">
          Hello {first} <span aria-hidden="true">👋</span>
          <span className="mt-1 block text-white/85">Let&rsquo;s conquer {focusSubject} today.</span>
        </h1>
        <p className="mt-3 max-w-md text-sm leading-relaxed text-white/85">
          Two revision blocks and one quick quiz will keep your streak alive.
        </p>
        <div className="mt-5 flex flex-wrap items-center gap-2.5">
          <a
            href="#focus"
            className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-white px-4 text-sm font-semibold text-[#8F2E0B] shadow-soft transition hover:bg-white/90"
          >
            <Play className="h-4 w-4" fill="currentColor" /> Start 25m focus session
          </a>
          <Link
            to="/timetable"
            className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-white/30 px-4 text-sm font-semibold text-white transition hover:bg-white/10"
          >
            <CalendarDays className="h-4 w-4" /> Today&rsquo;s plan
          </Link>
        </div>
      </div>
    </section>
  );
}