import { Link } from "@tanstack/react-router";
import { Check, ChevronRight, CalendarCheck } from "lucide-react";

const typeTone = {
  revision: "bg-accent text-accent-foreground",
  homework: "bg-[#E0F2FE] text-[#075985]",
  practice: "bg-success/10 text-success",
  test: "bg-pro/10 text-pro",
};

export function TaskRow({ task, onToggle }) {
  return (
    <li className="flex items-start gap-3 rounded-2xl border border-border/70 bg-background/60 px-3 py-2.5">
      <button
        onClick={() => onToggle?.(task)}
        aria-label={task.done ? "Mark as pending" : "Mark as done"}
        className={`mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-md border transition ${
          task.done ? "border-success bg-success text-white" : "border-border bg-card hover:border-primary"
        }`}
      >
        {task.done && <Check className="h-3.5 w-3.5" strokeWidth={3} />}
      </button>
      <div className="min-w-0 flex-1">
        <p className={`text-[13px] font-semibold leading-snug ${task.done ? "text-muted-foreground line-through" : "text-foreground"}`}>
          {task.title}
        </p>
        <div className="mt-1 flex flex-wrap items-center gap-1.5">
          <span className="text-[11px] font-medium text-muted-foreground">{task.time}</span>
          <span className="h-1 w-1 rounded-full bg-border" />
          <span className="text-[11px] text-muted-foreground">{task.subject}</span>
          <span className={`rounded-full px-1.5 py-0.5 text-[10px] font-semibold capitalize ${typeTone[task.type] || "bg-secondary text-muted-foreground"}`}>
            {task.type}
          </span>
        </div>
      </div>
    </li>
  );
}

export default function TimetableCard({ tasks = [], onToggle }) {
  const done = tasks.filter((t) => t.done).length;
  return (
    <section className="rounded-3xl border border-border bg-card p-5 shadow-soft">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <CalendarCheck className="h-4 w-4 text-primary" />
          <h2 className="text-sm font-semibold">Today&rsquo;s plan</h2>
        </div>
        <Link to="/timetable" className="flex items-center gap-0.5 text-xs font-semibold text-primary">
          View all <ChevronRight className="h-3.5 w-3.5" />
        </Link>
      </div>
      <p className="mt-1 text-xs text-muted-foreground">
        {tasks.length ? `${done} of ${tasks.length} done` : "Nothing scheduled yet"}
      </p>

      {tasks.length ? (
        <ul className="mt-3 space-y-2">
          {tasks.slice(0, 4).map((task) => (
            <TaskRow key={task.id} task={task} onToggle={onToggle} />
          ))}
        </ul>
      ) : (
        <div className="mt-3 rounded-2xl border border-dashed border-border px-4 py-8 text-center">
          <p className="text-sm font-semibold">Your day is free</p>
          <p className="mt-1 text-xs text-muted-foreground">Add a homework task or revision block to get started.</p>
          <Link to="/timetable" className="mt-3 inline-flex min-h-9 items-center rounded-lg bg-primary px-3 text-xs font-semibold text-primary-foreground">
            Plan my day
          </Link>
        </div>
      )}
    </section>
  );
}