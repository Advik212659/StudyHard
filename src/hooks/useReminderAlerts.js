import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { base44 } from "@/api/base44Client";
import { prettyTime } from "@/lib/study";

const shown = new Set();

function whenOf(task) {
  if (task.reminder_at) return new Date(task.reminder_at);
  if (task.due_date && task.start_time) return new Date(`${task.due_date}T${task.start_time}:00`);
  return null;
}

export default function useReminderAlerts() {
  const [alerts, setAlerts] = useState([]);
  const mounted = useRef(true);

  useEffect(() => {
    mounted.current = true;

    async function check() {
      try {
        const page = await base44.entities.StudyTask.filter({ completed: false }, { sort: "due_date", limit: 60 });
        const items = page?.items || [];
        const now = Date.now();
        const due = items.filter((t) => {
          const when = whenOf(t);
          if (!when) return false;
          const diff = when.getTime() - now;
          return diff <= 15 * 60 * 1000 && diff > -10 * 60 * 60 * 1000;
        });
        if (!mounted.current) return;
        setAlerts(due);
        due.forEach((t) => {
          if (shown.has(t.id)) return;
          shown.add(t.id);
          toast(`Reminder: ${t.title}`, {
            description: t.start_time ? `Scheduled for ${prettyTime(t.start_time)} · ${t.subject}` : t.subject,
          });
        });
      } catch (err) {
        // a reminder check failing should never break the page
      }
    }

    check();
    const id = setInterval(check, 60000);
    return () => {
      mounted.current = false;
      clearInterval(id);
    };
  }, []);

  return alerts;
}