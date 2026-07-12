import { createBrowserClient } from "@supabase/ssr";

// We construct the browser client INSIDE a function (not at module load).
// If we created it at the top level, Next.js would run that code while
// prerendering pages at BUILD time — before any env vars exist — and the
// build would crash. Building it on demand means it only runs in the
// browser at runtime, where the env vars are present.
export function createSupabaseBrowserClient() {
  return createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
  );
}
