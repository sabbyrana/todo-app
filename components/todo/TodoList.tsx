import type { Task, Priority } from "@/lib/types";
import TodoItem from "./TodoItem";

interface TodoListProps {
  tasks: Task[];
  now: Date;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onEdit: (id: string, text: string, dueDate: string | null, priority: Priority) => void;
}

export default function TodoList({
  tasks,
  now,
  onToggle,
  onDelete,
  onEdit,
}: TodoListProps) {
  // A dashed, two-line empty state feels intentional rather than broken.
  if (tasks.length === 0) {
    return (
      <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50/50 px-6 py-10 text-center">
        <p className="text-sm font-medium text-slate-500">No tasks yet</p>
        <p className="mt-1 text-sm text-slate-400">Add your first task above to get started.</p>
      </div>
    );
  }

  return (
    <ul className="flex flex-col gap-2.5">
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
    </ul>
  );
}
