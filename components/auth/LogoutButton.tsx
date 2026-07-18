"use client";

import { createSupabaseBrowserClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";
import Button from "@/components/ui/Button";
import { LogoutIcon } from "@/components/ui/icons";

export default function LogoutButton() {
  const router = useRouter();

  async function handleLogout() {
    const supabase = createSupabaseBrowserClient();
    await supabase.auth.signOut();
    router.push("/login");
    router.refresh();
  }

  return (
    <Button
      variant="secondary"
      size="sm"
      onClick={handleLogout}
      aria-label="Log out"
      iconLeft={<LogoutIcon className="h-4 w-4" />}
    >
      <span className="hidden sm:inline">Log out</span>
    </Button>
  );
}
