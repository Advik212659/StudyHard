import { useState } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { ArrowLeft, Loader2 } from "lucide-react";
import AuthShell from "@/components/local-auth/AuthShell";
import PuzzleGate from "@/components/local-auth/PuzzleGate";
import { useAuth } from "@/lib/AuthContext";
import { signUp } from "@/lib/local/users";

const field =
  "mt-1 min-h-11 w-full rounded-xl border border-border bg-card px-3 text-base outline-none focus:border-primary sm:text-sm";

export function LocalRegisterPage() {
  const { applyUser } = useAuth();
  const navigate = useNavigate();
  const [step, setStep] = useState("form");
  const [form, setForm] = useState({ full_name: "", email: "", password: "", confirm: "" });
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  function submit(event) {
    event.preventDefault();
    if (form.full_name.trim().length < 2) {
      setError("Tell us your name so we can greet you properly.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      setError("Enter a valid email address.");
      return;
    }
    if (form.password.length < 6) {
      setError("Use a password with at least 6 characters.");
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
      const created = await signUp({ email: form.email, password: form.password, full_name: form.full_name });
      // Commit the new session and profile to context and storage before the route
      // change, so the setup wizard renders the new student immediately.
      applyUser(created);
      navigate({ to: "/onboarding", replace: true });
    } catch (err) {
      setError(err.message || "Could not create your account.");
      setStep("form");
      setBusy(false);
    }
  }

  return (
    <AuthShell
      title={step === "form" ? "Create your account" : "Last step"}
      subtitle={
        step === "form"
          ? "Free forever. Your details stay on this device."
          : "Solve the puzzle and we will set up your study space."
      }
      footer={
        <>
          Already have an account?{" "}
          <Link to="/login" className="font-semibold text-primary">
            Log in
          </Link>
        </>
      }
    >
      {step === "form" ? (
        <form onSubmit={submit} className="space-y-3">
          <div>
            <label className="text-xs font-semibold" htmlFor="reg-name">
              Your name
            </label>
            <input
              id="reg-name"
              autoComplete="name"
              value={form.full_name}
              onChange={(event) => setForm({ ...form, full_name: event.target.value })}
              placeholder="e.g. Advik Sharma"
              className={field}
            />
          </div>
          <div>
            <label className="text-xs font-semibold" htmlFor="reg-email">
              Email
            </label>
            <input
              id="reg-email"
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
              <label className="text-xs font-semibold" htmlFor="reg-password">
                Password
              </label>
              <input
                id="reg-password"
                type="password"
                autoComplete="new-password"
                value={form.password}
                onChange={(event) => setForm({ ...form, password: event.target.value })}
                placeholder="At least 6 characters"
                className={field}
              />
            </div>
            <div>
              <label className="text-xs font-semibold" htmlFor="reg-confirm">
                Confirm
              </label>
              <input
                id="reg-confirm"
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
          <p className="text-[11px] leading-relaxed text-muted-foreground">
            No verification code to wait for. StudyHard keeps your account in this browser, so there is nothing to confirm
            by email.
          </p>
        </form>
      ) : (
        <div>
          <PuzzleGate onContinue={finish} busy={busy} continueLabel="Unlock and create account" />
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
    </AuthShell>
  );
}