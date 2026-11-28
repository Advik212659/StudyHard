import { useEffect, useMemo, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Plus, Layers, Play, Sparkles } from "lucide-react";
import { base44 } from "@/api/base44Client";
import { useAuth } from "@/lib/AuthContext";
import FlashcardDialog from "@/components/flashcards/FlashcardDialog";
import StudyDeck from "@/components/flashcards/StudyDeck";

export const Route = createFileRoute("/_authed/flashcards")({
  head: () => ({ meta: [{ title: "Flashcards — StudyHard" }] }),
  component: FlashcardsPage,
});

function FlashcardsPage() {
  const { user } = useAuth();
  const subjects = user?.subjects?.length ? user.subjects : ["Mathematics", "Science"];
  const [cards, setCards] = useState([]);
  const [loading, setLoading] = useState(true);
  const [open, setOpen] = useState(false);
  const [deckSubject, setDeckSubject] = useState(null);

  useEffect(() => {
    (async () => {
      const page = await base44.entities.Flashcard.list({ sort: "-created_date", limit: 300 });
      setCards(page?.items || []);
      setLoading(false);
    })();
  }, []);

  const decks = useMemo(
    () =>
      subjects.map((name) => {
        const mine = cards.filter((c) => c.subject === name);
        return {
          name,
          cards: mine,
          total: mine.length,
          mastered: mine.filter((c) => c.confidence === "mastered").length,
        };
      }),
    [cards, subjects],
  );

  const activeDeck = decks.find((d) => d.name === deckSubject);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl font-semibold">Flashcards</h1>
          <p className="mt-0.5 text-sm text-muted-foreground">Quick recall, five minutes at a time.</p>
        </div>
        <button onClick={() => setOpen(true)} className="inline-flex min-h-11 items-center gap-1.5 rounded-xl bg-primary px-4 text-sm font-semibold text-primary-foreground shadow-soft">
          <Plus className="h-4 w-4" /> Add cards
        </button>
      </div>

      {loading ? (
        <div className="h-40 animate-pulse rounded-3xl border border-border bg-card" />
      ) : (
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {decks.map((deck) => (
            <div key={deck.name} className="flex flex-col rounded-3xl border border-border bg-card p-4 shadow-soft">
              <div className="flex items-start justify-between">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-accent text-accent-foreground">
                  <Layers className="h-5 w-5" />
                </span>
                <span className="text-[11px] font-semibold text-muted-foreground">{deck.total} cards</span>
              </div>
              <p className="mt-3 font-display text-base font-semibold">{deck.name}</p>
              <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-secondary">
                <div className="h-full rounded-full bg-success" style={{ width: `${deck.total ? (deck.mastered / deck.total) * 100 : 0}%` }} />
              </div>
              <p className="mt-1.5 text-[11px] text-muted-foreground">{deck.mastered} mastered</p>
              <button
                onClick={() => setDeckSubject(deck.name)}
                disabled={!deck.total}
                className="mt-3 inline-flex min-h-10 items-center justify-center gap-1.5 rounded-xl bg-foreground text-xs font-semibold text-background disabled:opacity-40"
              >
                <Play className="h-3.5 w-3.5" /> {deck.total ? "Start revising" : "No cards yet"}
              </button>
            </div>
          ))}
        </div>
      )}

      <div className="rounded-3xl border border-pro/25 bg-pro/5 p-4">
        <p className="flex items-center gap-1.5 text-sm font-semibold text-pro">
          <Sparkles className="h-4 w-4" /> Auto-generate flashcards
        </p>
        <p className="mt-1 text-[12px] text-muted-foreground">
          Pro students get a full deck for any chapter in one tap, written for their board and class.
        </p>
        <button onClick={() => setOpen(true)} className="mt-3 inline-flex min-h-10 items-center rounded-xl bg-pro px-4 text-xs font-semibold text-pro-foreground">
          Generate a deck
        </button>
      </div>

      <FlashcardDialog
        open={open}
        onOpenChange={setOpen}
        onCreated={(created) => setCards((prev) => [...created, ...prev])}
      />
      <StudyDeck
        deck={activeDeck}
        open={!!activeDeck}
        onOpenChange={(o) => !o && setDeckSubject(null)}
        onConfidence={(id, level) => setCards((prev) => prev.map((c) => (c.id === id ? { ...c, confidence: level } : c)))}
      />
    </div>
  );
}