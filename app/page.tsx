import { redirect } from "next/navigation";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import TodoApp from "@/components/todo/TodoApp";

// Protected home page. Runs per-request because it checks the user.
export const dynamic = "force-dynamic";

export default async function Home() {
  const supabase = await createSupabaseServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect("/login"); // not logged in → go log in

  return (
    // max-w-2xl is a comfortable reading width (narrower than the navbar).
    <main className="mx-auto max-w-2xl px-4 py-10">
      <header className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">My To-Do App</h1>
        <p className="mt-1 text-slate-500">Stay organized — your tasks follow you to every device.</p>
      </header>
      <TodoApp />
    </main>
  );
}
