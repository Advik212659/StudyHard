import { useEffect, useMemo, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Plus, Search, NotebookPen, Sparkles } from "lucide-react";
import { base44 } from "@/api/base44Client";
import { useAuth } from "@/lib/AuthContext";
import NoteDialog from "@/components/notes/NoteDialog";
import NoteView from "@/components/notes/NoteView";

export const Route = createFileRoute("/_authed/notes")({
  head: () => ({ meta: [{ title: "Revision Notes — StudyHard" }] }),
  component: NotesPage,
});

function NotesPage() {
  const { user } = useAuth();
  const subjects = user?.subjects?.length ? user.subjects : ["Mathematics", "Science"];
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [q, setQ] = useState("");
  const [subject, setSubject] = useState("All");
  const [openNew, setOpenNew] = useState(false);
  const [active, setActive] = useState(null);

  useEffect(() => {
    (async () => {
      const page = await base44.entities.Note.list({ sort: "-created_date", limit: 100 });
      setNotes(page?.items || []);
      setLoading(false);
    })();
  }, []);

  const visible = useMemo(
    () =>
      notes.filter((n) => {
        const matchSubject = subject === "All" || n.subject === subject;
        const text = `${n.title} ${n.chapter || ""} ${n.content}`.toLowerCase();
        return matchSubject && text.includes(q.toLowerCase());
      }),
    [notes, subject, q],
  );

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl font-semibold">Revision notes</h1>
          <p className="mt-0.5 text-sm text-muted-foreground">Your own words, chapter by chapter.</p>
        </div>
        <button onClick={() => setOpenNew(true)} className="inline-flex min-h-11 items-center gap-1.5 rounded-xl bg-primary px-4 text-sm font-semibold text-primary-foreground shadow-soft">
          <Plus className="h-4 w-4" /> New note
        </button>
      </div>

      <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
        <div className="flex min-h-11 flex-1 items-center gap-2 rounded-xl border border-border bg-card px-3">
          <Search className="h-4 w-4 text-muted-foreground" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search your notes"
            className="min-w-0 flex-1 bg-transparent text-base outline-none placeholder:text-muted-foreground sm:text-sm"
          />
        </div>
        <div className="flex gap-1.5 overflow-x-auto pb-1 no-scrollbar">
          {["All", ...subjects].map((s) => (
            <button
              key={s}
              onClick={() => setSubject(s)}
              className={`min-h-9 shrink-0 rounded-full px-3 text-xs font-semibold transition ${
                subject === s ? "bg-foreground text-background" : "bg-card text-muted-foreground ring-1 ring-border"
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <div className="h-40 animate-pulse rounded-3xl border border-border bg-card" />
      ) : visible.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-border bg-card px-5 py-14 text-center">
          <NotebookPen className="mx-auto h-8 w-8 text-muted-foreground/60" />
          <p className="mt-3 font-display text-lg font-semibold">{notes.length ? "No notes match that" : "Your notebook is empty"}</p>
          <p className="mt-1 text-sm text-muted-foreground">{notes.length ? "Try another subject or search word." : "Write your first chapter note and Pro can summarise it for you."}</p>
          {!notes.length && (
            <button onClick={() => setOpenNew(true)} className="mt-4 inline-flex min-h-11 items-center gap-1.5 rounded-xl bg-primary px-4 text-sm font-semibold text-primary-foreground">
              <Plus className="h-4 w-4" /> New note
            </button>
          )}
        </div>
      ) : (
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {visible.map((n) => (
            <button
              key={n.id}
              onClick={() => setActive(n)}
              className="flex flex-col rounded-3xl border border-border bg-card p-4 text-left shadow-soft transition hover:border-primary/50"
            >
              <div className="flex items-center justify-between">
                <span className="rounded-full bg-accent px-2 py-0.5 text-[10px] font-semibold text-accent-foreground">{n.subject}</span>
                {n.summary && <Sparkles className="h-3.5 w-3.5 text-pro" />}
              </div>
              <p className="mt-2 font-display text-base font-semibold leading-snug">{n.title}</p>
              {n.chapter && <p className="text-[11px] text-muted-foreground">{n.chapter}</p>}
              <p className="mt-2 line-clamp-3 text-[12px] leading-relaxed text-muted-foreground">{n.content}</p>
            </button>
          ))}
        </div>
      )}

      <NoteDialog
        open={openNew}
        onOpenChange={setOpenNew}
        onCreated={(note) => setNotes((prev) => [note, ...prev])}
      />
      <NoteView
        note={active}
        open={!!active}
        onOpenChange={(o) => !o && setActive(null)}
        onUpdated={(updated) => {
          setNotes((prev) => prev.map((n) => (n.id === updated.id ? updated : n)));
          setActive(updated);
        }}
        onDeleted={(note) => setNotes((prev) => prev.filter((n) => n.id !== note.id))}
      />
    </div>
  );
}