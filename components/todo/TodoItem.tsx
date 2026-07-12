"use client";

import { useState } from "react";
import type { Task } from "@/lib/types";

interface TodoItemProps {
  task: Task;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onEdit: (id: string, text: string) => void;
}

export default function TodoItem({ task, onToggle, onDelete, onEdit }: TodoItemProps) {
  // `isEditing` + `draft` are LOCAL UI state for this row only.
  const [isEditing, setIsEditing] = useState(false);
  const [draft, setDraft] = useState(task.text);

  function handleSave() {
    const trimmed = draft.trim();
    if (!trimmed) return;
    onEdit(task.id, trimmed);
    setIsEditing(false);
  }

  function handleCancel() {
    setDraft(task.text);
    setIsEditing(false);
  }

  // ---- Editing mode ----
  if (isEditing) {
    return (
      <li className="rounded-xl border border-slate-200 bg-white p-3 shadow-sm">
        <div className="flex flex-col gap-2 sm:flex-row">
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

      <span className={`flex-1 break-words text-sm ${task.done ? "text-slate-400 line-through" : "text-slate-800"}`}>
        {task.text}
      </span>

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
