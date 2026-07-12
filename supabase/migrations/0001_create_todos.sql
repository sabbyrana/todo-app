-- ============================================================================
-- Migration: create the `todos` table
-- A "migration" is a versioned SQL file. Running it once builds the database
-- schema. Because it lives in git, anyone (and any environment) can rebuild
-- the same database structure reproducibly.
-- ============================================================================

-- Create the table. `public` is the default schema Supabase uses.
create table if not exists public.todos (
  -- Unique ID for each task. uuid + a built-in Postgres function to generate
  -- it means we never invent IDs in app code, and IDs are unguessable.
  id uuid primary key default gen_random_uuid(),

  -- Which user owns this task. References Supabase's built-in auth table so a
  -- task can NEVER exist for a user that doesn't, and deleting a user removes
  -- their tasks automatically (on delete cascade).
  user_id uuid not null references auth.users (id) on delete cascade,

  -- The task text the user typed. `not null` + a length check guarantees we
  -- never store an empty task.
  title text not null check (char_length(title) > 0),

  -- The "done" flag (drives the Complete / Undo button). Defaults to false.
  is_complete boolean not null default false,

  -- When the row was created (used to sort newest-first and for auditing).
  created_at timestamptz not null default now(),

  -- When the row was last changed. Maintained automatically by the trigger
  -- defined further down.
  updated_at timestamptz not null default now()
);

-- Index on user_id: every query we run is "give me THIS user's tasks", so this
-- makes those lookups fast even with thousands of rows.
create index if not exists todos_user_id_idx on public.todos (user_id);

-- ============================================================================
-- Row Level Security (RLS)
-- The anon key is PUBLIC (it ships to the browser). Without RLS, anyone could
-- read/write every row. RLS enforces "you only touch YOUR rows" at the
-- DATABASE level — not just in our app code. `auth.uid()` returns the current
-- logged-in user's id.
-- ============================================================================
alter table public.todos enable row level security;

-- SELECT: a user can read only rows where user_id matches their own id.
create policy "Users can view their own todos"
  on public.todos
  for select
  using (auth.uid() = user_id);

-- INSERT: a user can only create rows belonging to themselves.
create policy "Users can insert their own todos"
  on public.todos
  for insert
  with check (auth.uid() = user_id);

-- UPDATE: a user can change only their own rows, and only set user_id to
-- themselves (so they can't hijack someone else's task).
create policy "Users can update their own todos"
  on public.todos
  for update
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

-- DELETE: a user can delete only their own rows.
create policy "Users can delete their own todos"
  on public.todos
  for delete
  using (auth.uid() = user_id);

-- ============================================================================
-- Trigger: keep `updated_at` fresh
-- Whenever a row is updated, set updated_at to "now()" automatically so we
-- never forget to do it in app code.
-- ============================================================================
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger handle_updated_at
  before update on public.todos
  for each row
  execute function public.set_updated_at();

-- ============================================================================
-- Auto-assign ownership
-- When a task is inserted we set user_id to the logged-in user on the
-- SERVER. The client never sends user_id, so it can't fake ownership of
-- someone else's task. This also satisfies RLS's insert check below.
-- ============================================================================
create or replace function public.set_todo_user()
returns trigger
language plpgsql
as $$
begin
  new.user_id = auth.uid();
  return new;
end;
$$;

create trigger handle_new_todo
  before insert on public.todos
  for each row
  execute function public.set_todo_user();
