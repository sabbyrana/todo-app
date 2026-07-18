import { redirect } from "next/navigation";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import AuthForm from "@/components/auth/AuthForm";
import Logo from "@/components/ui/Logo";
import { SparklesIcon } from "@/components/ui/icons";

// Auth pages read cookies, so they run per-request (not statically
// prerendered).
export const dynamic = "force-dynamic";

export default async function LoginPage() {
  const supabase = await createSupabaseServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (user) redirect("/"); // already logged in → go to the app

  return (
    // Center the card; fill the viewport minus the navbar. A soft gradient
    // mesh gives the canvas some life without breaking the calm aesthetic.
    <main className="hero-gradient flex min-h-[calc(100vh-72px)] flex-col items-center justify-center px-5 py-12">
      <div className="w-full max-w-auth animate-scale-in">
        <div className="rounded-card border border-line bg-surface p-8 shadow-lg sm:p-10">
          <div className="mb-8 flex flex-col items-center text-center">
            <div className="relative mb-4">
              <Logo size={52} />
              <span className="absolute -right-1.5 -top-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-warning text-ink shadow-sm">
                <SparklesIcon className="h-3 w-3" strokeWidth={2.5} />
              </span>
            </div>
            <h1 className="text-2xl font-extrabold tracking-tight text-ink">Welcome back</h1>
            <p className="mt-1.5 text-sm text-ink-400">
              Sign in to your account to manage your tasks.
            </p>
          </div>
          <AuthForm />
        </div>

        <p className="mt-6 text-center text-xs text-ink-400">
          By continuing you agree to keep your tasks wonderfully organized.
        </p>
      </div>
    </main>
  );
}
