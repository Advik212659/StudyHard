import { LayoutDashboard, CalendarDays, NotebookPen, Layers, ClipboardList, BarChart3, Settings } from "lucide-react";

export const navItems = [
  { to: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { to: "/timetable", label: "Timetable", icon: CalendarDays },
  { to: "/notes", label: "Revision Notes", icon: NotebookPen },
  { to: "/flashcards", label: "Flashcards", icon: Layers },
  { to: "/tests", label: "Mock Tests", icon: ClipboardList },
  { to: "/analytics", label: "Analytics", icon: BarChart3 },
  { to: "/settings", label: "Settings", icon: Settings },
];