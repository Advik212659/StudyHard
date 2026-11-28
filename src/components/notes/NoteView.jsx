import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { Sparkles, Loader2, Trash2, Lock } from "lucide-react";
import { toast } from "sonner";
import { base44 } from "@/api/base44Client";
import usePlan from "@/hooks/usePlan";
import { summarizeNote } from "@/lib/server-fns";
import ResponsiveDialog from "@/components/ResponsiveDialog";

export default function NoteView({ note, open, onOpenChange, onUpdated, onDeleted }) {
  const { isPro } = usePlan();
  const summarize = useServerFn(summarizeNote);
  const [busy, setBusy] = useState(false);
  const [summary, setSummary] = useState(note?.summary || "");

  async function runSummary() {
    if (!note || busy) return;
    setBusy(true);
    try {
      const res = await summarize({ data: { text: note.content, subject: note.subject } });
      if (res.proRequired) {
        toast.error("AI note summarisation is a Pro feature.");
        return;
      }
      setSummary(res.summary);
      const updated = await base44.entities.Note.update(note.id, { summary: res.summary });
      onUpdated?.(updated);
      toast.success("Summary ready");
    } catch (err) {
      toast.error("Could not summarise this note. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  async function remove() {
    if (!note) return;
    await base44.entities.Note.delete(note.id);
    onDeleted?.(note);
    onOpenChange(false);
    toast("Note deleted");
  }

  if (!note) return null;

  return (
    <ResponsiveDialog open={open} onOpenChange={onOpenChange}>
      <div className="flex max-h-[88vh] flex-col">
        <div className="border-b border-border px-5 py-4">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-primary">{note.subject}{note.chapter ? ` · ${note.chapter}` : ""}</p>
          <p className="mt-1 font-display text-lg font-semibold leading-snug">{note.title}</p>
        </div>
        <div className="flex-1 overflow-y-auto px-5 py-4">
          <p className="whitespace-pre-wrap text-sm leading-relaxed text-foreground">{note.content}</p>

          {summary && (
            <div className="mt-4 rounded-2xl border border-pro/30 bg-pro/5 p-3.5">
              <p className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-pro">
                <Sparkles className="h-3.5 w-3.5" /> AI summary
              </p>
              <p className="mt-1.5 whitespace-pre-wrap text-[13px] leading-relaxed">{summary}</p>
            </div>
          )}
        </div>
        <div className="flex items-center gap-2 border-t border-border px-5 py-4">
          {isPro ? (
            <button
              onClick={runSummary}
              disabled={busy}
              className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-xl bg-pro text-sm font-semibold text-pro-foreground disabled:opacity-60"
            >
              {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4" />}
              {summary ? "Re-summarise" : "Summarise with AI"}
            </button>
          ) : (
            <Link to="/upgrade" className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-xl border border-pro/40 text-sm font-semibold text-pro">
              <Lock className="h-4 w-4" /> AI summary is Pro
            </Link>
          )}
          <button onClick={remove} aria-label="Delete note" className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-border text-muted-foreground hover:bg-destructive/10 hover:text-destructive">
            <Trash2 className="h-4 w-4" />
          </button>
        </div>
      </div>
    </ResponsiveDialog>
  );
}import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { Sparkles, Loader2, Trash2, Lock } from "lucide-react";
import { toast } from "sonner";
import { base44 } from "@/api/base44Client";
import usePlan from "@/hooks/usePlan";
import { summarizeNote } from "@/lib/server-fns";
import ResponsiveDialog from "@/components/ResponsiveDialog";

export default function NoteView({ note, open, onOpenChange, onUpdated, onDeleted }) {
  const { isPro } = usePlan();
  const summarize = useServerFn(summarizeNote);
  const [busy, setBusy] = useState(false);
  const [summary, setSummary] = useState(note?.summary || "");

  async function runSummary() {
    if (!note || busy) return;
    setBusy(true);
    try {
      const res = await summarize({ data: { text: note.content, subject: note.subject } });
      if (res.proRequired) {
        toast.error("AI note summarisation is a Pro feature.");
        return;
      }
      setSummary(res.summary);
      const updated = await base44.entities.Note.update(note.id, { summary: res.summary });
      onUpdated?.(updated);
      toast.success("Summary ready");
    } catch (err) {
      toast.error("Could not summarise this note. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  async function remove() {
    if (!note) return;
    await base44.entities.Note.delete(note.id);
    onDeleted?.(note);
    onOpenChange(false);
    toast("Note deleted");
  }

  if (!note) return null;

  return (
    <ResponsiveDialog open={open} onOpenChange={onOpenChange}>
      <div className="flex max-h-[88vh] flex-col">
        <div className="border-b border-border px-5 py-4">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-primary">{note.subject}{note.chapter ? ` · ${note.chapter}` : ""}</p>
          <p className="mt-1 font-display text-lg font-semibold leading-snug">{note.title}</p>
        </div>
        <div className="flex-1 overflow-y-auto px-5 py-4">
          <p className="whitespace-pre-wrap text-sm leading-relaxed text-foreground">{note.content}</p>

          {summary && (
            <div className="mt-4 rounded-2xl border border-pro/30 bg-pro/5 p-3.5">
              <p className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-pro">
                <Sparkles className="h-3.5 w-3.5" /> AI summary
              </p>
              <p className="mt-1.5 whitespace-pre-wrap text-[13px] leading-relaxed">{summary}</p>
            </div>
          )}
        </div>
        <div className="flex items-center gap-2 border-t border-border px-5 py-4">
          {isPro ? (
            <button
              onClick={runSummary}
              disabled={busy}
              className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-xl bg-pro text-sm font-semibold text-pro-foreground disabled:opacity-60"
            >
              {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4" />}
              {summary ? "Re-summarise" : "Summarise with AI"}
            </button>
          ) : (
            <Link to="/upgrade" className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-xl border border-pro/40 text-sm font-semibold text-pro">
              <Lock className="h-4 w-4" /> AI summary is Pro
            </Link>
          )}
          <button onClick={remove} aria-label="Delete note" className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-border text-muted-foreground hover:bg-destructive/10 hover:text-destructive">
            <Trash2 className="h-4 w-4" />
          </button>
        </div>
      </div>
    </ResponsiveDialog>
  );
}import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { Sparkles, Loader2, Trash2, Lock } from "lucide-react";
import { toast } from "sonner";
import { base44 } from "@/api/base44Client";
import usePlan from "@/hooks/usePlan";
import { summarizeNote } from "@/lib/server-fns";
import ResponsiveDialog from "@/components/ResponsiveDialog";

export default function NoteView({ note, open, onOpenChange, onUpdated, onDeleted }) {
  const { isPro } = usePlan();
  const summarize = useServerFn(summarizeNote);
  const [busy, setBusy] = useState(false);
  const [summary, setSummary] = useState(note?.summary || "");

  async function runSummary() {
    if (!note || busy) return;
    setBusy(true);
    try {
      const res = await summarize({ data: { text: note.content, subject: note.subject } });
      if (res.proRequired) {
        toast.error("AI note summarisation is a Pro feature.");
        return;
      }
      setSummary(res.summary);
      const updated = await base44.entities.Note.update(note.id, { summary: res.summary });
      onUpdated?.(updated);
      toast.success("Summary ready");
    } catch (err) {
      toast.error("Could not summarise this note. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  async function remove() {
    if (!note) return;
    await base44.entities.Note.delete(note.id);
    onDeleted?.(note);
    onOpenChange(false);
    toast("Note deleted");
  }

  if (!note) return null;

  return (
    <ResponsiveDialog open={open} onOpenChange={onOpenChange}>
      <div className="flex max-h-[88vh] flex-col">
        <div className="border-b border-border px-5 py-4">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-primary">{note.subject}{note.chapter ? ` · ${note.chapter}` : ""}</p>
          <p className="mt-1 font-display text-lg font-semibold leading-snug">{note.title}</p>
        </div>
        <div className="flex-1 overflow-y-auto px-5 py-4">
          <p className="whitespace-pre-wrap text-sm leading-relaxed text-foreground">{note.content}</p>

          {summary && (
            <div className="mt-4 rounded-2xl border border-pro/30 bg-pro/5 p-3.5">
              <p className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-pro">
                <Sparkles className="h-3.5 w-3.5" /> AI summary
              </p>
              <p className="mt-1.5 whitespace-pre-wrap text-[13px] leading-relaxed">{summary}</p>
            </div>
          )}
        </div>
        <div className="flex items-center gap-2 border-t border-border px-5 py-4">
          {isPro ? (
            <button
              onClick={runSummary}
              disabled={busy}
              className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-xl bg-pro text-sm font-semibold text-pro-foreground disabled:opacity-60"
            >
              {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4" />}
              {summary ? "Re-summarise" : "Summarise with AI"}
            </button>
          ) : (
            <Link to="/upgrade" className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-xl border border-pro/40 text-sm font-semibold text-pro">
              <Lock className="h-4 w-4" /> AI summary is Pro
            </Link>
          )}
          <button onClick={remove} aria-label="Delete note" className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-border text-muted-foreground hover:bg-destructive/10 hover:text-destructive">
            <Trash2 className="h-4 w-4" />
          </button>
        </div>
      </div>
    </ResponsiveDialog>
  );
}import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { Sparkles, Loader2, Trash2, Lock } from "lucide-react";
import { toast } from "sonner";
import { base44 } from "@/api/base44Client";
import usePlan from "@/hooks/usePlan";
import { summarizeNote } from "@/lib/server-fns";
import ResponsiveDialog from "@/components/ResponsiveDialog";

export default function NoteView({ note, open, onOpenChange, onUpdated, onDeleted }) {
  const { isPro } = usePlan();
  const summarize = useServerFn(summarizeNote);
  const [busy, setBusy] = useState(false);
  const [summary, setSummary] = useState(note?.summary || "");

  async function runSummary() {
    if (!note || busy) return;
    setBusy(true);
    try {
      const res = await summarize({ data: { text: note.content, subject: note.subject } });
      if (res.proRequired) {
        toast.error("AI note summarisation is a Pro feature.");
        return;
      }
      setSummary(res.summary);
      const updated = await base44.entities.Note.update(note.id, { summary: res.summary });
      onUpdated?.(updated);
      toast.success("Summary ready");
    } catch (err) {
      toast.error("Could not summarise this note. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  async function remove() {
    if (!note) return;
    await base44.entities.Note.delete(note.id);
    onDeleted?.(note);
    onOpenChange(false);
    toast("Note deleted");
  }

  if (!note) return null;

  return (
    <ResponsiveDialog open={open} onOpenChange={onOpenChange}>
      <div className="flex max-h-[88vh] flex-col">
        <div className="border-b border-border px-5 py-4">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-primary">{note.subject}{note.chapter ? ` · ${note.chapter}` : ""}</p>
          <p className="mt-1 font-display text-lg font-semibold leading-snug">{note.title}</p>
        </div>
        <div className="flex-1 overflow-y-auto px-5 py-4">
          <p className="whitespace-pre-wrap text-sm leading-relaxed text-foreground">{note.content}</p>

          {summary && (
            <div className="mt-4 rounded-2xl border border-pro/30 bg-pro/5 p-3.5">
              <p className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-pro">
                <Sparkles className="h-3.5 w-3.5" /> AI summary
              </p>
              <p className="mt-1.5 whitespace-pre-wrap text-[13px] leading-relaxed">{summary}</p>
            </div>
          )}
        </div>
        <div className="flex items-center gap-2 border-t border-border px-5 py-4">
          {isPro ? (
            <button
              onClick={runSummary}
              disabled={busy}
              className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-xl bg-pro text-sm font-semibold text-pro-foreground disabled:opacity-60"
            >
              {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4" />}
              {summary ? "Re-summarise" : "Summarise with AI"}
            </button>
          ) : (
            <Link to="/upgrade" className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-xl border border-pro/40 text-sm font-semibold text-pro">
              <Lock className="h-4 w-4" /> AI summary is Pro
            </Link>
          )}
          <button onClick={remove} aria-label="Delete note" className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-border text-muted-foreground hover:bg-destructive/10 hover:text-destructive">
            <Trash2 className="h-4 w-4" />
          </button>
        </div>
      </div>
    </ResponsiveDialog>
  );
}import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { Sparkles, Loader2, Trash2, Lock } from "lucide-react";
import { toast } from "sonner";
import { base44 } from "@/api/base44Client";
import usePlan from "@/hooks/usePlan";
import { summarizeNote } from "@/lib/server-fns";
import ResponsiveDialog from "@/components/ResponsiveDialog";

export default function NoteView({ note, open, onOpenChange, onUpdated, onDeleted }) {
  const { isPro } = usePlan();
  const summarize = useServerFn(summarizeNote);
  const [busy, setBusy] = useState(false);
  const [summary, setSummary] = useState(note?.summary || "");

  async function runSummary() {
    if (!note || busy) return;
    setBusy(true);
    try {
      const res = await summarize({ data: { text: note.content, subject: note.subject } });
      if (res.proRequired) {
        toast.error("AI note summarisation is a Pro feature.");
        return;
      }
      setSummary(res.summary);
      const updated = await base44.entities.Note.update(note.id, { summary: res.summary });
      onUpdated?.(updated);
      toast.success("Summary ready");
    } catch (err) {
      toast.error("Could not summarise this note. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  async function remove() {
    if (!note) return;
    await base44.entities.Note.delete(note.id);
    onDeleted?.(note);
    onOpenChange(false);
    toast("Note deleted");
  }

  if (!note) return null;

  return (
    <ResponsiveDialog open={open} onOpenChange={onOpenChange}>
      <div className="flex max-h-[88vh] flex-col">
        <div className="border-b border-border px-5 py-4">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-primary">{note.subject}{note.chapter ? ` · ${note.chapter}` : ""}</p>
          <p className="mt-1 font-display text-lg font-semibold leading-snug">{note.title}</p>
        </div>
        <div className="flex-1 overflow-y-auto px-5 py-4">
          <p className="whitespace-pre-wrap text-sm leading-relaxed text-foreground">{note.content}</p>

          {summary && (
            <div className="mt-4 rounded-2xl border border-pro/30 bg-pro/5 p-3.5">
              <p className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-pro">
                <Sparkles className="h-3.5 w-3.5" /> AI summary
              </p>
              <p className="mt-1.5 whitespace-pre-wrap text-[13px] leading-relaxed">{summary}</p>
            </div>
          )}
        </div>
        <div className="flex items-center gap-2 border-t border-border px-5 py-4">
          {isPro ? (
            <button
              onClick={runSummary}
              disabled={busy}
              className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-xl bg-pro text-sm font-semibold text-pro-foreground disabled:opacity-60"
            >
              {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4" />}
              {summary ? "Re-summarise" : "Summarise with AI"}
            </button>
          ) : (
            <Link to="/upgrade" className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-xl border border-pro/40 text-sm font-semibold text-pro">
              <Lock className="h-4 w-4" /> AI summary is Pro
            </Link>
          )}
          <button onClick={remove} aria-label="Delete note" className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-border text-muted-foreground hover:bg-destructive/10 hover:text-destructive">
            <Trash2 className="h-4 w-4" />
          </button>
        </div>
      </div>
    </ResponsiveDialog>
  );
}import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { Sparkles, Loader2, Trash2, Lock } from "lucide-react";
import { toast } from "sonner";
import { base44 } from "@/api/base44Client";
import usePlan from "@/hooks/usePlan";
import { summarizeNote } from "@/lib/server-fns";
import ResponsiveDialog from "@/components/ResponsiveDialog";

export default function NoteView({ note, open, onOpenChange, onUpdated, onDeleted }) {
  const { isPro } = usePlan();
  const summarize = useServerFn(summarizeNote);
  const [busy, setBusy] = useState(false);
  const [summary, setSummary] = useState(note?.summary || "");

  async function runSummary() {
    if (!note || busy) return;
    setBusy(true);
    try {
      const res = await summarize({ data: { text: note.content, subject: note.subject } });
      if (res.proRequired) {
        toast.error("AI note summarisation is a Pro feature.");
        return;
      }
      setSummary(res.summary);
      const updated = await base44.entities.Note.update(note.id, { summary: res.summary });
      onUpdated?.(updated);
      toast.success("Summary ready");
    } catch (err) {
      toast.error("Could not summarise this note. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  async function remove() {
    if (!note) return;
    await base44.entities.Note.delete(note.id);
    onDeleted?.(note);
    onOpenChange(false);
    toast("Note deleted");
  }

  if (!note) return null;

  return (
    <ResponsiveDialog open={open} onOpenChange={onOpenChange}>
      <div className="flex max-h-[88vh] flex-col">
        <div className="border-b border-border px-5 py-4">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-primary">{note.subject}{note.chapter ? ` · ${note.chapter}` : ""}</p>
          <p className="mt-1 font-display text-lg font-semibold leading-snug">{note.title}</p>
        </div>
        <div className="flex-1 overflow-y-auto px-5 py-4">
          <p className="whitespace-pre-wrap text-sm leading-relaxed text-foreground">{note.content}</p>

          {summary && (
            <div className="mt-4 rounded-2xl border border-pro/30 bg-pro/5 p-3.5">
              <p className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-pro">
                <Sparkles className="h-3.5 w-3.5" /> AI summary
              </p>
              <p className="mt-1.5 whitespace-pre-wrap text-[13px] leading-relaxed">{summary}</p>
            </div>
          )}
        </div>
        <div className="flex items-center gap-2 border-t border-border px-5 py-4">
          {isPro ? (
            <button
              onClick={runSummary}
              disabled={busy}
              className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-xl bg-pro text-sm font-semibold text-pro-foreground disabled:opacity-60"
            >
              {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4" />}
              {summary ? "Re-summarise" : "Summarise with AI"}
            </button>
          ) : (
            <Link to="/upgrade" className="inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-xl border border-pro/40 text-sm font-semibold text-pro">
              <Lock className="h-4 w-4" /> AI summary is Pro
            </Link>
          )}
          <button onClick={remove} aria-label="Delete note" className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-border text-muted-foreground hover:bg-destructive/10 hover:text-destructive">
            <Trash2 className="h-4 w-4" />
          </button>
        </div>
      </div>
    </ResponsiveDialog>
  );
}