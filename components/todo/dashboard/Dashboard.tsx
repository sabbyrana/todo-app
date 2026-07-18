"use client";

import { DashboardSummary } from "./DashboardSummary";
import { ProgressCard } from "./ProgressCard";
import type { TaskStats } from "@/lib/tasks-stats";

// Presentational container: takes already-derived stats and lays out the
// summary cards + progress widget. All calculations live in lib/tasks-stats,
// all visuals live here — business logic stays out of the components.
export function Dashboard({ stats }: { stats: TaskStats }) {
  return (
    <section aria-label="Productivity dashboard" className="flex flex-col gap-6">
      <DashboardSummary stats={stats} />
      <ProgressCard completed={stats.completed} total={stats.total} percent={stats.percent} />
    </section>
  );
}
