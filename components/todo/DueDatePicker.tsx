"use client";

import { useEffect, useState } from "react";
import { combineDateTime, splitDateTime } from "@/lib/datetime";

// Reusable date + time picker. It owns the two raw string inputs (a local
// YYYY-MM-DD and HH:MM), combines them into a single ISO `due_date` and
// reports that upward via `onChange`. Setting `value` to null clears it.
interface DueDatePickerProps {
  value: string | null;
  onChange: (dueDate: string | null) => void;
  // Prefix keeps input ids unique so the "new task" form and the per-row
  // edit form don't collide.
  idPrefix?: string;
}

export default function DueDatePicker({
  value,
  onChange,
  idPrefix = "due",
}: DueDatePickerProps) {
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");

  // Keep the inputs in sync when the value changes from outside (e.g. the
  // user clears the date, or an edit is cancelled and reopened).
  useEffect(() => {
    const split = splitDateTime(value);
    setDate(split.date);
    setTime(split.time);
  }, [value]);

  function handleDate(e: React.ChangeEvent<HTMLInputElement>) {
    const next = e.target.value;
    setDate(next);
    // A time with no date is meaningless, so drop the time too.
    onChange(combineDateTime(next, next ? time : ""));
  }

  function handleTime(e: React.ChangeEvent<HTMLInputElement>) {
    const next = e.target.value;
    setTime(next);
    onChange(combineDateTime(date, next));
  }

  function clear() {
    setDate("");
    setTime("");
    onChange(null);
  }

  const inputClass =
    "rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 shadow-sm transition focus:border-slate-900 focus:outline-none focus:ring-2 focus:ring-slate-900/10";

  return (
    <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
      <input
        id={`${idPrefix}-date`}
        type="date"
        value={date}
        onChange={handleDate}
        aria-label="Due date"
        className={inputClass}
      />
      {/* Time is only meaningful once a date is chosen. */}
      <input
        id={`${idPrefix}-time`}
        type="time"
        value={time}
        onChange={handleTime}
        disabled={!date}
        aria-label="Due time"
        className={`${inputClass} disabled:cursor-not-allowed disabled:bg-slate-100 disabled:text-slate-400`}
      />
      {(date || time) && (
        <button
          type="button"
          onClick={clear}
          className="rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-600 transition hover:bg-slate-100"
        >
          Clear
        </button>
      )}
    </div>
  );
}
