// Derived dashboard metrics. These are NEVER stored — they're computed on the
// fly from the task list every time it (or "now") changes, so the dashboard
// and the task list can never disagree. Keeping the math here (not in a
// component) means it's pure, testable, and memoizable in one place.
import type { Task } from "./types";
import { getDueStatus } from "./datetime";

export interface TaskStats {
  pending: number; // incomplete tasks
  completed: number; // completed tasks
  dueToday: number; // due date is today and not completed
  overdue: number; // due date before today and not completed
  total: number; // every task
  percent: number; // completion % (0–100), 0 when there are no tasks
}

export function computeTaskStats(tasks: Task[], now: Date): TaskStats {
  let pending = 0;
  let completed = 0;
  let dueToday = 0;
  let overdue = 0;

  for (const task of tasks) {
    if (task.done) {
      completed += 1;
    } else {
      pending += 1;
      const status = getDueStatus(task.dueDate, now);
      if (status === "today") dueToday += 1;
      else if (status === "overdue") overdue += 1;
    }
  }

  const total = tasks.length;
  const percent = total === 0 ? 0 : Math.round((completed / total) * 100);

  return { pending, completed, dueToday, overdue, total, percent };
}
