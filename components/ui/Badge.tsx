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

// --- Tag badges ---
// Soft, pastel pills. Color is assigned deterministically from the tag name so
// the same tag always renders the same color across the list. Palette reuses the
// design-system accent tints (focus/success/warning/danger) plus a neutral gray.
const TAG_COLORS = [
  { bg: "bg-focus/10", text: "text-focus" },
  { bg: "bg-success-soft", text: "text-success-strong" },
  { bg: "bg-warning-soft", text: "text-warning-strong" },
  { bg: "bg-danger-soft", text: "text-danger-strong" },
  { bg: "bg-muted", text: "text-ink-500" },
] as const;

function tagColor(tag: string): (typeof TAG_COLORS)[number] {
  let hash = 0;
  for (let i = 0; i < tag.length; i++) hash = (hash * 31 + tag.charCodeAt(i)) | 0;
  return TAG_COLORS[Math.abs(hash) % TAG_COLORS.length];
}

export function TagBadge({ tag }: { tag: string }) {
  const c = tagColor(tag);
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium ${c.bg} ${c.text}`}
    >
      {tag}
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
