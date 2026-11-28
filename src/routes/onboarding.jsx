import { createFileRoute, redirect } from "@tanstack/react-router";
import { requireSignedIn } from "@/components/auth/AuthGate";
import OnboardingFlow from "@/components/onboarding/OnboardingFlow";

export const Route = createFileRoute("/onboarding")({
  ssr: false,
  head: () => ({ meta: [{ title: "Set up your study space — StudyHard" }] }),
  beforeLoad: async (ctx) => {
    const result = await requireSignedIn(ctx);
    if (result?.user?.onboarding_complete === true) throw redirect({ to: "/dashboard" });
    return result;
  },
  component: OnboardingFlow,
});