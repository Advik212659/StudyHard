import { useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { Loader2, Sparkles, PenLine } from "lucide-react";
import { toast } from "sonner";
import { base44 } from "@/api/base44Client";
import { useAuth } from "@/lib/AuthContext";
import usePlan from "@/hooks/usePlan";
import { makeFlashcards } from "@/lib/server-fns";
import ResponsiveDialog from "@/components/ResponsiveDialog";

export default function FlashcardDialog({ open, onOpenChange, onCreated, defaultSubject }) {
  const { user } = useAuth();
  const { isPro } = usePlan();
  const subjects = user?.subjects?.length ? user.subjects : ["Mathematics", "Science"];
  const generate = useServerFn(makeFlashcards);

  const [mode, setMode] = useState("manual");
  const [form, setForm] = useState({ front: "", back: "", subject: defaultSubject || subjects[0], chapter: "" });
  const [ai, setAi] = useState({ subject: defaultSubject || subjects[0], chapter: "", count: 6 });
  const [busy, setBusy] = useState(false);

  const field = "mt-1 min-h-11 w-full rounded-xl border border-border bg-card px-3 text-base outline-none focus:border-primary sm:text-sm";

  async function saveManual() {
    if (!form.front.trim() || !form.back.trim()) {
      toast.error("Add both a question and an answer.");
      return;
    }
    setBusy(true);
    try {
      const created = await base44.entities.Flashcard.create({
        front: form.front.trim(),
        back: form.back.trim(),
        subject: form.subject,
        chapter: form.chapter.trim(),
        source: "manual",
      });
      onCreated?.([created]);
      onOpenChange(false);
      setForm({ ...form, front: "", back: "" });
    } finally {
      setBusy(false);
    }
  }

  async function runAI() {
    setBusy(true);
    try {
      const res = await generate({ data: { subject: ai.subject, chapter: ai.chapter.trim(), count: Number(ai.count) } });
      if (res.proRequired) {
        toast.error("AI flashcards are a Pro feature.");
        return;
      }
      onCreated?.(res.cards || []);
      toast.success(`${res.cards?.length || 0} flashcards created`);
      onOpenChange(false);
    } catch (err) {
      toast.error("Could not generate flashcards. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <ResponsiveDialog open={open} onOpenChange={onOpenChange}>
      <div className="flex max-h-[88vh] flex-col">
        <div className="border-b border-border px-5 py-4">
          <p className="font-display text-lg font-semibold">Add flashcards</p>
          <div className="mt-3 flex gap-1.5">
            <button
              onClick={() => setMode("manual")}
              className={`inline-flex min-h-9 items-center gap-1.5 rounded-full px-3 text-xs font-semibold ${mode === "manual" ? "bg-foreground text-background" : "bg-secondary text-muted-foreground"}`}
            >
              <PenLine className="h-3.5 w-3.5" /> Write my own
            </button>
            <button
              onClick={() => setMode("ai")}
              className={`inline-flex min-h-9 items-center gap-1.5 rounded-full px-3 text-xs font-semibold ${mode === "ai" ? "bg-pro text-pro-foreground" : "bg-secondary text-muted-foreground"}`}
            >
              <Sparkles className="h-3.5 w-3.5" /> Generate with AI
            </button>
          </div>
        </div>

        <div className="flex-1 space-y-3 overflow-y-auto px-5 py-4">
          {mode === "manual" ? (
            <>
              <div>
                <label className="text-xs font-semibold" htmlFor="fc-front">Question</label>
                <input id="fc-front" value={form.front} onChange={(e) => setForm({ ...form, front: e.target.value })} placeholder="e.g. What is the formula for speed?" className={field} />
              </div>
              <div>
                <label className="text-xs font-semibold" htmlFor="fc-back">Answer</label>
                <textarea id="fc-back" rows={3} value={form.back} onChange={(e) => setForm({ ...form, back: e.target.value })} placeholder="Speed = distance ÷ time" className="mt-1 w-full rounded-xl border border-border bg-card px-3 py-2.5 text-base outline-none focus:border-primary sm:text-sm" />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-xs font-semibold" htmlFor="fc-subject">Subject</label>
                  <select id="fc-subject" value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} className={field}>
                    {subjects.map((s) => <option key={s} value={s}>{s}</option>)}
                  </select>
                </div>
                <div>
                  <label className="text-xs font-semibold" htmlFor="fc-chapter">Chapter</label>
                  <input id="fc-chapter" value={form.chapter} onChange={(e) => setForm({ ...form, chapter: e.target.value })} placeholder="Ch 4" className={field} />
                </div>
              </div>
            </>
          ) : (
            <>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-xs font-semibold" htmlFor="ai-subject">Subject</label>
                  <select id="ai-subject" value={ai.subject} onChange={(e) => setAi({ ...ai, subject: e.target.value })} className={field}>
                    {subjects.map((s) => <option key={s} value={s}>{s}</option>)}
                  </select>
                </div>
                <div>
                  <label className="text-xs font-semibold" htmlFor="ai-count">How many</label>
                  <select id="ai-count" value={ai.count} onChange={(e) => setAi({ ...ai, count: e.target.value })} className={field}>
                    {[4, 6, 8, 10, 12].map((n) => <option key={n} value={n}>{n} cards</option>)}
                  </select>
                </div>
              </div>
              <div>
                <label className="text-xs font-semibold" htmlFor="ai-chapter">Chapter or topic</label>
                <input id="ai-chapter" value={ai.chapter} onChange={(e) => setAi({ ...ai, chapter: e.target.value })} placeholder="e.g. Carbon and its compounds" className={field} />
              </div>
              <p className="rounded-xl bg-pro/5 px-3 py-2.5 text-[12px] leading-relaxed text-pro">
                {isPro ? "Your Study Buddy writes exam-focused cards from your board syllabus." : "AI flashcards are part of Pro. You can still write cards by hand on the free plan."}
              </p>
            </>
          )}
        </div>

        <div className="border-t border-border px-5 py-4">
          {mode === "manual" ? (
            <button onClick={saveManual} disabled={busy} className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-primary text-sm font-semibold text-primary-foreground disabled:opacity-60">
              {busy && <Loader2 className="h-4 w-4 animate-spin" />} Save card
            </button>
          ) : (
            <button onClick={runAI} disabled={busy || !isPro} className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-pro text-sm font-semibold text-pro-foreground disabled:opacity-50">
              {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4" />}
              {isPro ? "Generate flashcards" : "Pro only"}
            </button>
          )}
        </div>
      </div>
    </ResponsiveDialog>
  );
}