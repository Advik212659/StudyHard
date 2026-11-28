import { useState } from "react";
import { ChevronLeft, ChevronRight, RotateCcw, Check, X, Layers } from "lucide-react";
import { base44 } from "@/api/base44Client";
import ResponsiveDialog from "@/components/ResponsiveDialog";

export default function StudyDeck({ deck, open, onOpenChange, onConfidence }) {
  const cards = deck?.cards || [];
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);

  const card = cards[index];

  async function mark(level) {
    if (!card) return;
    await base44.entities.Flashcard.update(card.id, { confidence: level });
    onConfidence?.(card.id, level);
    setFlipped(false);
    setIndex((i) => (i + 1 < cards.length ? i + 1 : 0));
  }

  if (!card) return null;

  return (
    <ResponsiveDialog open={open} onOpenChange={onOpenChange} className="sm:max-w-xl">
      <div className="flex max-h-[88vh] flex-col">
        <div className="flex items-center justify-between border-b border-border px-5 py-4">
          <div>
            <p className="font-display text-base font-semibold">{deck.name}</p>
            <p className="text-[11px] text-muted-foreground">Card {index + 1} of {cards.length}</p>
          </div>
          <div className="flex items-center gap-1">
            <button onClick={() => { setFlipped(false); setIndex((i) => Math.max(0, i - 1)); }} aria-label="Previous card" className="grid h-9 w-9 place-items-center rounded-lg border border-border">
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button onClick={() => { setFlipped(false); setIndex((i) => Math.min(cards.length - 1, i + 1)); }} aria-label="Next card" className="grid h-9 w-9 place-items-center rounded-lg border border-border">
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-5">
          <button
            onClick={() => setFlipped((f) => !f)}
            className={`flex min-h-[240px] w-full flex-col items-center justify-center rounded-3xl border px-6 py-8 text-center transition ${
              flipped ? "border-success/40 bg-success/5" : "border-border bg-accent/50"
            }`}
          >
            <span className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
              {flipped ? "Answer" : "Question"}
            </span>
            <p className="mt-3 font-display text-xl font-semibold leading-snug">
              {flipped ? card.back : card.front}
            </p>
            <span className="mt-4 flex items-center gap-1 text-[11px] text-muted-foreground">
              <RotateCcw className="h-3 w-3" /> Tap to {flipped ? "see the question" : "reveal the answer"}
            </span>
          </button>
        </div>

        <div className="grid grid-cols-2 gap-2 border-t border-border px-5 py-4">
          <button onClick={() => mark("learning")} className="inline-flex min-h-11 items-center justify-center gap-1.5 rounded-xl border border-border text-sm font-semibold text-muted-foreground">
            <X className="h-4 w-4" /> Still learning
          </button>
          <button onClick={() => mark("mastered")} className="inline-flex min-h-11 items-center justify-center gap-1.5 rounded-xl bg-success text-sm font-semibold text-success-foreground">
            <Check className="h-4 w-4" /> Got it
          </button>
        </div>
      </div>
    </ResponsiveDialog>
  );
}