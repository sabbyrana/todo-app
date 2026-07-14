-- ============================================================================
-- Migration: add a `priority` column to the `todos` table
-- Kept as its own migration so 0001/0002 stay untouched and reproducible.
-- `priority` is NOT NULL with a DEFAULT of 'Medium', so every EXISTING row is
-- backfilled to 'Medium' automatically (backward compatible), and new rows
-- always carry a valid priority even if the client never sends one.
-- ============================================================================

-- Only these three values are allowed; the CHECK enforces it at the DATABASE
-- level so bad data can never be written, regardless of what the app sends.
alter table public.todos
  add column if not exists priority text not null default 'Medium'
  check (priority in ('High', 'Medium', 'Low'));

-- No RLS changes needed: priority lives on the very same row as the existing
-- columns, so read/write access (already scoped to user_id) is unchanged.

-- Index to keep "sort by priority" fast even with thousands of rows.
create index if not exists todos_priority_idx on public.todos (priority);
