import { Bell, Check, Clock } from "lucide-react";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { Drawer, DrawerContent } from "@/components/ui/drawer";
import { useIsMobile } from "@/hooks/use-mobile";
import { prettyTime } from "@/lib/study";

function Body({ alerts, onDone }) {
  return (
    <div className="flex h-full flex-col">
      <div className="border-b border-border px-5 py-4">
        <p className="font-display text-lg font-semibold">Study reminders</p>
        <p className="mt-0.5 text-xs text-muted-foreground">
          {alerts.length ? `${alerts.length} task${alerts.length > 1 ? "s" : ""} need you now` : "You're all caught up"}
        </p>
      </div>
      <div className="flex-1 overflow-y-auto px-5 py-4">
        {alerts.length === 0 ? (
          <div className="py-10 text-center">
            <Bell className="mx-auto h-8 w-8 text-muted-foreground/60" />
            <p className="mt-3 text-sm font-semibold">Nothing due right now</p>
            <p className="mt-1 text-xs text-muted-foreground">Reminders appear here 15 minutes before a study block.</p>
          </div>
        ) : (
          <ul className="space-y-2">
            {alerts.map((t) => (
              <li key={t.id} className="flex items-start gap-3 rounded-2xl border border-border bg-background px-3 py-3">
                <span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-accent text-accent-foreground">
                  <Clock className="h-4 w-4" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-[13px] font-semibold leading-snug">{t.title}</p>
                  <p className="mt-0.5 text-[11px] text-muted-foreground">
                    {t.subject}{t.start_time ? ` · ${prettyTime(t.start_time)}` : ""}
                  </p>
                </div>
                <button
                  onClick={() => onDone(t)}
                  className="grid h-8 w-8 shrink-0 place-items-center rounded-lg border border-border text-success hover:bg-success/10"
                  aria-label="Mark done"
                >
                  <Check className="h-4 w-4" strokeWidth={3} />
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export default function ReminderSheet({ open, onOpenChange, alerts = [], onDone }) {
  const isMobile = useIsMobile();
  if (isMobile) {
    return (
      <Drawer open={open} onOpenChange={onOpenChange}>
        <DrawerContent className="h-[80vh] p-0">
          <Body alerts={alerts} onDone={onDone} />
        </DrawerContent>
      </Drawer>
    );
  }
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-sm p-0">
        <Body alerts={alerts} onDone={onDone} />
      </DialogContent>
    </Dialog>
  );
}