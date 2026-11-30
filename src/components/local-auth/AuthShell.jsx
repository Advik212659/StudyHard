import { Link } from "@tanstack/react-router";
import { Check } from "lucide-react";
import BrandLogo from "@/components/BrandLogo";

const highlights = [
  "Your timetable, notes, flashcards and tests saved in this browser",
  "An AI study buddy that works without an internet connection",
  "Mock tests and analytics for every chapter you study",
];

export default function AuthShell({ title, subtitle, children, footer }) {
  return (
    <div className="min-h-screen bg-background">
      <div className="mx-auto grid min-h-screen w-full max-w-5xl items-center gap-8 px-5 py-8 lg:grid-cols-2 lg:gap-16">
        <aside className="relative hidden overflow-hidden rounded-3xl bg-gradient-to-br from-[#D9480F] via-[#C2410C] to-[#8F2E0B] p-9 text-white shadow-lift lg:block">
          <div className="pointer-events-none absolute -right-16 -top-20 h-56 w-56 rounded-full bg-[#FF8A2B]/40 blur-3xl" />
          <div className="relative">
            <Link to="/" aria-label="StudyHard home" className="inline-flex">
              <BrandLogo className="h-16" />
            </Link>
            <h2 className="mt-8 font-display text-[clamp(1.7rem,2.6vw,2.3rem)] font-semibold leading-tight">
              Everything you study, in one private space.
            </h2>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-white/85">
              StudyHard keeps your account and your notes on this device, so nothing is sent anywhere and it works even
              when the internet does not.
            </p>
            <ul className="mt-8 space-y-3 text-sm">
              {highlights.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-white/90">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#FFD08A]" strokeWidth={3} /> {item}
                </li>
              ))}
            </ul>
          </div>
        </aside>

        <main className="mx-auto w-full max-w-md">
          <div className="mb-6 flex justify-center lg:hidden">
            <Link to="/" aria-label="StudyHard home">
              <BrandLogo className="h-14" />
            </Link>
          </div>
          <div className="rounded-3xl border border-border bg-card p-6 shadow-soft sm:p-8">
            <h1 className="font-display text-2xl font-semibold tracking-tight">{title}</h1>
            {subtitle && <p className="mt-1 text-sm text-muted-foreground">{subtitle}</p>}
            <div className="mt-5">{children}</div>
          </div>
          {footer && <div className="mt-4 text-center text-[13px] text-muted-foreground">{footer}</div>}
        </main>
      </div>
    </div>
  );
}