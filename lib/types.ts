// Shared TypeScript types for the whole app live in `lib`
// (non-UI logic, config, and types). Centralizing them here means
// any component can import the SAME definition of a "Task", so the
// shape of our data stays consistent everywhere.

export interface Task {
  id: string; // unique identifier
  text: string; // what the task says
  done: boolean; // completed or not (we'll use this later)
  dueDate: string | null; // ISO timestamp (timestamptz) or null when unset
  createdAt: string; // ISO timestamp (timestamptz) of when the task was added
}
