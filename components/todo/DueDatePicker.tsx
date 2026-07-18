"use client";

import { useEffect, useRef, useState } from "react";
import { combineDateTime, splitDateTime } from "@/lib/datetime";
import { CalendarIcon, ClockIcon, XIcon } from "@/components/ui/icons";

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

const fieldClass =
  "h-12 w-full rounded-field border border-line bg-surface pl-10 pr-9 text-[15px] text-ink outline-none transition duration-200 hover:border-ink-300 focus:border-focus focus:shadow-glow native-picker-clean";

export default function DueDatePicker({
  value,
  onChange,
  idPrefix = "due",
}: DueDatePickerProps) {
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const dateRef = useRef<HTMLInputElement>(null);
  const timeRef = useRef<HTMLInputElement>(null);

  // Keep the inputs in sync when the value changes from outside (e.g. the
  // user clears the date, or an edit is cancelled and reopened).
  useEffect(() => {
    const split = splitDateTime(value);
    setDate(split.date);
    setTime(split.time);
  }, [value]);

  function handleDate(next: string) {
    setDate(next);
    // A time with no date is meaningless, so drop the time too.
    onChange(combineDateTime(next, next ? time : ""));
  }

  function handleTime(next: string) {
    setTime(next);
    onChange(combineDateTime(date, next));
  }

  function clear() {
    setDate("");
    setTime("");
    onChange(null);
  }

  function pick(ref: React.RefObject<HTMLInputElement | null>) {
    try {
      ref.current?.showPicker();
    } catch {
      /* showPicker unsupported — the field remains manually editable */
    }
  }

  return (
    <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
      <div className="relative flex items-center">
        <button
          type="button"
          onClick={() => pick(dateRef)}
          aria-label="Pick due date"
          className="absolute left-3 flex text-ink-300 transition hover:text-ink-500"
        >
          <CalendarIcon className="h-[18px] w-[18px]" />
        </button>
        <input
          id={`${idPrefix}-date`}
          ref={dateRef}
          type="date"
          value={date}
          onChange={(e) => handleDate(e.target.value)}
          aria-label="Due date"
          className={fieldClass}
        />
        {date && (
          <button
            type="button"
            onClick={clear}
            aria-label="Clear due date"
            className="absolute right-2.5 flex h-6 w-6 items-center justify-center rounded-full text-ink-300 transition hover:bg-muted hover:text-ink-600"
          >
            <XIcon className="h-4 w-4" />
          </button>
        )}
      </div>

      {/* Time is only meaningful once a date is chosen. */}
      <div className="relative flex items-center">
        <button
          type="button"
          onClick={() => pick(timeRef)}
          disabled={!date}
          aria-label="Pick due time"
          className="absolute left-3 flex text-ink-300 transition hover:text-ink-500 disabled:opacity-40"
        >
          <ClockIcon className="h-[18px] w-[18px]" />
        </button>
        <input
          id={`${idPrefix}-time`}
          ref={timeRef}
          type="time"
          value={time}
          disabled={!date}
          onChange={(e) => handleTime(e.target.value)}
          aria-label="Due time"
          className={`${fieldClass} disabled:cursor-not-allowed disabled:bg-muted disabled:text-ink-300`}
        />
      </div>
    </div>
  );
}
