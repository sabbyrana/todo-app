"use client";

import {
  CalendarDaysIcon,
  CircleCheckBigIcon,
  ClipboardListIcon,
  TriangleAlertIcon,
} from "@/components/ui/icons";
import { SummaryCard, type CardTone } from "./SummaryCard";
import type { TaskStats } from "@/lib/tasks-stats";

// Card definitions are module-level so the icon React elements keep a stable
// identity across renders — that lets <SummaryCard>'s memo actually skip
// re-renders when only an unrelated card's value changed.
const CARDS: {
  key: keyof TaskStats;
  label: string;
  subtitle: string;
  tone: CardTone;
  icon: React.ReactNode;
}[] = [
  {
    key: "pending",
    label: "Pending",
    subtitle: "Tasks remaining",
    tone: "slate",
    icon: <ClipboardListIcon className="h-5 w-5" />,
  },
  {
    key: "completed",
    label: "Completed",
    subtitle: "Finished tasks",
    tone: "green",
    icon: <CircleCheckBigIcon className="h-5 w-5" />,
  },
  {
    key: "dueToday",
    label: "Due Today",
    subtitle: "Need attention today",
    tone: "blue",
    icon: <CalendarDaysIcon className="h-5 w-5" />,
  },
  {
    key: "overdue",
    label: "Overdue",
    subtitle: "Past due date",
    tone: "red",
    icon: <TriangleAlertIcon className="h-5 w-5" />,
  },
];

export function DashboardSummary({ stats }: { stats: TaskStats }) {
  return (
    // Mobile: 1 col · Tablet (sm): 2×2 · Desktop (lg): 4 col. gap-4 keeps the
    // grid airy without overflowing the 960px container.
    <section
      aria-label="Productivity summary"
      className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
    >
      {CARDS.map((card, i) => (
        <SummaryCard
          key={card.key}
          index={i}
          label={card.label}
          value={stats[card.key] as number}
          subtitle={card.subtitle}
          tone={card.tone}
          icon={card.icon}
        />
      ))}
    </section>
  );
}
