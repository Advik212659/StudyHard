import { Check, Flame, Trophy } from "lucide-react";

export default function StreakCard({ streak }) {
  const { current = 0, best = 0, todayDone = false, daysStudied = 0, week = [] } = streak || {};

  const message = todayDone
    ? "Today's session is done. Come back tomorrow to extend it."
    : current > 0
      ? `One focus session today takes you to ${current + 1} days.`
      : "Finish a focus session today to start your streak.";

  return (
    <section aria-label="Study streak" className="rounded-3xl border border-border bg-card p-5 shadow-soft">
      <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-4">
          <span className="grid h-16 w-16 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-[#FF8A2B] to-[#D9480F] text-white shadow-lift">
            <Flame className="h-8 w-8 animate-flame-pulse" fill="currentColor" strokeWidth={1.5} />
          </span>
          <div>
            <p className="flex items-baseline gap-1.5">
              <span className="font-display text-4xl font-semibold leading-none">{current}</span>
              <span className="text-sm font-semibold text-muted-foreground">day streak</span>
            </p>
            <p className="mt-1.5 text-[13px] leading-relaxed text-muted-foreground">{message}</p>
          </div>
        </div>

        <div>
          <p className="mb-1.5 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">Last 7 days</p>
          <div className="flex items-center gap-1.5">
            {week.map((day) => (
              <span
                key={day.key}
                className={`grid h-9 w-9 place-items-center rounded-xl text-[11px] font-semibold ${
                  day.done
                    ? "bg-primary text-primary-foreground"
                    : day.isToday
                      ? "border border-dashed border-primary/60 text-primary"
                      : "bg-secondary text-muted-foreground"
                }`}
              >
                {day.label}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 border-t border-border pt-3 text-[11px] text-muted-foreground">
        <span className="inline-flex items-center gap-1">
          <Trophy className="h-3.5 w-3.5 text-[#B45309]" /> Personal best: {best} {best === 1 ? "day" : "days"}
        </span>
        <span>
          {daysStudied} study {daysStudied === 1 ? "day" : "days"} recorded
        </span>
        <span className={`inline-flex items-center gap-1 ${todayDone ? "text-success" : ""}`}>
          <Check className="h-3.5 w-3.5" /> {todayDone ? "Today done" : "Today still open"}
        </span>
      </div>
    </section>
  );
}