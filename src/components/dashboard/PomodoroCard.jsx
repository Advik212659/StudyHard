import { useEffect, useState } from "react";
import { Play, Pause, RotateCcw, Timer } from "lucide-react";
import FocusRing from "@/components/dashboard/FocusRing";

const PRESETS = [15, 25, 45];

export default function PomodoroCard({ subject = "Mathematics", onComplete }) {
  const [minutes, setMinutes] = useState(25);
  const [left, setLeft] = useState(25 * 60);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => setLeft((s) => Math.max(0, s - 1)), 1000);
    return () => clearInterval(id);
  }, [running]);

  useEffect(() => {
    if (left === 0 && running) {
      setRunning(false);
      onComplete?.(minutes);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [left]);

  const pick = (m) => {
    setMinutes(m);
    setLeft(m * 60);
    setRunning(false);
  };
  const reset = () => {
    setRunning(false);
    setLeft(minutes * 60);
  };
  const mm = String(Math.floor(left / 60)).padStart(2, "0");
  const ss = String(left % 60).padStart(2, "0");

  return (
    <section id="focus" className="rounded-3xl border border-border bg-card p-5 shadow-soft">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Timer className="h-4 w-4 text-primary" />
          <h2 className="text-sm font-semibold">Focus timer</h2>
        </div>
        <span className="rounded-full bg-accent px-2.5 py-1 text-[11px] font-semibold text-accent-foreground">{subject}</span>
      </div>

      <div className="mt-4 flex flex-col items-center">
        <FocusRing progress={1 - left / (minutes * 60)}>
          <div>
            <p className="font-display text-[2.35rem] font-semibold leading-none tabular-nums tracking-tight">{mm}:{ss}</p>
            <p className="mt-1 text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
              {running ? "Focusing" : left === 0 ? "Done" : "Ready"}
            </p>
          </div>
        </FocusRing>

        <div className="mt-4 flex items-center gap-2">
          <button
            onClick={() => setRunning((r) => !r)}
            className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-primary px-5 text-sm font-semibold text-primary-foreground shadow-soft transition hover:opacity-90"
          >
            {running ? <Pause className="h-4 w-4" fill="currentColor" /> : <Play className="h-4 w-4" fill="currentColor" />}
            {running ? "Pause" : "Start focus"}
          </button>
          <button onClick={reset} aria-label="Reset timer" className="grid h-11 w-11 place-items-center rounded-xl border border-border text-muted-foreground hover:bg-secondary">
            <RotateCcw className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-4 flex gap-1.5">
          {PRESETS.map((m) => (
            <button
              key={m}
              onClick={() => pick(m)}
              className={`min-h-9 rounded-lg px-3 text-xs font-semibold transition ${
                minutes === m ? "bg-foreground text-background" : "bg-secondary text-muted-foreground hover:text-foreground"
              }`}
            >
              {m} min
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}