"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { SunIcon, MoonIcon } from "@/components/ui/icons";

const STORAGE_KEY = "theme";

type Theme = "light" | "dark";

// Reads the *current* theme from the <html> class that the no-FOUC script in
// the layout set before paint. We never infer it from React state alone, which
// keeps the toggle in sync with the persisted/system value after navigation.
function currentTheme(): Theme {
  if (typeof document === "undefined") return "light";
  return document.documentElement.classList.contains("dark") ? "dark" : "light";
}

// Premium theme switcher: a single icon button that flips between sun and moon
// with a soft scale/rotate transition. The choice is persisted to
// localStorage; if nothing is stored we fall back to the OS preference (set by
// the inline script in layout.tsx), so first load respects the system.
export default function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>("light");

  // Sync from the DOM after mount (avoids a hydration mismatch, since the
  // inline script may have already added `.dark` before React hydrated).
  useEffect(() => setTheme(currentTheme()), []);

  function toggle() {
    const next: Theme = theme === "dark" ? "light" : "dark";
    setTheme(next);
    const root = document.documentElement;
    root.classList.toggle("dark", next === "dark");
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      /* storage unavailable (private mode) — theme still applies for the session */
    }
  }

  const isDark = theme === "dark";

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
      aria-pressed={isDark}
      title={isDark ? "Light mode" : "Dark mode"}
      className="flex h-11 w-11 items-center justify-center rounded-full text-ink-400 outline-none transition-colors hover:bg-muted hover:text-ink-600"
    >
      <motion.span
        key={theme}
        initial={{ rotate: -30, opacity: 0, scale: 0.8 }}
        animate={{ rotate: 0, opacity: 1, scale: 1 }}
        transition={{ type: "spring", stiffness: 400, damping: 26 }}
        className="flex"
      >
        {isDark ? (
          <MoonIcon className="h-5 w-5" />
        ) : (
          <SunIcon className="h-5 w-5" />
        )}
      </motion.span>
    </button>
  );
}
