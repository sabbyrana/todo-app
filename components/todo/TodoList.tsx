"use client";

import { AnimatePresence } from "framer-motion";
import type { Task, Priority } from "@/lib/types";
import TodoItem from "./TodoItem";
import EmptyState from "@/components/ui/EmptyState";
import { ArrowRightIcon } from "@/components/ui/icons";

interface TodoListProps {
  tasks: Task[];
  now: Date;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onEdit: (id: string, text: string, dueDate: string | null, priority: Priority, tags: string[]) => void;
}

export default function TodoList({
  tasks,
  now,
  onToggle,
  onDelete,
  onEdit,
}: TodoListProps) {
  // A premium empty state feels intentional rather than broken.
  if (tasks.length === 0) {
    return (
      <EmptyState
        title="No tasks yet"
        subtitle="Create your first task to start organizing your day."
      >
        <span className="flex h-11 w-11 items-center justify-center rounded-full border border-line bg-surface text-ink-400 shadow-sm">
          <ArrowRightIcon className="h-5 w-5" />
        </span>
      </EmptyState>
    );
  }

  return (
    // 20px rhythm between cards. AnimatePresence drives enter/exit so
    // adding or completing a task animates smoothly.
    <ul className="flex flex-col gap-5">
      <AnimatePresence initial={false}>
        {tasks.map((task) => (
          <TodoItem
            key={task.id}
            task={task}
            now={now}
            onToggle={onToggle}
            onDelete={onDelete}
            onEdit={onEdit}
          />
        ))}
      </AnimatePresence>
    </ul>
  );
}
