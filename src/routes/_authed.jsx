import { createFileRoute, Outlet, redirect } from "@tanstack/react-router";
import { AuthGateError, requireSignedIn } from "@/components/auth/AuthGate";
import AppLoading from "@/components/AppLoading";
import AppShell from "@/components/AppShell";

export const Route = createFileRoute("/_authed")({
  ssr: false,
  pendingComponent: AppLoading,
  beforeLoad: async (ctx) => {
    const result = await requireSignedIn(ctx);
    if (result?.user && result.user.onboarding_complete !== true) {
      throw redirect({ to: "/onboarding" });
    }
    return result;
  },
  errorComponent: AuthGateError,
  component: AuthedLayout,
});

function AuthedLayout() {
  return (
    <AppShell>
      <Outlet />
    </AppShell>
  );
}