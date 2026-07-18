"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";
import Button from "@/components/ui/Button";
import TextField from "@/components/ui/TextField";
import { MailIcon, LockIcon, AlertIcon, CheckCircleIcon } from "@/components/ui/icons";

// AuthForm is a CLIENT component: it talks to Supabase directly in the
// browser, shows inline errors, and navigates after success.
export default function AuthForm() {
  const router = useRouter();
  const [mode, setMode] = useState<"login" | "signup">("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [info, setInfo] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setInfo(null);
    setLoading(true);
    const supabase = createSupabaseBrowserClient();
    try {
      if (mode === "login") {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) {
          setError(error.message);
          return;
        }
        router.push("/");
        router.refresh();
      } else {
        const { error } = await supabase.auth.signUp({ email, password });
        if (error) {
          setError(error.message);
          return;
        }
        setInfo("Account created! Check your email to confirm, then log in.");
      }
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex w-full flex-col gap-5">
      {/* Segmented control with an animated "pill" that slides between the
          two options via Framer Motion's shared layout animation. */}
      <div className="relative flex gap-1 rounded-[12px] bg-muted p-1">
        {(["login", "signup"] as const).map((m) => {
          const active = mode === m;
          return (
            <button
              key={m}
              type="button"
              onClick={() => setMode(m)}
              className={`relative z-10 flex-1 rounded-[10px] px-3 py-2 text-sm font-semibold outline-none transition-colors duration-200 ${
                active ? "text-on-primary" : "text-ink-400 hover:text-ink-600"
              }`}
            >
              {active && (
                <motion.span
                  layoutId="seg-pill"
                  className="absolute inset-0 -z-10 rounded-[10px] bg-primary shadow-sm"
                  transition={{ type: "spring", stiffness: 400, damping: 32 }}
                />
              )}
              {m === "login" ? "Log in" : "Sign up"}
            </button>
          );
        })}
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="email" className="text-sm font-medium text-ink-600">
          Email
        </label>
        <TextField
          id="email"
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@example.com"
          iconLeft={<MailIcon className="h-[18px] w-[18px]" />}
          autoComplete="email"
        />
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="password" className="text-sm font-medium text-ink-600">
          Password
        </label>
        <TextField
          id="password"
          type="password"
          required
          minLength={6}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="At least 6 characters"
          iconLeft={<LockIcon className="h-[18px] w-[18px]" />}
          autoComplete={mode === "login" ? "current-password" : "new-password"}
        />
      </div>

      {error && (
        <div className="flex items-start gap-2 rounded-[12px] bg-danger-soft px-3.5 py-2.5 text-sm text-danger-strong">
          <AlertIcon className="mt-0.5 h-4 w-4 flex-none" />
          <span>{error}</span>
        </div>
      )}
      {info && (
        <div className="flex items-start gap-2 rounded-[12px] bg-success-soft px-3.5 py-2.5 text-sm text-success-strong">
          <CheckCircleIcon className="mt-0.5 h-4 w-4 flex-none" />
          <span>{info}</span>
        </div>
      )}

      <Button
        type="submit"
        fullWidth
        size="lg"
        loading={loading}
        className="mt-1"
      >
        {loading ? "Please wait…" : mode === "login" ? "Log in" : "Create account"}
      </Button>
    </form>
  );
}
