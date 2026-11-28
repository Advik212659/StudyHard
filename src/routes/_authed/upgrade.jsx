import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Check, Sparkles, X, CalendarClock } from "lucide-react";
import { toast } from "sonner";
import { useAuth } from "@/lib/AuthContext";
import usePlan from "@/hooks/usePlan";
import { PRO_FEATURES } from "@/lib/study";
import CheckoutDialog from "@/components/upgrade/CheckoutDialog";

export const Route = createFileRoute("/_authed/upgrade")({
  head: () => ({ meta: [{ title: "Go Pro — StudyHard" }] }),
  component: UpgradePage,
});

const free = ["3 study reminders", "10 AI chat messages a day", "Timetable and focus timer", "Manual notes and flashcards"];
const pro = PRO_FEATURES;

function UpgradePage() {
  const { isPro, subscription, refreshPlan } = usePlan();
  const { refresh } = useAuth();
  const [open, setOpen] = useState(false);

  return (
    <div className="space-y-6">
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-pro via-[#6D28D9] to-[#4C1D95] px-6 py-8 text-pro-foreground shadow-lift sm:px-9 sm:py-10">
        <div className="pointer-events-none absolute -right-16 -top-20 h-56 w-56 rounded-full bg-white/15 blur-3xl" />
        <div className="relative">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1.5 text-xs font-semibold ring-1 ring-white/25">
            <Sparkles className="h-3.5 w-3.5" /> StudyHard Pro
          </span>
          <h1 className="mt-4 font-display text-[clamp(1.8rem,4vw,2.8rem)] font-semibold leading-tight">
            Study without limits for ₹300 a month.
          </h1>
          <p className="mt-2 max-w-md text-sm text-white/85">
            Unlimited doubts with your AI Study Buddy, chapter-wise mock tests, and a weekly report that shows exactly where marks are slipping.
          </p>
          {isPro ? (
            <div className="mt-5 inline-flex flex-wrap items-center gap-2 rounded-xl bg-white/15 px-4 py-3 text-sm font-semibold ring-1 ring-white/25">
              <Check className="h-4 w-4" strokeWidth={3} /> Pro is active
              {subscription?.renews_at && (
                <span className="flex items-center gap-1 text-xs font-normal text-white/80">
                  <CalendarClock className="h-3.5 w-3.5" /> Renews {new Date(subscription.renews_at).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}
                </span>
              )}
            </div>
          ) : (
            <button
              onClick={() => setOpen(true)}
              className="mt-5 inline-flex min-h-12 items-center gap-2 rounded-xl bg-white px-6 text-sm font-semibold text-[#4C1D95] shadow-soft transition hover:bg-white/90"
            >
              Upgrade for ₹300/month
            </button>
          )}
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-3xl border border-border bg-card p-5 shadow-soft">
          <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Free</p>
          <p className="mt-1 font-display text-2xl font-semibold">₹0</p>
          <ul className="mt-4 space-y-2">
            {free.map((f) => (
              <li key={f} className="flex items-start gap-2 text-[13px]"><Check className="mt-0.5 h-4 w-4 shrink-0 text-success" strokeWidth={3} /> {f}</li>
            ))}
            {["Custom chapter mock tests", "Weekly study analytics"].map((f) => (
              <li key={f} className="flex items-start gap-2 text-[13px] text-muted-foreground"><X className="mt-0.5 h-4 w-4 shrink-0" /> {f}</li>
            ))}
          </ul>
        </div>

        <div className="rounded-3xl border-2 border-pro bg-card p-5 shadow-lift">
          <div className="flex items-center justify-between">
            <p className="text-xs font-semibold uppercase tracking-wider text-pro">Pro</p>
            <span className="rounded-full bg-pro/10 px-2 py-0.5 text-[10px] font-semibold text-pro">Recommended</span>
          </div>
          <p className="mt-1 font-display text-2xl font-semibold">₹300<span className="text-sm font-normal text-muted-foreground">/month</span></p>
          <ul className="mt-4 space-y-2">
            {pro.map((f) => (
              <li key={f} className="flex items-start gap-2 text-[13px]"><Check className="mt-0.5 h-4 w-4 shrink-0 text-pro" strokeWidth={3} /> {f}</li>
            ))}
          </ul>
          {!isPro && (
            <button onClick={() => setOpen(true)} className="mt-5 min-h-11 w-full rounded-xl bg-pro text-sm font-semibold text-pro-foreground">
              Go Pro
            </button>
          )}
        </div>
      </div>

      <p className="text-center text-[11px] text-muted-foreground">This demo uses a simulated UPI/card checkout. Cancel anytime.</p>

      <CheckoutDialog
        open={open}
        onOpenChange={setOpen}
        onSuccess={async () => {
          await refreshPlan();
          await refresh();
          toast.success("Welcome to StudyHard Pro");
        }}
      />
    </div>
  );
}