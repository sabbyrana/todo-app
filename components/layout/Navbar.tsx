"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";
import Logo from "@/components/ui/Logo";
import Avatar from "@/components/ui/Avatar";
import LogoutButton from "@/components/auth/LogoutButton";
import ThemeToggle from "@/components/theme/ThemeToggle";

// Navbar is a CLIENT component: it reads the current session in the browser
// and shows either a "Log in" link or the user's avatar + email + actions.
export default function Navbar() {
  const [email, setEmail] = useState<string | null>(null);

  useEffect(() => {
    const supabase = createSupabaseBrowserClient();
    supabase.auth.getUser().then(({ data }) => {
      setEmail(data.user?.email ?? null);
    });
  }, []);

  return (
    // Sticky + frosted glass; 72px tall; subtle bottom border. The blur layer
    // sits above content (z-50) so it stays legible as tasks scroll under it.
    // `bg-surface/70` flips automatically between light and dark themes.
    <header className="sticky top-0 z-50 border-b border-line/70 bg-surface/70 backdrop-blur-xl">
      <div className="mx-auto flex h-[72px] max-w-container items-center justify-between px-5 sm:px-8">
        <Link
          href="/"
          className="flex items-center gap-2.5 rounded-xl outline-none transition-opacity hover:opacity-80"
        >
          <Logo size={36} />
          <span className="text-[17px] font-extrabold tracking-tight text-ink">Tasks</span>
        </Link>

        <div className="flex items-center gap-2 sm:gap-3">
          {email ? (
            <>
              {/* Desktop: avatar + email together. */}
              <div className="hidden items-center gap-2.5 rounded-full border border-line bg-surface py-1 pl-1 pr-3.5 shadow-sm sm:flex">
                <Avatar email={email} size={32} />
                <span className="max-w-[200px] truncate text-sm font-medium text-ink-500">
                  {email}
                </span>
              </div>
              {/* Mobile: avatar only (email is hidden to save space). */}
              <div className="sm:hidden">
                <Avatar email={email} size={34} />
              </div>

              {/* Theme switcher — respects system preference on first visit and
                  persists the user's choice afterwards. */}
              <ThemeToggle />

              <LogoutButton />
            </>
          ) : (
            <Link
              href="/login"
              className="flex h-11 items-center rounded-field border border-line bg-surface px-4 text-sm font-semibold text-ink shadow-sm transition-colors hover:bg-muted outline-none"
            >
              Log in
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
