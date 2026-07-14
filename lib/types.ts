// Shared TypeScript types for the whole app live in `lib`
// (non-UI logic, config, and types). Centralizing them here means
// any component can import the SAME definition of a "Task", so the
// shape of our data stays consistent everywhere.

// The three allowed priority levels. The migration enforces the same set at
// the database level, so this union and the SQL CHECK are the two ends of one
// rule — keep them in sync if it ever changes.
export type Priority = "High" | "Medium" | "Low";

export const PRIORITY_OPTIONS: Priority[] = ["High", "Medium", "Low"];

// The colored badge shown for each level (emoji + label). Shared by the form
// dropdown and the task list so they always read identically.
export const PRIORITY_BADGE: Record<Priority, string> = {
  High: "🔴 High",
  Medium: "🟡 Medium",
  Low: "🟢 Low",
};

// Sort weight: lower number = shown first. Drives the list ordering so tasks
// appear High → Medium → Low.
export const PRIORITY_ORDER: Record<Priority, number> = {
  High: 0,
  Medium: 1,
  Low: 2,
};

export interface Task {
  id: string; // unique identifier
  text: string; // what the task says
  done: boolean; // completed or not (we'll use this later)
  dueDate: string | null; // ISO timestamp (timestamptz) or null when unset
  priority: Priority; // High | Medium | Low (defaults to Medium)
  createdAt: string; // ISO timestamp (timestamptz) of when the task was added
}
