import { useState } from "react";
import { Bell } from "lucide-react";
import { base44 } from "@/api/base44Client";
import SideRail from "@/components/SideRail";
import MobileTopBar from "@/components/MobileTopBar";
import MobileDock from "@/components/MobileDock";
import BuddyChat from "@/components/buddy/BuddyChat";
import ReminderSheet from "@/components/reminders/ReminderSheet";
import useReminderAlerts from "@/hooks/useReminderAlerts";
import { Drawer, DrawerContent } from "@/components/ui/drawer";

export default function AppShell({ children }) {
  const [buddyOpen, setBuddyOpen] = useState(false);
  const [alertsOpen, setAlertsOpen] = useState(false);
  const alerts = useReminderAlerts();

  const today = new Date().toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long" });

  async function markDone(task) {
    await base44.entities.StudyTask.update(task.id, { completed: true });
    setAlertsOpen(false);
  }

  return (
    <div className="min-h-screen bg-background">
      <SideRail />
      <div className="lg:pl-[248px]">
        <MobileTopBar alerts={alerts.length} onOpenAlerts={() => setAlertsOpen(true)} />
        <div className="mx-auto flex w-full max-w-[1560px] gap-6 px-4 pb-28 pt-4 sm:px-6 lg:pb-10 lg:pt-5">
          <main className="min-w-0 flex-1">
            <div className="mb-4 hidden items-center justify-between lg:flex">
              <p className="text-sm font-medium text-muted-foreground">{today}</p>
              <button
                onClick={() => setAlertsOpen(true)}
                className="relative inline-flex min-h-9 items-center gap-1.5 rounded-lg border border-border bg-card px-3 text-xs font-semibold text-muted-foreground transition hover:text-foreground"
              >
                <Bell className="h-3.5 w-3.5" /> Reminders
                {alerts.length > 0 && (
                  <span className="ml-0.5 grid h-4 min-w-4 place-items-center rounded-full bg-primary px-1 text-[10px] font-bold text-primary-foreground">
                    {alerts.length}
                  </span>
                )}
              </button>
            </div>
            {children}
          </main>
          <aside className="hidden w-[352px] shrink-0 xl:block">
            <div className="sticky top-6 h-[calc(100vh-3rem)]">
              <BuddyChat />
            </div>
          </aside>
        </div>
      </div>
      <MobileDock onOpenBuddy={() => setBuddyOpen(true)} />
      <Drawer open={buddyOpen} onOpenChange={setBuddyOpen}>
        <DrawerContent className="h-[90vh] p-0">
          <BuddyChat compact />
        </DrawerContent>
      </Drawer>
      <ReminderSheet open={alertsOpen} onOpenChange={setAlertsOpen} alerts={alerts} onDone={markDone} />
    </div>
  );
}