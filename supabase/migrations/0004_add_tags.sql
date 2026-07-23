-- ============================================================================
-- Migration: add a `tags` column to the `todos` table
-- Stored as a PostgreSQL text[] array so a task can have multiple tags.
-- Nullable with default '{}' (empty array) keeps backward compatibility.
-- ============================================================================

alter table public.todos
  add column if not exists tags text[] not null default '{}';

-- Optional: GIN index makes `@>` (contains) and `&&` (overlaps) queries fast
-- when filtering by tag. Helpful once you have thousands of rows.
create index if not exists todos_tags_gin_idx on public.todos using gin (tags);

-- No RLS changes needed: tags live on the same row, so existing user_id policies apply.