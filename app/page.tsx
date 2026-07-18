import { redirect } from "next/navigation";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import TodoApp from "@/components/todo/TodoApp";
import { SparklesIcon } from "@/components/ui/icons";

// Protected home page. Runs per-request because it checks the user.
export const dynamic = "force-dynamic";

export default async function Home() {
  const supabase = await createSupabaseServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect("/login"); // not logged in → go log in

  return (
    // Centered, max 960px. Top spacing 80px. A soft gradient mesh behind the
    // hero adds depth without distracting from the tasks.
    <main className="hero-gradient min-h-[calc(100vh-72px)]">
      <div className="mx-auto max-w-container px-5 pb-16 pt-16 sm:px-7 sm:pt-20 lg:px-10">
        <header className="mb-8 animate-fade-up">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3 py-1 text-xs font-semibold text-ink-400 shadow-sm">
            <SparklesIcon className="h-3.5 w-3.5 text-warning" />
            Your workspace
          </div>
          <h1 className="text-hero-sm font-extrabold tracking-tight text-ink sm:text-hero-md lg:text-hero">
            My Tasks
          </h1>
          <p className="mt-3 max-w-xl text-subtitle text-ink-400">
            Organize your day with priorities, reminders and deadlines.
          </p>
        </header>

        <TodoApp />
      </div>
    </main>
  );
}
