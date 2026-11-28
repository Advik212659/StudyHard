import { useState } from "react";
import { Loader2, Check, X, Trophy } from "lucide-react";
import { base44 } from "@/api/base44Client";
import ResponsiveDialog from "@/components/ResponsiveDialog";

export default function TestRunner({ test, open, onOpenChange, onFinished }) {
  const review = test?.status === "completed";
  const [answers, setAnswers] = useState(() => {
    if (review && Array.isArray(test?.answers)) return test.answers.reduce((acc, a, i) => ({ ...acc, [i]: a }), {});
    return {};
  });
  const [submitted, setSubmitted] = useState(review);
  const [saving, setSaving] = useState(false);

  if (!test) return null;
  const questions = test.questions || [];
  const score = questions.reduce((n, q, i) => n + (answers[i] === q.answer_index ? 1 : 0), 0);
  const answeredAll = questions.every((_, i) => answers[i] !== undefined);

  async function submit() {
    setSaving(true);
    try {
      const updated = await base44.entities.MockTest.update(test.id, {
        answers: questions.map((_, i) => (answers[i] === undefined ? -1 : answers[i])),
        score,
        total: questions.length,
        status: "completed",
        completed_at: new Date().toISOString(),
      });
      setSubmitted(true);
      onFinished?.(updated);
    } finally {
      setSaving(false);
    }
  }

  return (
    <ResponsiveDialog open={open} onOpenChange={onOpenChange} className="sm:max-w-2xl">
      <div className="flex max-h-[90vh] flex-col">
        <div className="border-b border-border px-5 py-4">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-pro">{test.difficulty} · {test.subject}</p>
          <p className="mt-1 font-display text-lg font-semibold leading-snug">{test.title}</p>
          {submitted && (
            <p className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-accent px-2.5 py-1 text-xs font-semibold text-accent-foreground">
              <Trophy className="h-3.5 w-3.5" /> Scored {score}/{questions.length}
            </p>
          )}
        </div>

        <div className="flex-1 space-y-4 overflow-y-auto px-5 py-4">
          {questions.map((q, qi) => (
            <div key={qi}>
              <p className="text-[13px] font-semibold leading-snug">{qi + 1}. {q.question}</p>
              <div className="mt-1.5 space-y-1">
                {q.options.map((opt, oi) => {
                  const picked = answers[qi] === oi;
                  const right = submitted && oi === q.answer_index;
                  const wrong = submitted && picked && oi !== q.answer_index;
                  return (
                    <button
                      key={oi}
                      type="button"
                      disabled={submitted}
                      onClick={() => setAnswers((a) => ({ ...a, [qi]: oi }))}
                      className={`flex w-full items-start gap-2 rounded-xl border px-3 py-2 text-left text-[13px] transition ${
                        right
                          ? "border-success bg-success/10 text-success"
                          : wrong
                            ? "border-destructive bg-destructive/10 text-destructive"
                            : picked
                              ? "border-primary bg-accent text-accent-foreground"
                              : "border-border hover:border-primary/50"
                      }`}
                    >
                      {right ? <Check className="mt-0.5 h-3.5 w-3.5 shrink-0" strokeWidth={3} /> : wrong ? <X className="mt-0.5 h-3.5 w-3.5 shrink-0" strokeWidth={3} /> : <span className="mt-1 h-2 w-2 shrink-0 rounded-full border border-current/40" />}
                      {opt}
                    </button>
                  );
                })}
              </div>
              {submitted && <p className="mt-1 rounded-lg bg-secondary px-2.5 py-1.5 text-[11px] leading-relaxed text-muted-foreground">{q.explanation}</p>}
            </div>
          ))}
        </div>

        <div className="border-t border-border px-5 py-4">
          {submitted ? (
            <button onClick={() => onOpenChange(false)} className="min-h-12 w-full rounded-xl bg-foreground text-sm font-semibold text-background">
              Close
            </button>
          ) : (
            <button
              onClick={submit}
              disabled={!answeredAll || saving}
              className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-pro text-sm font-semibold text-pro-foreground disabled:opacity-50"
            >
              {saving && <Loader2 className="h-4 w-4 animate-spin" />}
              {answeredAll ? "Submit test" : `Answer all ${questions.length} questions`}
            </button>
          )}
        </div>
      </div>
    </ResponsiveDialog>
  );
}