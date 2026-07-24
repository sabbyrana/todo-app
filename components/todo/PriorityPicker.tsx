"use client";

import { useRef } from "react";
import type { Priority } from "@/lib/types";
import { PRIORITY_OPTIONS } from "@/lib/types";
import { FlagIcon, ChevronDownIcon } from "@/components/ui/icons";

// Reusable priority selector. It owns the currently-selected `Priority` and
// reports changes upward via `onChange`. `value` keeps it controlled so the
// "new task" form and the per-row edit form stay in sync with their parents.
interface PriorityPickerProps {
  value: Priority;
  onChange: (priority: Priority) => void;
  // Prefix keeps select ids unique so the "new task" form and the per-row
  // edit form don't collide.
  idPrefix?: string;
  id?: string;
}

export default function PriorityPicker({
  value,
  onChange,
  idPrefix = "priority",
  id,
}: PriorityPickerProps) {
  const ref = useRef<HTMLSelectElement>(null);
  return (
    <div className="relative flex h-14 min-w-[160px] w-full items-center">
      <FlagIcon className="pointer-events-none absolute left-3.5 h-[18px] w-[18px] text-ink-300" />
      <select
        ref={ref}
        id={id ?? `${idPrefix}-priority`}
        value={value}
        onChange={(e) => onChange(e.target.value as Priority)}
        aria-label="Priority"
        className="h-14 w-full cursor-pointer appearance-none rounded-field border border-line bg-surface pl-11 pr-10 text-[15px] font-medium text-ink outline-none transition duration-200 hover:border-ink-300 focus:border-focus focus:shadow-glow"
      >
        {PRIORITY_OPTIONS.map((p) => (
          <option key={p} value={p}>
            {p}
          </option>
        ))}
      </select>
      <ChevronDownIcon className="pointer-events-none absolute right-3.5 h-4 w-4 text-ink-300" />
    </div>
  );
}
