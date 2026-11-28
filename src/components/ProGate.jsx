import { Link } from "@tanstack/react-router";
import { Lock, Sparkles } from "lucide-react";
import usePlan from "@/hooks/usePlan";
import { PRO_FEATURES } from "@/lib/study";

export default function ProGate({ title, description, children }) {
  const { isPro, loading } = usePlan();

  if (loading) return <div className="h-40 animate-pulse rounded-3xl border border-border bg-card" />;
  if (isPro) return children;

  return (
    <div className="rounded-3xl border border-border bg-card p-6 shadow-soft">
      <span className="grid h-11 w-11 place-items-center rounded-xl bg-pro/10 text-pro">
        <Lock className="h-5 w-5" />
      </span>
      <h2 className="mt-3 font-display text-xl font-semibold">{title}</h2>
      <p className="mt-1 max-w-md text-sm text-muted-foreground">{description}</p>
      <ul className="mt-4 grid gap-1.5 sm:grid-cols-2">
        {PRO_FEATURES.map((f) => (
          <li key={f} className="flex items-start gap-1.5 text-[13px] text-foreground">
            <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0 text-pro" /> {f}
          </li>
        ))}
      </ul>
      <Link to="/upgrade" className="mt-5 inline-flex min-h-11 items-center rounded-xl bg-pro px-5 text-sm font-semibold text-pro-foreground shadow-soft">
        Upgrade to Pro · ₹300/mo
      </Link>
    </div>
  );
}