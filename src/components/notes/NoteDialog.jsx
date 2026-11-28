import { useState } from "react";
import { Loader2 } from "lucide-react";
import { base44 } from "@/api/base44Client";
import { useAuth } from "@/lib/AuthContext";
import ResponsiveDialog from "@/components/ResponsiveDialog";

export default function NoteDialog({ open, onOpenChange, onCreated }) {
  const { user } = useAuth();
  const subjects = user?.subjects?.length ? user.subjects : ["Mathematics", "Science"];
  const [form, setForm] = useState({ title: "", subject: subjects[0], chapter: "", content: "" });
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const field = "mt-1 min-h-11 w-full rounded-xl border border-border bg-card px-3 text-base outline-none focus:border-primary sm:text-sm";

  async function save() {
    if (!form.title.trim() || !form.content.trim()) {
      setError("A title and some notes are needed.");
      return;
    }
    setSaving(true);
    setError("");
    try {
      const created = await base44.entities.Note.create({
        title: form.title.trim(),
        subject: form.subject,
        chapter: form.chapter.trim(),
        content: form.content.trim(),
        source: "manual",
      });
      onCreated?.(created);
      onOpenChange(false);
      setForm({ title: "", subject: form.subject, chapter: "", content: "" });
    } catch (err) {
      setError("Could not save this note. Please try again.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <ResponsiveDialog open={open} onOpenChange={onOpenChange}>
      <div className="flex max-h-[88vh] flex-col">
        <div className="border-b border-border px-5 py-4">
          <p className="font-display text-lg font-semibold">New revision note</p>
          <p className="mt-0.5 text-xs text-muted-foreground">Write it in your own words — that is what makes it stick.</p>
        </div>
        <div className="flex-1 space-y-3 overflow-y-auto px-5 py-4">
          <div>
            <label className="text-xs font-semibold" htmlFor="note-title">Title</label>
            <input id="note-title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder="e.g. Laws of reflection" className={field} />
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="text-xs font-semibold" htmlFor="note-subject">Subject</label>
              <select id="note-subject" value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} className={field}>
                {subjects.map((s) => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
            <div>
              <label className="text-xs font-semibold" htmlFor="note-chapter">Chapter</label>
              <input id="note-chapter" value={form.chapter} onChange={(e) => setForm({ ...form, chapter: e.target.value })} placeholder="Ch 4" className={field} />
            </div>
          </div>
          <div>
            <label className="text-xs font-semibold" htmlFor="note-content">Notes</label>
            <textarea
              id="note-content"
              rows={8}
              value={form.content}
              onChange={(e) => setForm({ ...form, content: e.target.value })}
              placeholder="Key definitions, formulas, diagrams explained in words…"
              className="mt-1 w-full rounded-xl border border-border bg-card px-3 py-2.5 text-base outline-none focus:border-primary sm:text-sm"
            />
          </div>
          {error && <p className="rounded-lg bg-destructive/10 px-3 py-2 text-xs text-destructive">{error}</p>}
        </div>
        <div className="border-t border-border px-5 py-4">
          <button onClick={save} disabled={saving} className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-primary text-sm font-semibold text-primary-foreground disabled:opacity-60">
            {saving && <Loader2 className="h-4 w-4 animate-spin" />} Save note
          </button>
        </div>
      </div>
    </ResponsiveDialog>
  );
}