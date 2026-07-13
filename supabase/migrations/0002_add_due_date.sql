-- ============================================================================
-- Migration: add an optional `due_date` to the `todos` table
-- This is a SEPARATE migration from 0001 so the original schema stays
-- untouched and fully reproducible. `due_date` is nullable, so every
-- EXISTING row keeps working unchanged (backward compatible) — it simply
-- has no due date until the user sets one.
-- ============================================================================

-- `timestamptz` stores an absolute point in time WITH timezone info, so the
-- same instant renders correctly for users in any timezone.
alter table public.todos
  add column if not exists due_date timestamptz;

-- No RLS changes are needed: the existing policies key off `user_id`, and
-- `due_date` lives on the very same row, so read/write access is unchanged.
