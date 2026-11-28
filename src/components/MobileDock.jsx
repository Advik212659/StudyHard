import { Link, useLocation } from "@tanstack/react-router";
import { Home, CalendarDays, NotebookPen, BarChart3, Sparkles } from "lucide-react";

const left = [
  { to: "/dashboard", label: "Home", icon: Home },
  { to: "/timetable", label: "Plan", icon: CalendarDays },
];
const right = [
  { to: "/notes", label: "Notes", icon: NotebookPen },
  { to: "/analytics", label: "Progress", icon: BarChart3 },
];

function DockItem({ item, active }) {
  const Icon = item.icon;
  return (
    <Link to={item.to} className={`flex flex-1 flex-col items-center gap-1 py-2 text-[11px] font-medium ${active ? "text-primary" : "text-muted-foreground"}`}>
      <Icon className="h-[22px] w-[22px]" strokeWidth={active ? 2.4 : 1.9} />
      {item.label}
    </Link>
  );
}

export default function MobileDock({ onOpenBuddy }) {
  const { pathname } = useLocation();
  return (
    <nav className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-card/95 pb-[env(safe-area-inset-bottom)] backdrop-blur lg:hidden">
      <div className="relative mx-auto flex max-w-md items-stretch px-2">
        {left.map((item) => <DockItem key={item.to} item={item} active={pathname === item.to} />)}
        <div className="flex w-16 shrink-0 justify-center">
          <button
            onClick={onOpenBuddy}
            aria-label="Open AI Study Buddy"
            className="-mt-6 grid h-14 w-14 place-items-center rounded-full bg-primary text-primary-foreground shadow-lift ring-4 ring-card"
          >
            <Sparkles className="h-6 w-6" />
          </button>
        </div>
        {right.map((item) => <DockItem key={item.to} item={item} active={pathname === item.to} />)}
      </div>
    </nav>
  );
}