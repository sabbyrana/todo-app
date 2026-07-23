"use client";

import { memo, useState } from "react";
import { motion } from "framer-motion";
import type { Task, Priority } from "@/lib/types";
import { formatDueDate, getDueStatus } from "@/lib/datetime";
import Checkbox from "@/components/ui/Checkbox";
import TextField from "@/components/ui/TextField";
import Button from "@/components/ui/Button";
import { PriorityBadge, StatusBadge, TagBadge } from "@/components/ui/Badge";
import DueDatePicker from "./DueDatePicker";
import PriorityPicker from "./PriorityPicker";
import TagPicker from "./TagPicker";
import {
  CalendarIcon,
  ClockIcon,
  PencilIcon,
  TrashIcon,
} from "@/components/ui/icons";

interface TodoItemProps {
  task: Task;
  now: Date;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onEdit: (id: string, text: string, dueDate: string | null, priority: Priority, tags: string[]) => void;
}

// Renders the formatted due date plus the right status badge, or nothing
// when there's no due date. Completed tasks show the date quietly with no
// badge, since they're no longer actionable.
function DueDateDisplay({ dueDate, now, done }: { dueDate: string | null; now: Date; done: boolean }) {
  const formatted = formatDueDate(dueDate);
  if (!formatted) return null;

  if (done) {
    return (
      <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-ink-300">
        <span className="inline-flex items-center gap-1">
          <CalendarIcon className="h-3.5 w-3.5" /> {formatted.date}
        </span>
        <span className="inline-flex items-center gap-1">
          <ClockIcon className="h-3.5 w-3.5" /> {formatted.time}
        </span>
      </div>
    );
  }

  const status = getDueStatus(dueDate, now);
  if (status === "overdue") {
    return (
      <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium text-danger">
        <span className="inline-flex items-center gap-1">
          <CalendarIcon className="h-3.5 w-3.5" /> {formatted.date}
        </span>
        <span className="inline-flex items-center gap-1">
          <ClockIcon className="h-3.5 w-3.5" /> {formatted.time}
        </span>
        <StatusBadge status="overdue" />
      </div>
    );
  }
  if (status === "today") {
    return (
      <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-ink-500">
        <span className="inline-flex items-center gap-1">
          <CalendarIcon className="h-3.5 w-3.5" /> {formatted.date}
        </span>
        <span className="inline-flex items-center gap-1">
          <ClockIcon className="h-3.5 w-3.5" /> {formatted.time}
        </span>
        <StatusBadge status="today" />
      </div>
    );
  }
  return (
    <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-ink-500">
      <span className="inline-flex items-center gap-1">
        <CalendarIcon className="h-3.5 w-3.5" /> {formatted.date}
      </span>
      <span className="inline-flex items-center gap-1">
        <ClockIcon className="h-3.5 w-3.5" /> {formatted.time}
      </span>
    </div>
  );
}

