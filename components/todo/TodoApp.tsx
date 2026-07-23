"use client";

import { useEffect, useMemo, useState } from "react";
import type { Task, Priority } from "@/lib/types";
import { PRIORITY_ORDER } from "@/lib/types";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";
import { getDueStatus, type DueStatus } from "@/lib/datetime";
import { computeTaskStats } from "@/lib/tasks-stats";
import TodoForm from "./TodoForm";
import TodoList from "./TodoList";
import { Dashboard } from "./dashboard/Dashboard";

// Database = snake_case; app = camelCase. Translate ONE row at the
// boundary so the rest of the UI never thinks about DB naming.
type TodoRow = {
  id: string;
  title: string;
  is_complete: boolean;
  due_date: string | null;
  priority: string;
  tags: string[];
  created_at: string;
};
function fromRow(row: TodoRow): Task {
  return {
    id: row.id,
    text: row.title,
    done: row.is_complete,
    dueDate: row.due_date,
    priority: row.priority as Priority,
    tags: row.tags ?? [],
    createdAt: row.created_at,
  };
}

// Sort order: Overdue → Due today → Upcoming → No due date. Within a bucket
// we keep the existing array order (already newest-first), which the stable
// Array.sort preserves.
const STATUS_ORDER: Record<DueStatus, number> = {
  overdue: 0,
  today: 1,
  upcoming: 2,
  none: 3,
};

export default function TodoApp() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);

  // "Now" is a stable piece of state (refreshed once a minute) so sorting and
  // the overdue/today badges all agree on the same instant, and the useMemo
  // below doesn't recompute on every render.
  const [now, setNow] = useState<Date>(() => new Date());
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 60_000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    async function load() {
      const supabase = createSupabaseBrowserClient();
      const { data, error } = await supabase
        .from("todos")
        .select("*")
        .order("created_at", { ascending: false });
      if (!error && data) setTasks((data as TodoRow[]).map(fromRow));
      setLoading(false);
    }
    load();
  }, []);

  // Re-sort whenever the list (or `now`) changes. Priority is the PRIMARY
  // key (High → Medium → Low); within the same priority we keep the existing
  // due-date ordering so newly added urgency still wins when priorities tie.
  const sortedTasks = useMemo(() => {
    return [...tasks].sort((a, b) => {
      const pa = PRIORITY_ORDER[a.priority];
      const pb = PRIORITY_ORDER[b.priority];
      if (pa !== pb) return pa - pb;
      const sa = STATUS_ORDER[getDueStatus(a.dueDate, now)];
      const sb = STATUS_ORDER[getDueStatus(b.dueDate, now)];
      return sa - sb;
    });
  }, [tasks, now]);

  // Dashboard metrics are pure derived state — recomputed only when the task
  // list or "now" changes, never stored. Declared before the loading early
  // return so it obeys the rules of hooks.
  const stats = useMemo(() => computeTaskStats(tasks, now), [tasks, now]);

  async function addTask(text: string, dueDate: string | null, priority: Priority, tags: string[]) {
    const supabase = createSupabaseBrowserClient();
    const { data, error } = await supabase
      .from("todos")
      .insert({ title: text, is_complete: false, due_date: dueDate, priority, tags })
      .select()
      .single();
    if (!error && data)
      setTasks((prev) => [fromRow(data as TodoRow), ...prev]);
  }

  async function toggleTask(id: string) {
    const supabase = createSupabaseBrowserClient();
    const current = tasks.find((t) => t.id === id);
    if (!current) return;
    const { error } = await supabase
      .from("todos")
      .update({ is_complete: !current.done })
      .eq("id", id);
    if (!error)
      setTasks((prev) =>
        prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t)),
      );
  }

  async function deleteTask(id: string) {
    const supabase = createSupabaseBrowserClient();
    const { error } = await supabase.from("todos").delete().eq("id", id);
    if (!error) setTasks((prev) => prev.filter((t) => t.id !== id));
  }

  async function editTask(id: string, text: string, dueDate: string | null, priority: Priority, tags: string[]) {
    const supabase = createSupabaseBrowserClient();
    const { error } = await supabase
      .from("todos")
      .update({ title: text, due_date: dueDate, priority, tags })
      .eq("id", id);
    if (!error)
      setTasks((prev) =>
        prev.map((t) =>
          t.id === id ? { ...t, text, dueDate, priority, tags } : t,
        ),
      );
  }

  // Loading + loaded states both live inside a single white "card".
  if (loading)
    return (
      <div className="flex flex-col items-center justify-center gap-3 rounded-card border border-line bg-surface p-16 shadow-sm">
        <span className="flex h-9 w-9 items-center justify-center text-ink-300">
          <svg viewBox="0 0 24 24" className="h-7 w-7 animate-spin" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round">
            <path d="M21 12a9 9 0 1 1-6.219-8.56" />
          </svg>
        </span>
        <p className="text-sm text-ink-400">Loading your tasks…</p>
      </div>
    );

  return (
    // Vertical flow: dashboard (summary + progress) sits directly under the
    // hero and above the task workspace. Each is its own section so the stat
    // cards read like a premium overview, then the form + list live together
    // in the familiar white card.
    <div className="flex flex-col gap-6">
      <Dashboard stats={stats} />

      {/* The whole workspace lives in one calm, rounded card. Generous padding
         (40px on desktop) gives the form and list room to breathe. */}
      <div className="rounded-card border border-line bg-surface p-5 shadow-sm sm:p-7 lg:p-10">
        <div className="flex flex-col gap-6">
          <TodoForm onAdd={addTask} />
          {/* A thin divider separates "add" from "list". */}
          <div className="h-px bg-line" />
          <TodoList
            tasks={sortedTasks}
            now={now}
            onToggle={toggleTask}
            onDelete={deleteTask}
            onEdit={editTask}
          />
        </div>
      </div>
    </div>
  );
}
