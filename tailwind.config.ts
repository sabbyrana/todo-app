import type { Config } from "tailwindcss";

const config: Config = {
  // Theme is driven by a `.dark` class on <html> (toggled by the theme
  // switcher and seeded from the OS preference by an inline script). This must
  // be "class" (not the default "media") so every `dark:` utility lines up
  // with the class — not the raw OS setting.
  darkMode: "class",
  // `content` tells Tailwind which files to scan for class names.
  // If a file isn't listed here, its classes won't be generated.
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Design-system tokens. Every value is an `R G B` channel triple so we
        // can apply Tailwind's opacity modifiers (e.g. `bg-surface/70`) and so a
        // single `:root` / `.dark` variable swap drives the whole theme. See
        // globals.css for the light + dark variable definitions.
        canvas: "rgb(var(--c-canvas) / <alpha-value>)", // app background
        surface: "rgb(var(--c-surface) / <alpha-value>)", // cards / inputs
        line: "rgb(var(--c-line) / <alpha-value>)", // borders
        ink: {
          DEFAULT: "rgb(var(--c-ink) / <alpha-value>)", // primary text / dark actions
          600: "rgb(var(--c-ink-600) / <alpha-value>)",
          500: "rgb(var(--c-ink-500) / <alpha-value>)",
          400: "rgb(var(--c-ink-400) / <alpha-value>)", // secondary text
          300: "rgb(var(--c-ink-300) / <alpha-value>)", // tertiary / decorative
        },
        danger: "rgb(var(--c-danger) / <alpha-value>)",
        success: "rgb(var(--c-success) / <alpha-value>)",
        warning: "rgb(var(--c-warning) / <alpha-value>)",
        // Priority palette
        low: "rgb(var(--c-low) / <alpha-value>)",
        medium: "rgb(var(--c-medium) / <alpha-value>)",
        high: "rgb(var(--c-high) / <alpha-value>)",
        // Focus ring accent (soft blue glow)
        focus: "rgb(var(--c-focus) / <alpha-value>)",
        // Neutral fill used for hovers / subtle wells (replaces slate-50/100).
        muted: "rgb(var(--c-muted) / <alpha-value>)",
        // Solid action color. In light it's the dark "ink" chip; in dark it
        // inverts to a light chip so white/dark text stays legible either way.
        primary: "rgb(var(--c-primary) / <alpha-value>)",
        "on-primary": "rgb(var(--c-on-primary) / <alpha-value>)",
        // Status tints (overdue / due-today / success) — soft bg + strong text.
        "danger-soft": "rgb(var(--c-danger-soft) / <alpha-value>)",
        "danger-strong": "rgb(var(--c-danger-strong) / <alpha-value>)",
        "warning-soft": "rgb(var(--c-warning-soft) / <alpha-value>)",
        "warning-strong": "rgb(var(--c-warning-strong) / <alpha-value>)",
        "success-soft": "rgb(var(--c-success-soft) / <alpha-value>)",
        "success-strong": "rgb(var(--c-success-strong) / <alpha-value>)",
      },
      fontFamily: {
        sans: [
          "var(--font-inter)",
          "Inter",
          "ui-sans-serif",
          "system-ui",
          "-apple-system",
          "Segoe UI",
          "Roboto",
          "Helvetica Neue",
          "Arial",
          "sans-serif",
        ],
      },
      fontSize: {
        // Hero / section heading scale (px values for precision).
        hero: ["48px", { lineHeight: "1.05", letterSpacing: "-0.02em", fontWeight: "700" }],
        "hero-md": ["40px", { lineHeight: "1.08", letterSpacing: "-0.02em", fontWeight: "700" }],
        "hero-sm": ["32px", { lineHeight: "1.1", letterSpacing: "-0.01em", fontWeight: "700" }],
        subtitle: ["18px", { lineHeight: "1.6", fontWeight: "400" }],
      },
      borderRadius: {
        // Design-system radii.
        card: "20px",
        field: "14px",
      },
      boxShadow: {
        // Soft, never harsh.
        sm: "0 1px 2px rgba(15, 23, 42, 0.04), 0 1px 3px rgba(15, 23, 42, 0.06)",
        md: "0 4px 6px -1px rgba(15, 23, 42, 0.05), 0 2px 4px -2px rgba(15, 23, 42, 0.05)",
        lg: "0 12px 24px -8px rgba(15, 23, 42, 0.10), 0 4px 8px -4px rgba(15, 23, 42, 0.06)",
        glow: "0 0 0 4px rgba(59, 130, 246, 0.12)",
        "glow-sm": "0 0 0 3px rgba(59, 130, 246, 0.12)",
      },
      maxWidth: {
        container: "960px",
        auth: "420px",
      },
      keyframes: {
        "fade-in": {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(8px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "scale-in": {
          "0%": { opacity: "0", transform: "scale(0.96)" },
          "100%": { opacity: "1", transform: "scale(1)" },
        },
        "pop-in": {
          "0%": { opacity: "0", transform: "scale(0.8)" },
          "60%": { opacity: "1", transform: "scale(1.04)" },
          "100%": { transform: "scale(1)" },
        },
        "slide-in-right": {
          "0%": { opacity: "0", transform: "translateX(16px)" },
          "100%": { opacity: "1", transform: "translateX(0)" },
        },
        "bounce-x": {
          "0%, 100%": { transform: "translateX(0)" },
          "50%": { transform: "translateX(4px)" },
        },
        "pulse-ring": {
          "0%": { transform: "scale(0.9)", opacity: "0.7" },
          "70%, 100%": { transform: "scale(1.6)", opacity: "0" },
        },
        shimmer: {
          "100%": { transform: "translateX(100%)" },
        },
      },
      animation: {
        "fade-in": "fade-in 0.2s ease-out both",
        "fade-up": "fade-up 0.25s ease-out both",
        "scale-in": "scale-in 0.2s ease-out both",
        "pop-in": "pop-in 0.25s ease-out both",
        "slide-in-right": "slide-in-right 0.25s ease-out both",
        "bounce-x": "bounce-x 1s ease-in-out infinite",
        "pulse-ring": "pulse-ring 1.6s cubic-bezier(0.4, 0, 0.6, 1) infinite",
      },
      transitionTimingFunction: {
        out: "cubic-bezier(0.16, 1, 0.3, 1)",
      },
    },
  },
  plugins: [],
};

export default config;