function TodoItem({ task, now, onToggle, onDelete, onEdit }: TodoItemProps) {
  // `isEditing` + `draft` (+ `dueDate` + `priority`) are LOCAL UI state for
  // this row only.
  const [isEditing, setIsEditing] = useState(false);
  const [draft, setDraft] = useState(task.text);
  const [dueDate, setDueDate] = useState<string | null>(task.dueDate);
  const [priority, setPriority] = useState<Priority>(task.priority);
  const [tags, setTags] = useState<string[]>(task.tags);

  const created = formatDueDate(task.createdAt);
  const status = getDueStatus(task.dueDate, now);
  // A subtle left accent draws the eye to anything still actionable and late.
  const accent =
    !task.done && status === "overdue"
      ? "before:bg-danger"
      : !task.done && status === "today"
        ? "before:bg-warning"
        : "before:bg-transparent";

  function handleSave() {
    const trimmed = draft.trim();
    if (!trimmed) return;
    onEdit(task.id, trimmed, dueDate, priority, tags);
    setIsEditing(false);
  }

  function handleCancel() {
    setDraft(task.text);
    setDueDate(task.dueDate);
    setPriority(task.priority);
    setTags(task.tags);
    setIsEditing(false);
  }

  // ---- Editing mode ----
  if (isEditing) {
    return (
      <motion.li
        layout
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-card border border-line bg-surface p-4 shadow-sm"
      >
        <div className="flex flex-col gap-3">
          <TextField
            autoFocus
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") handleSave();
              if (e.key === "Escape") handleCancel();
            }}
            aria-label="Edit task"
            iconLeft={<PencilIcon className="h-[18px] w-[18px]" />}
          />
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <DueDatePicker value={dueDate} onChange={setDueDate} idPrefix={`edit-${task.id}`} />
            <div className="sm:w-44">
              <PriorityPicker value={priority} onChange={setPriority} idPrefix={`edit-${task.id}`} />
            </div>
            <TagPicker value={tags} onChange={setTags} idPrefix={`edit-${task.id}`} />
          </div>
          <div className="flex gap-2.5">
            <Button variant="primary" size="md" onClick={handleSave} className="flex-1">
              Save
            </Button>
            <Button variant="secondary" size="md" onClick={handleCancel} className="flex-1">
              Cancel
            </Button>
          </div>
        </div>
      </motion.li>
    );
  }

  // ---- Normal mode ----
  return (
    // `layout` animates position changes (e.g. re-sorting). Hover lifts the
    // card and deepens its shadow for a tactile, premium feel.
    <motion.li
      layout
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.97 }}
      transition={{ duration: 0.2, ease: "easeOut" }}
      className={`group relative overflow-hidden rounded-card border border-line bg-surface p-4 pl-5 shadow-sm transition-all duration-200 before:absolute before:inset-y-0 before:left-0 before:w-1 before:content-[''] before:transition-colors hover:-translate-y-0.5 hover:border-ink-300 hover:shadow-md ${accent}`}
    >
      <div className="flex items-start gap-3.5">
        {/* Circular toggle = the modern "mark complete" affordance. */}
        <div className="pt-0.5">
          <Checkbox
            checked={task.done}
            onChange={() => onToggle(task.id)}
            label={task.done ? "Mark as not done" : "Mark as done"}
          />
        </div>

        {/* Text + meta stack on the left; actions sit on the right. */}
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={`break-words text-[15px] font-medium transition-colors duration-200 ${
                task.done ? "text-ink-300 line-through" : "text-ink"
              }`}
            >
              {task.text}
            </span>
            <PriorityBadge priority={task.priority} />
          </div>
          <DueDateDisplay dueDate={task.dueDate} now={now} done={task.done} />
          {task.tags.length > 0 && (
            <div className="mt-1 flex flex-wrap gap-1.5">
              {task.tags.map((tag) => (
                <TagBadge key={tag} tag={tag} />
              ))}
            </div>
          )}
          {created && (
            <div className="mt-1 text-[11px] text-ink-400">
              Added {created.date} · {created.time}
            </div>
          )}
        </div>

        {/* Actions: neutral Edit, destructive (danger) Delete. Always present
            for touch/accessibility, but quiet until the row is hovered. */}
        <div className="flex flex-none items-center gap-1">
          <button
            type="button"
            onClick={() => setIsEditing(true)}
            aria-label="Edit task"
            className="flex h-11 w-11 items-center justify-center rounded-full text-ink-300 transition-colors hover:bg-muted hover:text-ink-600 outline-none"
          >
            <PencilIcon className="h-[18px] w-[18px]" />
          </button>
          <button
            type="button"
            onClick={() => onDelete(task.id)}
            aria-label="Delete task"
            className="flex h-11 w-11 items-center justify-center rounded-full text-ink-300 transition-colors hover:bg-danger-soft hover:text-danger outline-none"
          >
            <TrashIcon className="h-[18px] w-[18px]" />
          </button>
        </div>
      </div>
    </motion.li>
  );
}

// Memoized so completing/editing one task doesn't re-render every other row.
// `now` changes once a minute (overdue/today flips), which still re-renders
// all rows — that's intended, since their status badges may need to update.
export default memo(TodoItem);
