import { useEffect, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Check, KeyRound, Loader2, LogOut, Sparkles, UserRound } from "lucide-react";
import { toast } from "sonner";
import { base44 } from "@/api/base44Client";
import { useAuth } from "@/lib/AuthContext";
import usePlan from "@/hooks/usePlan";
import { BOARDS, CLASS_LEVELS, displayName, subjectOptions } from "@/lib/study";

export const Route = createFileRoute("/_authed/settings")({
  head: () => ({ meta: [{ title: "Settings — StudyHard" }] }),
  component: SettingsPage,
});

const field =
  "mt-1 min-h-11 w-full rounded-xl border border-border bg-card px-3 text-base outline-none focus:border-primary sm:text-sm";

function Card({ title, description, icon: Icon, children }) {
  return (
    <section className="rounded-3xl border border-border bg-card p-5 shadow-soft">
      <div className="flex items-start gap-2.5">
        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-accent text-accent-foreground">
          <Icon className="h-4 w-4" />
        </span>
        <div>
          <h2 className="font-display text-base font-semibold leading-tight">{title}</h2>
          <p className="mt-0.5 text-xs text-muted-foreground">{description}</p>
        </div>
      </div>
      <div className="mt-4">{children}</div>
    </section>
  );
}

function SettingsPage() {
  const { user, refresh, logout } = useAuth();
  const { isPro, subscription } = usePlan();
  const [profile, setProfile] = useState({
    display_name: "",
    class_level: "Class 10",
    board: "CBSE",
    subjects: [],
    focus_topics: "",
  });
  const [ai, setAi] = useState({ api_key: "", api_base_url: "", api_model: "" });
  const [savingProfile, setSavingProfile] = useState(false);
  const [savingAi, setSavingAi] = useState(false);

  useEffect(() => {
    if (!user) return;
    setProfile({
      display_name: user.display_name || user.full_name || "",
      class_level: user.class_level || "Class 10",
      board: user.board || "CBSE",
      subjects: Array.isArray(user.subjects) ? user.subjects : [],
      focus_topics: user.focus_topics || "",
    });
    setAi({ api_key: user.api_key || "", api_base_url: user.api_base_url || "", api_model: user.api_model || "" });
  }, [user?.id]);

  const options = subjectOptions(profile.class_level);
  const toggleSubject = (subject) =>
    setProfile((prev) => ({
      ...prev,
      subjects: prev.subjects.includes(subject)
        ? prev.subjects.filter((item) => item !== subject)
        : [...prev.subjects, subject],
    }));

  async function saveProfile() {
    if (profile.display_name.trim().length < 2) {
      toast.error("Enter the name you want us to use.");
      return;
    }
    if (profile.subjects.length === 0) {
      toast.error("Pick at least one subject.");
      return;
    }
    setSavingProfile(true);
    try {
      await base44.auth.updateMe({
        display_name: profile.display_name.trim(),
        class_level: profile.class_level,
        board: profile.board,
        subjects: profile.subjects,
        focus_topics: profile.focus_topics.trim(),
      });
      await refresh();
      toast.success("Profile saved");
    } finally {
      setSavingProfile(false);
    }
  }

  async function saveAi() {
    setSavingAi(true);
    try {
      await base44.auth.updateMe({
        api_key: ai.api_key.trim(),
        api_base_url: ai.api_base_url.trim(),
        api_model: ai.api_model.trim(),
      });
      await refresh();
      toast.success(ai.api_key.trim() ? "Your key is saved on this device" : "Using the built-in offline tutor");
    } finally {
      setSavingAi(false);
    }
  }

  return (
    <div className="space-y-5">
      <div>
        <h1 className="font-display text-2xl font-semibold">Settings</h1>
        <p className="mt-0.5 text-sm text-muted-foreground">Your profile, your plan and how the study buddy answers.</p>
      </div>

      <div className="grid gap-5 lg:grid-cols-2">
        <Card title="Your profile" description="Used across your plan, tests and tutor answers." icon={UserRound}>
          <div className="space-y-3">
            <div>
              <label className="text-xs font-semibold" htmlFor="set-name">
                Name
              </label>
              <input
                id="set-name"
                value={profile.display_name}
                onChange={(event) => setProfile({ ...profile, display_name: event.target.value })}
                className={field}
              />
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label className="text-xs font-semibold" htmlFor="set-class">
                  Class
                </label>
                <select
                  id="set-class"
                  value={profile.class_level}
                  onChange={(event) => setProfile({ ...profile, class_level: event.target.value, subjects: [] })}
                  className={field}
                >
                  {CLASS_LEVELS.map((level) => (
                    <option key={level} value={level}>
                      {level}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="text-xs font-semibold" htmlFor="set-board">
                  Board
                </label>
                <select
                  id="set-board"
                  value={profile.board}
                  onChange={(event) => setProfile({ ...profile, board: event.target.value })}
                  className={field}
                >
                  {BOARDS.map((board) => (
                    <option key={board} value={board}>
                      {board}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <div>
              <p className="text-xs font-semibold">Subjects</p>
              <div className="mt-1.5 flex flex-wrap gap-1.5">
                {options.map((subject) => {
                  const active = profile.subjects.includes(subject);
                  return (
                    <button
                      key={subject}
                      type="button"
                      onClick={() => toggleSubject(subject)}
                      className={`inline-flex min-h-9 items-center gap-1 rounded-full border px-3 text-xs font-medium transition ${
                        active
                          ? "border-primary bg-accent text-accent-foreground"
                          : "border-border bg-card text-muted-foreground hover:border-primary/50"
                      }`}
                    >
                      {active && <Check className="h-3 w-3" strokeWidth={3} />} {subject}
                    </button>
                  );
                })}
              </div>
            </div>
            <div>
              <label className="text-xs font-semibold" htmlFor="set-focus">
                Topics that feel hard
              </label>
              <textarea
                id="set-focus"
                rows={2}
                value={profile.focus_topics}
                onChange={(event) => setProfile({ ...profile, focus_topics: event.target.value })}
                placeholder="e.g. Trigonometry, chemical equations"
                className="mt-1 w-full rounded-xl border border-border bg-card px-3 py-2.5 text-sm outline-none focus:border-primary"
              />
            </div>
            <button
              type="button"
              onClick={saveProfile}
              disabled={savingProfile}
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-primary px-5 text-sm font-semibold text-primary-foreground disabled:opacity-60"
            >
              {savingProfile && <Loader2 className="h-4 w-4 animate-spin" />} Save profile
            </button>
          </div>
        </Card>

        <div className="space-y-5">
          <Card
            title="AI study buddy"
            description="The tutor works offline. Add your own key only if you want longer, model-written answers."
            icon={KeyRound}
          >
            <div className="space-y-3">
              <div>
                <label className="text-xs font-semibold" htmlFor="set-key">
                  API key (optional)
                </label>
                <input
                  id="set-key"
                  type="password"
                  value={ai.api_key}
                  onChange={(event) => setAi({ ...ai, api_key: event.target.value })}
                  placeholder="Leave empty to use the built-in tutor"
                  className={field}
                />
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="text-xs font-semibold" htmlFor="set-base">
                    API base URL
                  </label>
                  <input
                    id="set-base"
                    value={ai.api_base_url}
                    onChange={(event) => setAi({ ...ai, api_base_url: event.target.value })}
                    placeholder="https://api.openai.com/v1"
                    className={field}
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold" htmlFor="set-model">
                    Model
                  </label>
                  <input
                    id="set-model"
                    value={ai.api_model}
                    onChange={(event) => setAi({ ...ai, api_model: event.target.value })}
                    placeholder="gpt-4o-mini"
                    className={field}
                  />
                </div>
              </div>
              <p className="text-[11px] leading-relaxed text-muted-foreground">
                Your key is stored only in this browser. If the request fails for any reason, the built-in tutor answers
                instead, so the study buddy never stops working.
              </p>
              <button
                type="button"
                onClick={saveAi}
                disabled={savingAi}
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-border px-5 text-sm font-semibold disabled:opacity-60"
              >
                {savingAi && <Loader2 className="h-4 w-4 animate-spin" />} Save AI settings
              </button>
            </div>
          </Card>

          <Card title="Your plan" description="Free forever, or Pro at ₹300 a month." icon={Sparkles}>
            <p className="text-sm font-semibold">{isPro ? "StudyHard Pro" : "Free plan"}</p>
            <p className="mt-1 text-xs text-muted-foreground">
              {isPro
                ? `Renews on ${subscription?.renews_at ? new Date(subscription.renews_at).toLocaleDateString("en-IN") : "—"}. Unlimited tutor, mock tests and analytics.`
                : "10 tutor messages a day, 3 reminders, and every study tool."}
            </p>
            {!isPro && (
              <Link
                to="/upgrade"
                className="mt-3 inline-flex min-h-11 items-center gap-1.5 rounded-xl bg-pro px-4 text-sm font-semibold text-pro-foreground"
              >
                <Sparkles className="h-4 w-4" /> Go Pro · ₹300/month
              </Link>
            )}
          </Card>

          <Card title="Account" description="Signed in on this device only." icon={LogOut}>
            <p className="text-sm">{displayName(user)}</p>
            <p className="text-xs text-muted-foreground">{user?.email}</p>
            <button
              type="button"
              onClick={logout}
              className="mt-3 inline-flex min-h-11 items-center gap-1.5 rounded-xl border border-border px-4 text-sm font-semibold text-muted-foreground hover:text-foreground"
            >
              <LogOut className="h-4 w-4" /> Sign out
            </button>
          </Card>
        </div>
      </div>
    </div>
  );
}