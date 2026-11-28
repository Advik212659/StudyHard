import { useEffect, useMemo, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Plus, Trash2, Check, Clock, CalendarDays, Bell } from "lucide-react";
import { toast } from "sonner";
import { base44 } from "@/api/base44Client";
import { useAuth } from "@/lib/AuthContext";
import usePlan from "@/hooks/usePlan";
import TaskDialog from "@/components/tasks/TaskDialog";
import { dateKey, dayLabel, prettyTime } from "@/lib/study";

export const Route = createFileRoute("/_authed/timetable")({
  head: () => ({ meta: [{ title: "Timetable — StudyHard" }] }),
  component: TimetablePage,
});

const filters = ["Today", "Upcoming", "All", "Done"];
const typeTone = {
  revision: "bg-accent text-accent-foreground",
  homework: "bg-[#E0F2FE] text-[#075985]",
  practice: "bg-success/10 text-success",
  test: "bg-pro/10 text-pro",
};

function TimetablePage() {
  const { user } = useAuth();
  const { isPro } = usePlan();
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("Today");
  const [open, setOpen] = useState(false);

  const today = dateKey();

  async function load() {
    const page = await base44.entities.StudyTask.list({ sort: "-due_date", limit: 200 });
    setTasks(page?.items || []);
    setLoading(false);
  }

  useEffect(() => {
    load();
  }, []);

  const reminderCount = tasks.filter((t) => t.reminder_at && !t.completed).length;

  const visible = useMemo(() => {
    const list = tasks.filter((t) => {
      if (filter === "Today") return t.due_date === today && !t.completed;
      if (filter === "Upcoming") return t.due_date > today && !t.completed;
      if (filter === "Done") return t.completed;
      return true;
    });
    return list.sort((a, b) => (a.due_date + (a.start_time || "")).localeCompare(b.due_date + (b.start_time || "")));
  }, [tasks, filter, today]);

  const groups = useMemo(() => {
    const map = new Map();
    visible.forEach((t) => {
      const key = t.due_date;
      if (!map.has(key)) map.set(key, []);
      map.get(key).push(t);
    });
    return Array.from(map.entries());
  }, [visible]);

  async function toggle(task) {
    setTasks((prev) => prev.map((t) => (t.id === task.id ? { ...t, completed: !t.completed } : t)));
    await base44.entities.StudyTask.update(task.id, { completed: !task.completed });
    if (!task.completed) {
      toast.success("Nice work — one less thing to worry about.");
    }
  }

  async function remove(task) {
    setTasks((prev) => prev.filter((t) => t.id !== task.id));
    await base44.entities.StudyTask.delete(task.id);
    toast("Task removed");
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl font-semibold">Your timetable</h1>
          <p className="mt-0.5 text-sm text-muted-foreground">
            {user?.board || "CBSE"} · {user?.class_level || "Class 10"} · reminders arrive 15 minutes before each block
          </p>
        </div>
        <button
          onClick={() => setOpen(true)}
          className="inline-flex min-h-11 items-center gap-1.5 rounded-xl bg-primary px-4 text-sm font-semibold text-primary-foreground shadow-soft"
        >
          <Plus className="h-4 w-4" /> Add study block
        </button>
      </div>

      <div className="flex gap-1.5 overflow-x-auto pb-1 no-scrollbar">
        {filters.map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`min-h-9 shrink-0 rounded-full px-3.5 text-xs font-semibold transition ${
              filter === f ? "bg-foreground text-background" : "bg-card text-muted-foreground ring-1 ring-border"
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="h-40 animate-pulse rounded-3xl border border-border bg-card" />
      ) : groups.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-border bg-card px-5 py-14 text-center">
          <CalendarDays className="mx-auto h-8 w-8 text-muted-foreground/60" />
          <p className="mt-3 font-display text-lg font-semibold">Nothing here yet</p>
          <p className="mt-1 text-sm text-muted-foreground">Add your homework and revision blocks to build a steady routine.</p>
          <button onClick={() => setOpen(true)} className="mt-4 inline-flex min-h-11 items-center gap-1.5 rounded-xl bg-primary px-4 text-sm font-semibold text-primary-foreground">
            <Plus className="h-4 w-4" /> Add study block
          </button>
        </div>
      ) : (
        <div className="space-y-5">
          {groups.map(([date, items]) => (
            <section key={date}>
              <div className="mb-2 flex items-center gap-2">
                <h2 className="text-sm font-semibold">{dayLabel(date)}</h2>
                <span className="text-[11px] text-muted-foreground">{items.length} block{items.length > 1 ? "s" : ""}</span>
              </div>
              <ul className="space-y-2">
                {items.map((t) => (
                  <li key={t.id} className="flex items-start gap-3 rounded-2xl border border-border bg-card px-3 py-3 shadow-soft">
                    <button
                      onClick={() => toggle(t)}
                      aria-label={t.completed ? "Mark pending" : "Mark done"}
                      className={`mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-md border transition ${
                        t.completed ? "border-success bg-success text-white" : "border-border hover:border-primary"
                      }`}
                    >
                      {t.completed && <Check className="h-4 w-4" strokeWidth={3} />}
                    </button>
                    <div className="min-w-0 flex-1">
                      <p className={`text-sm font-semibold leading-snug ${t.completed ? "text-muted-foreground line-through" : ""}`}>{t.title}</p>
                      <div className="mt-1 flex flex-wrap items-center gap-1.5 text-[11px] text-muted-foreground">
                        <span className="flex items-center gap-1"><Clock className="h-3 w-3" /> {t.start_time ? prettyTime(t.start_time) : "Anytime"}</span>
                        <span>·</span>
                        <span>{t.subject}</span>
                        <span className={`rounded-full px-1.5 py-0.5 font-semibold capitalize ${typeTone[t.type] || "bg-secondary"}`}>{t.type}</span>
                        {t.reminder_at && <span className="flex items-center gap-0.5 text-primary"><Bell className="h-3 w-3" /> reminder</span>}
                      </div>
                    </div>
                    <button onClick={() => remove(t)} aria-label="Delete task" className="grid h-8 w-8 shrink-0 place-items-center rounded-lg text-muted-foreground hover:bg-destructive/10 hover:text-destructive">
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      )}

      <TaskDialog
        open={open}
        onOpenChange={setOpen}
        onCreated={(task) => {
          setTasks((prev) => [task, ...prev]);
          setFilter("Today");
          toast.success("Study block added");
        }}
        isPro={isPro}
        reminderCount={reminderCount}
      />
    </div>
  );
}