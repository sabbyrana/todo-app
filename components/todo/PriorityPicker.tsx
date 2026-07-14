"use client";

import type { Priority } from "@/lib/types";
import { PRIORITY_OPTIONS, PRIORITY_BADGE } from "@/lib/types";

// Reusable priority selector. It owns the currently-selected `Priority` and
// reports changes upward via `onChange`. `value` keeps it controlled so the
// "new task" form and the per-row edit form stay in sync with their parents.
interface PriorityPickerProps {
  value: Priority;
  onChange: (priority: Priority) => void;
  // Prefix keeps select ids unique so the "new task" form and the per-row
  // edit form don't collide.
  idPrefix?: string;
}

const selectClass =
  "rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 shadow-sm transition focus:border-slate-900 focus:outline-none focus:ring-2 focus:ring-slate-900/10";

export default function PriorityPicker({
  value,
  onChange,
  idPrefix = "priority",
}: PriorityPickerProps) {
  return (
    <select
      id={`${idPrefix}-priority`}
      value={value}
      onChange={(e) => onChange(e.target.value as Priority)}
      aria-label="Priority"
      className={selectClass}
    >
      {PRIORITY_OPTIONS.map((p) => (
        <option key={p} value={p}>
          {PRIORITY_BADGE[p]}
        </option>
      ))}
    </select>
  );
}
