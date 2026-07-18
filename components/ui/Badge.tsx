import type { Priority } from "@/lib/types";

// Soft-tinted pills with a colored dot. Colors follow the design system:
// Low = green, Medium = amber, High = red.
const PRIORITY_STYLES: Record<Priority, { dot: string; pill: string; label: string }> = {
  High: { dot: "bg-high", pill: "bg-danger-soft text-danger-strong", label: "High" },
  Medium: { dot: "bg-medium", pill: "bg-warning-soft text-warning-strong", label: "Medium" },
  Low: { dot: "bg-low", pill: "bg-success-soft text-success-strong", label: "Low" },
};

export function PriorityBadge({ priority }: { priority: Priority }) {
  const s = PRIORITY_STYLES[priority];
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ${s.pill}`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${s.dot}`} />
      {s.label}
    </span>
  );
}

// Due-date status chip. Overdue reads as urgent (red); due-today as a nudge
// (amber). Both are softer than the priority pills to avoid competing.
export function StatusBadge({ status }: { status: "overdue" | "today" }) {
  const map = {
    overdue: { pill: "bg-danger-soft text-danger-strong", label: "Overdue" },
    today: { pill: "bg-warning-soft text-warning-strong", label: "Due today" },
  }[status];
  return (
    <span
      className={`inline-flex items-center rounded-full px-2 py-0.5 text-[11px] font-semibold ${map.pill}`}
    >
      {map.label}
    </span>
  );
}
