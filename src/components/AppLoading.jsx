import { Loader2 } from "lucide-react";

// Shown while a guarded route resolves the session, so a transition never lands
// on an empty screen.
export default function AppLoading({ label = "Loading your study space…" }) {
  return (
    <div className="grid min-h-[60vh] w-full place-items-center px-6">
      <div className="flex flex-col items-center gap-3 text-center">
        <Loader2 className="h-6 w-6 animate-spin text-primary" />
        <p className="text-sm font-medium text-muted-foreground">{label}</p>
      </div>
    </div>
  );
}