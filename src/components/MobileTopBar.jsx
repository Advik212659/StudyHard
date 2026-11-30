import { Link } from "@tanstack/react-router";
import { Bell, Flame, Settings } from "lucide-react";
import { useAuth } from "@/lib/AuthContext";
import { displayName } from "@/lib/study";

export default function MobileTopBar({ alerts = 0, onOpenAlerts }) {
  const { user } = useAuth();
  return (
    <header className="sticky top-0 z-30 flex items-center gap-2 border-b border-border bg-card/90 px-4 py-3 backdrop-blur lg:hidden">
      <span className="grid h-8 w-8 place-items-center rounded-lg bg-primary text-sm font-bold text-primary-foreground">S</span>
      <div className="min-w-0 flex-1">
        <p className="truncate text-[13px] font-semibold leading-tight">{user?.board || "CBSE"} · {user?.class_level || "Class 10"}</p>
        <p className="truncate text-[11px] text-muted-foreground">{displayName(user)}</p>
      </div>
      <span className="flex items-center gap-1 rounded-full bg-accent px-2.5 py-1.5 text-xs font-semibold text-accent-foreground">
        <Flame className="h-3.5 w-3.5 text-primary" /> {user?.streak_count || 0}
      </span>
      <Link
        to="/settings"
        aria-label="Settings and profile"
        className="grid h-9 w-9 place-items-center rounded-lg text-muted-foreground hover:bg-secondary"
      >
        <Settings className="h-[18px] w-[18px]" />
      </Link>
      <button
        onClick={onOpenAlerts}
        aria-label="Study reminders"
        className="relative grid h-9 w-9 place-items-center rounded-lg text-muted-foreground hover:bg-secondary"
      >
        <Bell className="h-[18px] w-[18px]" />
        {alerts > 0 && <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-primary ring-2 ring-card" />}
      </button>
    </header>
  );
}