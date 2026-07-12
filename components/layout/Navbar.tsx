"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";
import LogoutButton from "@/components/auth/LogoutButton";

// Navbar is a CLIENT component: it reads the current session in the
// browser and shows either a "Login" link or the user's email + Logout.
export default function Navbar() {
  const [email, setEmail] = useState<string | null>(null);

  useEffect(() => {
    const supabase = createSupabaseBrowserClient();
    supabase.auth.getUser().then(({ data }) => {
      setEmail(data.user?.email ?? null);
    });
  }, []);

  return (
    // sticky + frosted glass (bg-white/80 + backdrop-blur) is the modern
    // "navbar stays put and subtly blurs content behind it" look.
    <nav className="sticky top-0 z-10 border-b border-slate-200 bg-white/80 backdrop-blur">
      <div className="mx-auto flex max-w-3xl items-center justify-between px-4 py-3">
        <Link href="/" className="flex items-center gap-2 text-lg font-bold tracking-tight text-slate-900">
          {/* Brand mark: a small accent chip gives the app identity. */}
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-slate-900 text-sm text-white">
            ✓
          </span>
          My To-Do App
        </Link>

        <div className="flex items-center gap-3 text-sm">
          {email ? (
            <>
              {/* Hide the email on very small screens to avoid crowding. */}
              <span className="hidden text-slate-500 sm:inline">{email}</span>
              <LogoutButton />
            </>
          ) : (
            <Link
              href="/login"
              className="rounded-lg px-3 py-1.5 font-medium text-slate-700 transition-colors hover:bg-slate-100"
            >
              Login
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
}
