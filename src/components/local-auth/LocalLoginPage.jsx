import { useState } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { ArrowLeft, Loader2 } from "lucide-react";
import AppLoading from "@/components/AppLoading";
import AuthShell from "@/components/local-auth/AuthShell";
import PuzzleGate from "@/components/local-auth/PuzzleGate";
import { useAuth } from "@/lib/AuthContext";
import { signIn, verifyCredentials } from "@/lib/local/users";
import { safeReturnTo } from "@/lib/authReturnTo";

const field =
  "mt-1 min-h-11 w-full rounded-xl border border-border bg-card px-3 text-base outline-none focus:border-primary sm:text-sm";

export function LocalLoginPage() {
  const { applyUser, isLoadingAuth } = useAuth();
  const navigate = useNavigate();
  const [step, setStep] = useState("form");
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  // Never render an empty screen: while the session resolves, show a visible
  // spinner; as soon as it resolves the form appears.
  if (isLoadingAuth) {
    return (
      <div className="grid min-h-screen place-items-center bg-background">
        <AppLoading label="Checking your session…" />
      </div>
    );
  }

  async function submit(event) {
    event.preventDefault();
    if (!form.email.trim() || !form.password) {
      setError("Enter your email and password.");
      return;
    }
    setError("");
    setBusy(true);
    try {
      await verifyCredentials(form);
      setStep("puzzle");
    } catch (err) {
      setError(err.message || "Could not sign you in.");
    } finally {
      setBusy(false);
    }
  }

  async function finish() {
    setBusy(true);
    setError("");
    try {
      const signedIn = await signIn(form);
      // Session first, navigation second: the dashboard guard then finds this student.
      applyUser(signedIn);
      const target = safeReturnTo();
      navigate({ href: target === "/" ? "/dashboard" : target, replace: true });
    } catch (err) {
      setError(err.message || "Could not sign you in.");
      setStep("form");
      setBusy(false);
    }
  }

  return (
    <AuthShell
      title={step === "form" ? "Welcome back" : "Last step"}
      subtitle={step === "form" ? "Log in to pick up your study plan." : "Solve the puzzle to unlock your dashboard."}
      footer={
        <>
          New to StudyHard?{" "}
          <Link to="/register" className="font-semibold text-primary">
            Create an account
          </Link>
        </>
      }
    >
      {step === "form" ? (
        <form onSubmit={submit} className="space-y-3">
          <div>
            <label className="text-xs font-semibold" htmlFor="login-email">
              Email
            </label>
            <input
              id="login-email"
              type="email"
              autoComplete="email"
              value={form.email}
              onChange={(event) => setForm({ ...form, email: event.target.value })}
              placeholder="you@example.com"
              className={field}
            />
          </div>
          <div>
            <label className="text-xs font-semibold" htmlFor="login-password">
              Password
            </label>
            <input
              id="login-password"
              type="password"
              autoComplete="current-password"
              value={form.password}
              onChange={(event) => setForm({ ...form, password: event.target.value })}
              placeholder="Your password"
              className={field}
            />
          </div>

          {error && <p className="rounded-lg bg-destructive/10 px-3 py-2 text-sm text-destructive">{error}</p>}

          <button
            type="submit"
            disabled={busy}
            className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-primary text-sm font-semibold text-primary-foreground shadow-soft transition hover:opacity-90 disabled:opacity-60"
          >
            {busy && <Loader2 className="h-4 w-4 animate-spin" />} Continue
          </button>

          <div className="flex items-center justify-between pt-1 text-[13px]">
            <Link to="/forgot-password" className="font-medium text-muted-foreground hover:text-foreground">
              Forgot password?
            </Link>
            <Link to="/register" className="font-semibold text-primary sm:hidden">
              Sign up
            </Link>
          </div>
        </form>
      ) : (
        <div>
          <PuzzleGate onContinue={finish} busy={busy} continueLabel="Unlock and log in" />
          {error && <p className="mt-3 rounded-lg bg-destructive/10 px-3 py-2 text-sm text-destructive">{error}</p>}
          <button
            type="button"
            onClick={() => setStep("form")}
            className="mt-3 inline-flex items-center gap-1 text-[13px] font-semibold text-muted-foreground hover:text-foreground"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Use a different account
          </button>
        </div>
      )}
    </AuthShell>
  );
}