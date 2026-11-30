import { useState } from "react";
import { Check, RotateCcw, ShieldCheck, Sparkles } from "lucide-react";

const SOLVED = [1, 2, 3, 4, 5, 6, 7, 8, 9];

function isSolved(tiles) {
  return tiles.every((tile, index) => tile === SOLVED[index]);
}

function shuffle(list) {
  const copy = [...list];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function newPuzzle() {
  let tiles = shuffle(SOLVED);
  let guard = 0;
  while ((isSolved(tiles) || tiles.filter((tile, index) => tile === SOLVED[index]).length > 4) && guard < 40) {
    tiles = shuffle(SOLVED);
    guard += 1;
  }
  return tiles;
}

export default function PuzzleGate({ onContinue, busy = false, continueLabel = "Continue" }) {
  const [tiles, setTiles] = useState(newPuzzle);
  const [picked, setPicked] = useState(null);
  const [moves, setMoves] = useState(0);

  const solved = isSolved(tiles);
  const inPlace = tiles.filter((tile, index) => tile === SOLVED[index]).length;

  function tap(index) {
    if (solved) return;
    if (picked === null) {
      setPicked(index);
      return;
    }
    if (picked === index) {
      setPicked(null);
      return;
    }
    setTiles((previous) => {
      const next = [...previous];
      [next[picked], next[index]] = [next[index], next[picked]];
      return next;
    });
    setPicked(null);
    setMoves((count) => count + 1);
  }

  function reshuffle() {
    setTiles(newPuzzle());
    setPicked(null);
    setMoves(0);
  }

  return (
    <div>
      <div className="flex items-start gap-2.5 rounded-xl bg-accent/70 px-3.5 py-3">
        <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-accent-foreground" />
        <p className="text-[13px] leading-relaxed text-accent-foreground">
          <span className="font-semibold">One quick check before you continue.</span> Tap two pieces to swap them and put the
          numbers 1 to 9 in order.
        </p>
      </div>

      <div className="mt-4 grid grid-cols-3 gap-2" role="group" aria-label="Nine piece puzzle">
        {tiles.map((tile, index) => {
          const correct = tile === SOLVED[index];
          const selected = picked === index;
          return (
            <button
              key={`${index}-${tile}`}
              type="button"
              onClick={() => tap(index)}
              disabled={solved}
              aria-label={`Piece ${tile}${correct ? ", in place" : ""}`}
              aria-pressed={selected}
              className={`grid aspect-square place-items-center rounded-2xl border text-2xl font-semibold transition ${
                solved
                  ? "border-success/40 bg-success/10 text-success"
                  : selected
                    ? "border-primary bg-accent text-accent-foreground ring-2 ring-primary/40"
                    : correct
                      ? "border-border bg-secondary text-foreground"
                      : "border-border bg-card text-foreground hover:border-primary/50"
              }`}
            >
              {tile}
            </button>
          );
        })}
      </div>

      <div className="mt-3 flex items-center justify-between text-[11px] font-medium text-muted-foreground">
        <span>
          {solved ? "Puzzle solved" : `${inPlace} of 9 in place · ${moves} move${moves === 1 ? "" : "s"}`}
        </span>
        <button
          type="button"
          onClick={reshuffle}
          className="inline-flex items-center gap-1 rounded-lg px-2 py-1 font-semibold text-primary transition hover:bg-accent"
        >
          <RotateCcw className="h-3.5 w-3.5" /> Shuffle / New puzzle
        </button>
      </div>

      {solved && (
        <p className="mt-3 flex items-center gap-1.5 rounded-xl bg-success/10 px-3 py-2 text-[13px] font-semibold text-success">
          <Check className="h-4 w-4" strokeWidth={3} /> All nine pieces are in order.
        </p>
      )}

      <button
        type="button"
        onClick={onContinue}
        disabled={!solved || busy}
        className="mt-4 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-primary text-sm font-semibold text-primary-foreground shadow-soft transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
      >
        <Sparkles className="h-4 w-4" /> {solved ? continueLabel : "Solve the puzzle to continue"}
      </button>
    </div>
  );
}