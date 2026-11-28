import { useEffect, useState } from "react";
import { Loader2, BellOff, Lock } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { base44 } from "@/api/base44Client";
import { useAuth } from "@/lib/AuthContext";
import ResponsiveDialog from "@/components/ResponsiveDialog";
import { dateKey } from "@/lib/study";

const types = ["revision", "homework", "practice", "test"];

export default function TaskDialog({ open, onOpenChange, onCreated, defaultDate, isPro, reminderCount = 0 }) {
  const { user } = useAuth();
  const subjects = user?.subjects?.length ? user.subjects : ["Mathematics", "Science"];
  const reminderLocked = !isPro && reminderCount >= 3;

  const [form, setForm] = useState({
    title: "",
    subject: subjects[0],
    type: "revision",
    due_date: defaultDate || dateKey(),
    start_time: "17:00",
    duration_minutes: 30,
    reminder: true,
  });
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (open) {
      setForm((f) => ({ ...f, due_date: defaultDate || dateKey(), subject: subjects[0] }));
      setError("");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  async function save() {
    if (!form.title.trim()) {
      setError("Give this study block a title.");
      return;
    }
    setSaving(true);
    setError("");
    try {
      let reminderAt = null;
      if (form.reminder && !reminderLocked && form.start_time) {
        const when = new Date(`${form.due_date}T${form.start_time}:00`);
        when.setMinutes(when.getMinutes() - 15);
        reminderAt = when.toISOString();
      }
      const created = await base44.entities.StudyTask.create({
        title: form.title.trim(),
        subject: form.subject,
        type: form.type,
        due_date: form.due_date,
        start_time: form.start_time,
        duration_minutes: Number(form.duration_minutes) || 30,
        reminder_at: reminderAt,
        completed: false,
        priority: form.type === "test" ? "high" : "medium",
      });
      onCreated?.(created);
      onOpenChange(false);
      setForm({ ...form, title: "" });
    } catch (err) {
      setError("Could not save this task. Please try again.");
    } finally {
      setSaving(false);
    }
  }

  const field = "mt-1 min-h-11 w-full rounded-xl border border-border bg-card px-3 text-base outline-none focus:border-primary sm:text-sm";

  return (
    <ResponsiveDialog open={open} onOpenChange={onOpenChange}>
      <div className="flex max-h-[88vh] flex-col">
        <div className="border-b border-border px-5 py-4">
          <p className="font-display text-lg font-semibold">Add a study block</p>
          <p className="mt-0.5 text-xs text-muted-foreground">Homework, revision or a practice slot.</p>
        </div>

        <div className="flex-1 space-y-3 overflow-y-auto px-5 py-4">
          <div>
            <label className="text-xs font-semibold" htmlFor="task-title">What will you study?</label>
            <input
              id="task-title"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              placeholder="e.g. Maths · Exercise 8.2"
              className={field}
            />
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="text-xs font-semibold" htmlFor="task-subject">Subject</label>
              <select id="task-subject" value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} className={field}>
                {subjects.map((s) => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
            <div>
              <label className="text-xs font-semibold" htmlFor="task-type">Type</label>
              <select id="task-type" value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })} className={`${field} capitalize`}>
                {types.map((t) => <option key={t} value={t} className="capitalize">{t}</option>)}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="text-xs font-semibold" htmlFor="task-date">Date</label>
              <input id="task-date" type="date" value={form.due_date} onChange={(e) => setForm({ ...form, due_date: e.target.value })} className={field} />
            </div>
            <div>
              <label className="text-xs font-semibold" htmlFor="task-time">Start time</label>
              <input id="task-time" type="time" value={form.start_time} onChange={(e) => setForm({ ...form, start_time: e.target.value })} className={field} />
            </div>
          </div>

          <div>
            <label className="text-xs font-semibold" htmlFor="task-duration">Focus length</label>
            <select id="task-duration" value={form.duration_minutes} onChange={(e) => setForm({ ...form, duration_minutes: e.target.value })} className={field}>
              {[15, 20, 25, 30, 45, 60, 90].map((m) => <option key={m} value={m}>{m} minutes</option>)}
            </select>
          </div>

          <button
            type="button"
            onClick={() => !reminderLocked && setForm({ ...form, reminder: !form.reminder })}
            className={`flex w-full items-center justify-between rounded-xl border px-3 py-3 text-left ${
              reminderLocked ? "border-border bg-secondary/60" : form.reminder ? "border-primary bg-accent" : "border-border"
            }`}
          >
            <span className="flex items-center gap-2 text-sm font-medium">
              {reminderLocked ? <Lock className="h-4 w-4 text-muted-foreground" /> : <BellOff className="h-4 w-4 text-primary" />}
              Remind me 15 minutes before
            </span>
            <span className={`text-[11px] font-semibold ${form.reminder && !reminderLocked ? "text-accent-foreground" : "text-muted-foreground"}`}>
              {reminderLocked ? "Pro" : form.reminder ? "On" : "Off"}
            </span>
          </button>
          {reminderLocked && (
            <p className="text-[11px] text-muted-foreground">
              Free plan includes 3 active reminders. <Link to="/upgrade" className="font-semibold text-primary">Go Pro</Link> for unlimited.
            </p>
          )}

          {error && <p className="rounded-lg bg-destructive/10 px-3 py-2 text-xs text-destructive">{error}</p>}
        </div>

        <div className="border-t border-border px-5 py-4">
          <button
            onClick={save}
            disabled={saving}
            className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-primary text-sm font-semibold text-primary-foreground disabled:opacity-60"
          >
            {saving && <Loader2 className="h-4 w-4 animate-spin" />} Add to timetable
          </button>
        </div>
      </div>
    </ResponsiveDialog>
  );
}