"use client";

import { useEffect, useState } from "react";
import type { Task } from "@/lib/types";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";
import TodoForm from "./TodoForm";
import TodoList from "./TodoList";

// Database = snake_case; app = camelCase. Translate ONE row at the
// boundary so the rest of the UI never thinks about DB naming.
type TodoRow = { id: string; title: string; is_complete: boolean };
function fromRow(row: TodoRow): Task {
  return { id: row.id, text: row.title, done: row.is_complete };
}

export default function TodoApp() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);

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

  async function addTask(text: string) {
    const supabase = createSupabaseBrowserClient();
    const { data, error } = await supabase
      .from("todos")
      .insert({ title: text, is_complete: false })
      .select()
      .single();
    if (!error && data) setTasks((prev) => [fromRow(data as TodoRow), ...prev]);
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

  async function editTask(id: string, text: string) {
    const supabase = createSupabaseBrowserClient();
    const { error } = await supabase
      .from("todos")
      .update({ title: text })
      .eq("id", id);
    if (!error)
      setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, text } : t)));
  }

  // Loading + loaded states both live inside a single white "card".
  if (loading)
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center text-sm text-slate-400 shadow-sm">
        Loading your tasks…
      </div>
    );

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
      <div className="flex flex-col gap-5">
        <TodoForm onAdd={addTask} />
        {/* A thin divider separates "add" from "list". */}
        <div className="h-px bg-slate-100" />
        <TodoList tasks={tasks} onToggle={toggleTask} onDelete={deleteTask} onEdit={editTask} />
      </div>
    </div>
  );
}
