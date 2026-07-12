import { createServerClient, type CookieOptions } from "@supabase/ssr";
import { cookies } from "next/headers";

// Server Supabase client — runs on the SERVER (Server Components, Route
// Handlers, Server Actions). It reads/writes the auth session from cookies
// so a logged-in user stays logged in as they navigate.
//
// NEVER call this from a Client Component, and NEVER put the service-role
// key here where browser code could reach it.
export async function createSupabaseServerClient() {
  const cookieStore = await cookies();

  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        // Hand the current request's cookies to Supabase.
        getAll() {
          return cookieStore.getAll();
        },
        // When Supabase refreshes the session it asks us to save new cookies.
        setAll(cookiesToSet: { name: string; value: string; options: CookieOptions }[]) {
          try {
            cookiesToSet.forEach(({ name, value, options }) =>
              cookieStore.set(name, value, options),
            );
          } catch {
            // Called from a Server Component where cookies are read-only.
            // Safe to ignore IF you refresh sessions in middleware (added later).
          }
        },
      },
    },
  );
}
