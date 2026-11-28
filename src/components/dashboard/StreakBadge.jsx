import { Flame } from "lucide-react";

export default function StreakBadge({ count = 0, tone = "light" }) {
  const light = tone === "light";
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold ${
        light ? "bg-white/15 text-white ring-1 ring-white/25" : "bg-accent text-accent-foreground"
      }`}
    >
      <Flame className="h-4 w-4 animate-flame-pulse text-[#FFD08A]" fill="currentColor" />
      {count} day streak
    </span>
  );
}