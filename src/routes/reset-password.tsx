import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { Loader2 } from "lucide-react";
import { toast } from "sonner";
import { Aurora } from "@/components/Aurora";
import { supabase } from "@/lib/supabase";

export const Route = createFileRoute("/reset-password")({
  head: () => ({
    meta: [
      { title: "Set a new password — NIVIROBE" },
      { name: "description", content: "Choose a new password for your NIVIROBE wardrobe account." },
      { property: "og:title", content: "Set a new password — NIVIROBE" },
      { property: "og:description", content: "Securely update your NIVIROBE account password." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ResetPassword,
});

function ResetPassword() {
  const navigate = useNavigate();
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    const { error } = await supabase.auth.updateUser({ password });
    setBusy(false);
    if (error) {
      toast.error(error.message);
      return;
    }
    toast.success("Password updated");
    navigate({ to: "/dashboard" });
  }

  return (
    <div className="relative flex min-h-screen items-center justify-center p-5">
      <Aurora />
      <form onSubmit={submit} className="glass w-full max-w-md rounded-4xl p-7">
        <h1 className="font-display text-2xl font-semibold">Set a new password</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Pick something you haven&apos;t used before.
        </p>
        <label className="glass mt-6 block rounded-2xl px-4 py-3">
          <span className="mb-1 block text-[11px] uppercase tracking-wide text-muted-foreground">
            New password
          </span>
          <input
            type="password"
            required
            minLength={6}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full bg-transparent text-sm outline-none"
          />
        </label>
        <button
          type="submit"
          disabled={busy}
          className="cta mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold text-primary-foreground disabled:opacity-60"
        >
          {busy && <Loader2 className="size-4 animate-spin" />} Update password
        </button>
      </form>
    </div>
  );
}
