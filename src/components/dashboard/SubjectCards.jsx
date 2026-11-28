import { Link } from "@tanstack/react-router";
import { NotebookPen, Layers, ArrowUpRight } from "lucide-react";

export default function SubjectCards({ subjects = [] }) {
  return (
    <div className="flex snap-x gap-3 overflow-x-auto pb-1 no-scrollbar md:grid md:grid-cols-2 md:overflow-visible xl:grid-cols-3">
      {subjects.map((s) => (
        <div key={s.name} className="min-w-[248px] snap-start rounded-3xl border border-border bg-card p-4 shadow-soft md:min-w-0">
          <div className="flex items-start justify-between">
            <span className={`grid h-9 w-9 place-items-center rounded-xl text-sm font-bold ${s.tone}`}>{s.name[0]}</span>
            <ArrowUpRight className="h-4 w-4 text-muted-foreground" />
          </div>
          <p className="mt-3 font-display text-base font-semibold leading-tight">{s.name}</p>
          <p className="mt-0.5 text-[11px] text-muted-foreground">{s.chapter}</p>
          <div className="mt-3 flex items-center gap-1.5 text-[11px] text-muted-foreground">
            <NotebookPen className="h-3.5 w-3.5" /> {s.notes} notes
            <span className="mx-1 h-1 w-1 rounded-full bg-border" />
            <Layers className="h-3.5 w-3.5" /> {s.cards} cards
          </div>
          <div className="mt-3 flex gap-1.5">
            <Link to="/notes" className="min-h-9 flex-1 rounded-lg bg-secondary py-2 text-center text-[11px] font-semibold text-foreground">Notes</Link>
            <Link to="/flashcards" className="min-h-9 flex-1 rounded-lg bg-accent py-2 text-center text-[11px] font-semibold text-accent-foreground">Revise</Link>
          </div>
        </div>
      ))}
    </div>
  );
}