import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowLeft, Check, Loader2 } from "lucide-react";
import AuthShell from "@/components/local-auth/AuthShell";
import PuzzleGate from "@/components/local-auth/PuzzleGate";
import { resetPassword } from "@/lib/local/users";

const field =
  "mt-1 min-h-11 w-full rounded-xl border border-border bg-card px-3 text-base outline-none focus:border-primary sm:text-sm";

export function LocalResetPage() {
  const [step, setStep] = useState("form");
  const [form, setForm] = useState({ email: "", password: "", confirm: "" });
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  function submit(event) {
    event.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      setError("Enter the email you registered with.");
      return;
    }
    if (form.password.length < 6) {
      setError("Use a new password with at least 6 characters.");
      return;
    }
    if (form.password !== form.confirm) {
      setError("The two passwords do not match.");
      return;
    }
    setError("");
    setStep("puzzle");
  }

  async function finish() {
    setBusy(true);
    setError("");
    try {
      await resetPassword({ email: form.email, password: form.password });
      setStep("done");
    } catch (err) {
      setError(err.message || "Could not reset this password.");
      setStep("form");
    } finally {
      setBusy(false);
    }
  }

  return (
    <AuthShell
      title={step === "done" ? "Password updated" : "Reset your password"}
      subtitle={
        step === "done"
          ? "You can log in with your new password now."
          : "No reset email needed. Confirm it is you with the puzzle and choose a new password."
      }
      footer={
        <>
          Remembered it?{" "}
          <Link to="/login" className="font-semibold text-primary">
            Back to log in
          </Link>
        </>
      }
    >
      {step === "form" && (
        <form onSubmit={submit} className="space-y-3">
          <div>
            <label className="text-xs font-semibold" htmlFor="reset-email">
              Email
            </label>
            <input
              id="reset-email"
              type="email"
              autoComplete="email"
              value={form.email}
              onChange={(event) => setForm({ ...form, email: event.target.value })}
              placeholder="you@example.com"
              className={field}
            />
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className="text-xs font-semibold" htmlFor="reset-password">
                New password
              </label>
              <input
                id="reset-password"
                type="password"
                autoComplete="new-password"
                value={form.password}
                onChange={(event) => setForm({ ...form, password: event.target.value })}
                placeholder="At least 6 characters"
                className={field}
              />
            </div>
            <div>
              <label className="text-xs font-semibold" htmlFor="reset-confirm">
                Confirm
              </label>
              <input
                id="reset-confirm"
                type="password"
                autoComplete="new-password"
                value={form.confirm}
                onChange={(event) => setForm({ ...form, confirm: event.target.value })}
                placeholder="Repeat password"
                className={field}
              />
            </div>
          </div>

          {error && <p className="rounded-lg bg-destructive/10 px-3 py-2 text-sm text-destructive">{error}</p>}

          <button
            type="submit"
            className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-primary text-sm font-semibold text-primary-foreground shadow-soft transition hover:opacity-90"
          >
            Continue
          </button>
        </form>
      )}

      {step === "puzzle" && (
        <div>
          <PuzzleGate onContinue={finish} busy={busy} continueLabel="Unlock and save password" />
          {error && <p className="mt-3 rounded-lg bg-destructive/10 px-3 py-2 text-sm text-destructive">{error}</p>}
          <button
            type="button"
            onClick={() => setStep("form")}
            className="mt-3 inline-flex items-center gap-1 text-[13px] font-semibold text-muted-foreground hover:text-foreground"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Edit my details
          </button>
        </div>
      )}

      {step === "done" && (
        <div className="space-y-4">
          <p className="flex items-center gap-2 rounded-xl bg-success/10 px-3 py-2.5 text-sm font-semibold text-success">
            <Check className="h-4 w-4" strokeWidth={3} /> Your new password is saved on this device.
          </p>
          <Link
            to="/login"
            className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-primary text-sm font-semibold text-primary-foreground shadow-soft"
          >
            {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : null} Go to log in
          </Link>
        </div>
      )}
    </AuthShell>
  );
}