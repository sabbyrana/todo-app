"use client";

import { useState } from "react";
import type { Task, Priority } from "@/lib/types";
import { PRIORITY_BADGE } from "@/lib/types";
import { formatDueDate, getDueStatus } from "@/lib/datetime";
import DueDatePicker from "./DueDatePicker";
import PriorityPicker from "./PriorityPicker";

interface TodoItemProps {
  task: Task;
  now: Date;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onEdit: (id: string, text: string, dueDate: string | null, priority: Priority) => void;
}

// The small colored badge shown next to each task's text. Color-coded to
// match the 🔴 / 🟡 / 🟢 emoji so urgency reads at a glance.
const PRIORITY_STYLES: Record<Priority, string> = {
  High: "bg-rose-100 text-rose-700",
  Medium: "bg-amber-100 text-amber-700",
  Low: "bg-emerald-100 text-emerald-700",
};

function PriorityBadge({ priority }: { priority: Priority }) {
  return (
    <span className={`ml-2 rounded-full px-2 py-0.5 text-xs font-medium ${PRIORITY_STYLES[priority]}`}>
      {PRIORITY_BADGE[priority]}
    </span>
  );
}

// Renders the formatted due date plus the right status badge, or nothing
// when there's no due date. Completed tasks show the date quietly with no
// badge, since they're no longer actionable.
function DueDateDisplay({ dueDate, now, done }: { dueDate: string | null; now: Date; done: boolean }) {
  const formatted = formatDueDate(dueDate);
  if (!formatted) return null;

  // Completed: a calm, greyed-out date, no status badge.
  if (done) {
    return (
      <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-slate-400">
        <span>📅 {formatted.date}</span>
        <span>🕒 {formatted.time}</span>
      </div>
    );
  }

  const status = getDueStatus(dueDate, now);
  if (status === "overdue") {
    return (
      <div className="mt-1 flex flex-wrap items-center gap-2 text-xs">
        <span className="font-medium text-rose-600">📅 {formatted.date}</span>
        <span className="font-medium text-rose-600">🕒 {formatted.time}</span>
        <span className="rounded-full bg-rose-100 px-2 py-0.5 font-medium text-rose-700">Overdue</span>
      </div>
    );
  }
  if (status === "today") {
    return (
      <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-slate-500">
        <span>📅 {formatted.date}</span>
        <span>🕒 {formatted.time}</span>
        <span className="rounded-full bg-amber-100 px-2 py-0.5 font-medium text-amber-700">Due today</span>
      </div>
    );
  }
  // upcoming — normal appearance.
  return (
    <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-slate-500">
      <span>📅 {formatted.date}</span>
      <span>🕒 {formatted.time}</span>
    </div>
  );
}

export default function TodoItem({ task, now, onToggle, onDelete, onEdit }: TodoItemProps) {
  // The "added on" timestamp for this task (the DB always sets created_at).
  const created = formatDueDate(task.createdAt);

  // `isEditing` + `draft` (+ `dueDate` + `priority`) are LOCAL UI state for
  // this row only.
  const [isEditing, setIsEditing] = useState(false);
  const [draft, setDraft] = useState(task.text);
  const [dueDate, setDueDate] = useState<string | null>(task.dueDate);
  const [priority, setPriority] = useState<Priority>(task.priority);

  function handleSave() {
    const trimmed = draft.trim();
    if (!trimmed) return;
    onEdit(task.id, trimmed, dueDate, priority);
    setIsEditing(false);
  }

  function handleCancel() {
    setDraft(task.text);
    setDueDate(task.dueDate);
    setPriority(task.priority);
    setIsEditing(false);
  }

  // ---- Editing mode ----
  if (isEditing) {
    return (
      <li className="rounded-xl border border-slate-200 bg-white p-3 shadow-sm">
        <div className="flex flex-col gap-2">
          <input
            autoFocus
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") handleSave();
              if (e.key === "Escape") handleCancel();
            }}
            className="flex-1 rounded-lg border border-slate-300 px-3 py-1.5 text-slate-900 focus:border-slate-900 focus:outline-none focus:ring-2 focus:ring-slate-900/10"
          />
          <DueDatePicker value={dueDate} onChange={setDueDate} idPrefix={`edit-${task.id}`} />
          <PriorityPicker value={priority} onChange={setPriority} idPrefix={`edit-${task.id}`} />
          {/* Full-width buttons on mobile, auto-width from `sm:` up. */}
          <div className="flex gap-2">
            <button
              onClick={handleSave}
              className="flex-1 rounded-lg bg-emerald-600 px-3 py-1.5 text-sm font-medium text-white transition hover:bg-emerald-500 sm:flex-none"
            >
              Save
            </button>
            <button
              onClick={handleCancel}
              className="flex-1 rounded-lg border border-slate-300 px-3 py-1.5 text-sm text-slate-600 transition hover:bg-slate-100 sm:flex-none"
            >
              Cancel
            </button>
          </div>
        </div>
      </li>
    );
  }

  // ---- Normal mode ----
  return (
    // `group` lets child hover styles react to the row being hovered.
    <li className="group flex items-center gap-3 rounded-xl border border-slate-200 bg-white px-3 py-2.5 shadow-sm transition hover:border-slate-300 hover:shadow">
      {/* Circular toggle = the modern "mark complete" affordance. */}
      <button
        onClick={() => onToggle(task.id)}
        aria-label={task.done ? "Mark as not done" : "Mark as done"}
        className={`flex h-6 w-6 flex-none items-center justify-center rounded-full border-2 transition ${
          task.done
            ? "border-emerald-500 bg-emerald-500 text-white"
            : "border-slate-300 text-transparent hover:border-slate-400"
        }`}
      >
        <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="3">
          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
        </svg>
      </button>

      {/* Text + due date stack on the left; actions sit on the right. */}
      <div className="min-w-0 flex-1">
        <span className={`break-words text-sm ${task.done ? "text-slate-400 line-through" : "text-slate-800"}`}>
          {task.text}
        </span>
        <PriorityBadge priority={task.priority} />
        <DueDateDisplay dueDate={task.dueDate} now={now} done={task.done} />
        {created && (
          <div className="mt-0.5 text-[11px] text-slate-400">Added {created.date} · {created.time}</div>
        )}
      </div>

      {/* Actions: neutral Edit, destructive (rose) Delete. */}
      <div className="flex flex-none items-center gap-1">
        <button
          onClick={() => setIsEditing(true)}
          aria-label="Edit task"
          className="rounded-lg px-2.5 py-1 text-sm text-slate-500 transition hover:bg-slate-100 hover:text-slate-700"
        >
          Edit
        </button>
        <button
          onClick={() => onDelete(task.id)}
          aria-label="Delete task"
          className="rounded-lg px-2.5 py-1 text-sm text-rose-500 transition hover:bg-rose-50 hover:text-rose-600"
        >
          Delete
        </button>
      </div>
    </li>
  );
}
