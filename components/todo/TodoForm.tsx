"use client";

import { useRef, useState } from "react";
import type { Priority } from "@/lib/types";
import { combineDateTime, splitDateTime } from "@/lib/datetime";
import TextField from "@/components/ui/TextField";
import Button from "@/components/ui/Button";
import PriorityPicker from "./PriorityPicker";
import { CalendarIcon, ClockIcon, XIcon, ListTodoIcon, PlusIcon } from "@/components/ui/icons";

// TodoForm owns the text being typed, the optional due date, AND the priority.
// It reports submissions up to TodoApp via `onAdd`.

// Shared field chrome for date/time (56px, icon trigger, clear button). Hoisted
// to module scope so it isn't re-allocated on every keystroke/render.
const dtField =
  "h-14 w-full rounded-field border border-line bg-surface pl-11 pr-10 text-[15px] text-ink outline-none transition duration-200 hover:border-ink-300 focus:border-focus focus:shadow-glow native-picker-clean";

export default function TodoForm({
  onAdd,
}: {
  onAdd: (text: string, dueDate: string | null, priority: Priority, tags: string[]) => void;
}) {
  const [text, setText] = useState("");
  const [dueDate, setDueDate] = useState<string | null>(null);
  const [priority, setPriority] = useState<Priority>("Medium");

  // Mirror `dueDate` into separate date/time strings for the two native
  // inputs, and write back via combineDateTime — single source of truth.
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  function syncFrom(iso: string | null) {
    setDueDate(iso);
    const s = splitDateTime(iso);
    setDate(s.date);
    setTime(s.time);
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const trimmed = text.trim();
    if (!trimmed) return; // text is required; due date is optional
    onAdd(trimmed, dueDate, priority, []);
    setText("");
    syncFrom(null);
    setPriority("Medium");
  }

  function pick(ref: React.RefObject<HTMLInputElement | null>) {
    try {
      ref.current?.showPicker();
    } catch {
      /* showPicker unsupported — field stays manually editable */
    }
  }

  const dateRef = useRef<HTMLInputElement>(null);
  const timeRef = useRef<HTMLInputElement>(null);

  function handleDate(next: string) {
    setDate(next);
    syncFrom(combineDateTime(next, next ? time : ""));
  }
  function handleTime(next: string) {
    setTime(next);
    syncFrom(combineDateTime(date, next));
  }

  return (
    // CSS Grid — no compression, no overlap.
    //
    // Mobile (<768px):  single column, stacked vertically
    // Tablet (768–1199px): 2 columns — Task | Add, then Date | Time | Priority full-width below
    // Desktop (1200px+): single row — Task | Date | Time | Priority | Add
    //
    // All controls are 56px (h-14). The Add Task button is fixed at 180px wide
    // and never shrinks.
    <form
      onSubmit={handleSubmit}
      className="grid w-full gap-3 md:gap-[12px] lg:gap-[16px]
        grid-cols-1
        md:grid-cols-[1fr_180px]
        lg:grid-cols-[1fr_repeat(3,1fr)_180px]"
    >
      {/* ── Task Input ────────────────────────────────────── */}
      <TextField
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="What needs to be done?"
        aria-label="Task description"
        iconLeft={<ListTodoIcon className="h-[18px] w-[18px]" />}
        className="h-14 w-full"
      />

      {/* ── Add Task Button ──────────────────────────────── */}
      <Button
        type="submit"
        size="xl"
        iconLeft={<PlusIcon className="h-5 w-5" />}
        className="h-14 w-full min-w-[170px] md:col-start-2 lg:col-start-5 lg:w-auto"
      >
        Add Task
      </Button>

      {/* ── Date / Time / Priority ───────────────────────── */}
      <div className="col-span-1 md:col-span-2 lg:col-start-2 lg:col-span-3">
        <div className="grid grid-cols-1 gap-3 md:grid-cols-3 md:gap-[12px] lg:grid-cols-3 lg:gap-[16px] h-full">
          {/* Date */}
          <div className="relative flex h-14 items-center">
            <button
              type="button"
              onClick={() => pick(dateRef)}
              aria-label="Pick due date"
              className="absolute left-3.5 flex text-ink-300 transition hover:text-ink-500"
            >
              <CalendarIcon className="h-[18px] w-[18px]" />
            </button>
            <input
              ref={dateRef}
              type="date"
              value={date}
              onChange={(e) => handleDate(e.target.value)}
              aria-label="Due date"
              className={dtField}
            />
            {date && (
              <button
                type="button"
                onClick={() => handleDate("")}
                aria-label="Clear due date"
                className="absolute right-3 flex h-8 w-8 items-center justify-center rounded-full text-ink-300 transition hover:bg-muted hover:text-ink-600"
              >
                <XIcon className="h-4 w-4" />
              </button>
            )}
          </div>

          {/* Time */}
          <div className="relative flex h-14 items-center">
            <button
              type="button"
              onClick={() => pick(timeRef)}
              disabled={!date}
              aria-label="Pick due time"
              className="absolute left-3.5 flex text-ink-300 transition hover:text-ink-500 disabled:opacity-40"
            >
              <ClockIcon className="h-[18px] w-[18px]" />
            </button>
            <input
              ref={timeRef}
              type="time"
              value={time}
              disabled={!date}
              onChange={(e) => handleTime(e.target.value)}
              aria-label="Due time"
              className={`${dtField} disabled:cursor-not-allowed disabled:bg-muted disabled:text-ink-300`}
            />
          </div>

          {/* Priority */}
          <PriorityPicker value={priority} onChange={setPriority} idPrefix="new" />
        </div>
      </div>
    </form>
  );
}
