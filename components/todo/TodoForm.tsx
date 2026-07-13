"use client";

import { useState } from "react";
import DueDatePicker from "./DueDatePicker";

// TodoForm owns the text being typed AND the optional due date. It reports
// submissions up to TodoApp via `onAdd`.
export default function TodoForm({
  onAdd,
}: {
  onAdd: (text: string, dueDate: string | null) => void;
}) {
  const [text, setText] = useState("");
  const [dueDate, setDueDate] = useState<string | null>(null);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const trimmed = text.trim();
    if (!trimmed) return; // text is required; due date is optional
    onAdd(trimmed, dueDate);
    setText("");
    setDueDate(null);
  }

  return (
    // flex-col on mobile, side-by-side from `sm:` up — that's the core
    // responsive rule.
    <form onSubmit={handleSubmit} className="flex flex-col gap-3 sm:flex-row sm:items-center">
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="What needs to be done?"
        className="flex-1 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-slate-900 placeholder:text-slate-400 shadow-sm transition focus:border-slate-900 focus:outline-none focus:ring-2 focus:ring-slate-900/10"
      />
      <DueDatePicker value={dueDate} onChange={setDueDate} idPrefix="new" />
      <button
        type="submit"
        className="rounded-xl bg-slate-900 px-5 py-2.5 font-medium text-white shadow-sm transition hover:bg-slate-700 focus:outline-none focus:ring-2 focus:ring-slate-900/20 sm:flex-none"
      >
        Add Task
      </button>
    </form>
  );
}
