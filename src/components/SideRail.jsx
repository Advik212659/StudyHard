import { Link, useLocation } from "@tanstack/react-router";
import { Sparkles, LogOut } from "lucide-react";
import { navItems } from "@/components/navItems";
import BrandLogo from "@/components/BrandLogo";
import { useAuth } from "@/lib/AuthContext";
import usePlan from "@/hooks/usePlan";
import { displayName } from "@/lib/study";

export default function SideRail() {
  const { pathname } = useLocation();
  const { user, logout } = useAuth();
  const { isPro } = usePlan();
  const name = displayName(user);
  const initials = name.split(" ").map((p) => p[0]).slice(0, 2).join("");

  return (
    <aside className="fixed inset-y-0 left-0 z-40 hidden w-[248px] flex-col border-r border-border bg-card px-4 py-6 lg:flex">
      <Link to="/dashboard" aria-label="StudyHard dashboard" className="flex items-center px-2">
        <BrandLogo className="h-16" />
      </Link>

      <div className="mt-6 rounded-2xl border border-border bg-accent/60 px-3 py-2.5">
        <p className="text-[11px] font-semibold uppercase tracking-wider text-accent-foreground/70">Studying for</p>
        <p className="mt-0.5 text-sm font-semibold text-foreground">
          {user?.board || "CBSE"} · {user?.class_level || "Class 10"}
        </p>
      </div>

      <nav className="mt-6 flex flex-1 flex-col gap-1">
        {navItems.map((item) => {
          const active = pathname === item.to;
          const Icon = item.icon;
          return (
            <Link
              key={item.to}
              to={item.to}
              className={`group flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition ${
                active ? "bg-primary text-primary-foreground shadow-soft" : "text-muted-foreground hover:bg-secondary hover:text-foreground"
              }`}
            >
              <Icon className="h-[18px] w-[18px]" strokeWidth={2} />
              {item.label}
            </Link>
          );
        })}
      </nav>

      <Link
        to="/upgrade"
        className="mt-4 overflow-hidden rounded-2xl bg-gradient-to-br from-pro to-[#5B21B6] p-4 text-pro-foreground shadow-lift"
      >
        <Sparkles className="h-5 w-5" />
        <p className="mt-2 font-display text-base font-semibold leading-tight">Go Pro</p>
        <p className="mt-1 text-xs text-white/85">Unlimited AI tutor, mock tests & analytics</p>
        <p className="mt-3 text-sm font-semibold">₹300<span className="text-xs font-normal text-white/80">/month</span></p>
      </Link>

      <div className="mt-4 flex items-center gap-3 rounded-xl px-2 py-2">
        <span className="grid h-9 w-9 place-items-center rounded-full bg-secondary text-xs font-semibold text-foreground">{initials}</span>
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-semibold leading-tight">{name}</p>
          <p className="truncate text-xs text-muted-foreground">{isPro ? "Pro member" : "Free plan"}</p>
        </div>
        <button onClick={() => logout()} aria-label="Sign out" className="grid h-9 w-9 place-items-center rounded-lg text-muted-foreground hover:bg-secondary hover:text-foreground">
          <LogOut className="h-4 w-4" />
        </button>
      </div>
    </aside>
  );
}