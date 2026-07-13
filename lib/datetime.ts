// All date/time logic lives here so the UI never has to reason about
// timezone math or formatting. The DB column is `timestamptz` (an absolute
// instant); in the browser we always work in the user's LOCAL timezone.
//
// Storage format: an ISO-8601 string (e.g. "2026-07-15T15:30:00.000Z").
// Picker format:  a local YYYY-MM-DD date + a local HH:MM (24h) time.

export type DueStatus = "overdue" | "today" | "upcoming" | "none";

function pad(n: number): string {
  return String(n).padStart(2, "0");
}

// Combine a local YYYY-MM-DD date and HH:MM time into an ISO string for
// storage. Returns null when no date is chosen (the due date is optional).
export function combineDateTime(date: string, time: string): string | null {
  if (!date) return null;
  // `new Date("YYYY-MM-DDTHH:MM")` parses as LOCAL time. With no time we
  // default to midnight local. `.toISOString()` converts to UTC for storage.
  const d = new Date(`${date}T${time || "00:00"}`);
  // Guard against a malformed input producing an Invalid Date.
  if (isNaN(d.getTime())) return null;
  return d.toISOString();
}

// Reverse of combineDateTime: pull the LOCAL date/time back out of an ISO
// string so the native pickers can be pre-filled when editing.
export function splitDateTime(iso: string | null): { date: string; time: string } {
  if (!iso) return { date: "", time: "" };
  const d = new Date(iso);
  return {
    date: `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`,
    time: `${pad(d.getHours())}:${pad(d.getMinutes())}`,
  };
}

// Format an ISO string into the two display lines the UI wants:
//   📅 Jul 15, 2026
//   🕒 3:30 PM
// Returns null when there is no due date (so the UI can render nothing).
export function formatDueDate(iso: string | null): { date: string; time: string } | null {
  if (!iso) return null;
  const d = new Date(iso);
  const date = d.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
  const time = d.toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
  });
  return { date, time };
}

// Classify a due date relative to "now":
//   overdue  — the due DATE is in the past (any time before today)
//   today    — the due DATE is today (regardless of the clock time)
//   upcoming — the due DATE is in the future
//   none     — no due date set
// Date-based (not clock-based) so a task due "today" doesn't flip between
// "today" and "overdue" as the day goes by.
export function getDueStatus(iso: string | null, now: Date = new Date()): DueStatus {
  if (!iso) return "none";
  const due = new Date(iso);
  const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const startOfDue = new Date(due.getFullYear(), due.getMonth(), due.getDate());
  if (startOfDue.getTime() < startOfToday.getTime()) return "overdue";
  if (startOfDue.getTime() === startOfToday.getTime()) return "today";
  return "upcoming";
}
