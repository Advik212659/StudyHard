import { useState } from "react";
import { Check, X, Trophy, RotateCcw } from "lucide-react";

export default function QuizCard({ questions = [], subject, onDismiss }) {
  const [answers, setAnswers] = useState({});
  const [checked, setChecked] = useState(false);
  const score = questions.reduce((n, q, i) => n + (answers[i] === q.answer_index ? 1 : 0), 0);

  return (
    <div className="rounded-2xl border border-border bg-card p-3.5 shadow-soft">
      <div className="flex items-center justify-between">
        <p className="text-[12px] font-semibold">Quick quiz · {subject}</p>
        <button onClick={onDismiss} aria-label="Close quiz" className="grid h-7 w-7 place-items-center rounded-md text-muted-foreground hover:bg-secondary">
          <X className="h-3.5 w-3.5" />
        </button>
      </div>

      <div className="mt-2 space-y-3">
        {questions.map((q, qi) => (
          <div key={qi}>
            <p className="text-[13px] font-medium leading-snug">{qi + 1}. {q.question}</p>
            <div className="mt-1.5 space-y-1">
              {q.options.map((opt, oi) => {
                const picked = answers[qi] === oi;
                const isRight = checked && oi === q.answer_index;
                const isWrong = checked && picked && oi !== q.answer_index;
                return (
                  <button
                    key={oi}
                    type="button"
                    disabled={checked}
                    onClick={() => setAnswers((a) => ({ ...a, [qi]: oi }))}
                    className={`flex w-full items-start gap-2 rounded-lg border px-2.5 py-1.5 text-left text-[12px] transition ${
                      isRight
                        ? "border-success bg-success/10 text-success"
                        : isWrong
                          ? "border-destructive bg-destructive/10 text-destructive"
                          : picked
                            ? "border-primary bg-accent text-accent-foreground"
                            : "border-border hover:border-primary/50"
                    }`}
                  >
                    {isRight ? <Check className="mt-0.5 h-3 w-3 shrink-0" strokeWidth={3} /> : <span className="mt-0.5 h-3 w-3 shrink-0 rounded-full border border-current/40" />}
                    {opt}
                  </button>
                );
              })}
            </div>
            {checked && <p className="mt-1 rounded-md bg-secondary px-2 py-1 text-[11px] text-muted-foreground">{q.explanation}</p>}
          </div>
        ))}
      </div>

      {checked ? (
        <div className="mt-3 flex items-center justify-between rounded-xl bg-accent px-3 py-2">
          <p className="flex items-center gap-1.5 text-[12px] font-semibold text-accent-foreground">
            <Trophy className="h-3.5 w-3.5" /> You scored {score}/{questions.length}
          </p>
          <button
            onClick={() => {
              setAnswers({});
              setChecked(false);
            }}
            className="flex items-center gap-1 text-[11px] font-semibold text-accent-foreground"
          >
            <RotateCcw className="h-3 w-3" /> Retry
          </button>
        </div>
      ) : (
        <button
          onClick={() => setChecked(true)}
          disabled={Object.keys(answers).length < questions.length}
          className="mt-3 min-h-9 w-full rounded-lg bg-foreground text-[12px] font-semibold text-background disabled:opacity-40"
        >
          Check answers
        </button>
      )}
    </div>
  );
}