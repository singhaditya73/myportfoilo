"use client";

import { EyeIcon, EyeOffIcon, Loader2Icon, LockIcon } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";

export function BlogPasswordGate() {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!password) return;

    setIsLoading(true);
    try {
      const res = await fetch("/api/blog/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });

      const data = await res.json();
      if (!res.ok) {
        toast.error(data.error || "Incorrect password");
        return;
      }

      toast.success("Unlocked blog studio");
      router.refresh();
    } catch {
      toast.error("Failed to verify password");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex min-h-[340px] items-center justify-center p-4 sm:p-8">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-sm space-y-4 rounded-2xl border border-white/15 bg-zinc-950/85 p-6 shadow-2xl"
      >
        <div className="flex items-center gap-3">
          <div className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/10 text-amber-300">
            <LockIcon className="size-5" />
          </div>
          <div>
            <h2 className="font-heading text-lg font-semibold text-white">
              Author Access Required
            </h2>
            <p className="text-xs text-zinc-400">
              Enter your password to write and publish posts.
            </p>
          </div>
        </div>

        <div className="relative">
          <input
            type={showPassword ? "text" : "password"}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter password..."
            autoFocus
            className="w-full rounded-lg border border-white/15 bg-zinc-900/90 py-2.5 pr-10 pl-3 text-sm text-white outline-none focus:border-ring"
          />
          <button
            type="button"
            onClick={() => setShowPassword((v) => !v)}
            aria-label={showPassword ? "Hide password" : "Show password"}
            className="absolute top-1/2 right-2.5 -translate-y-1/2 p-1 text-zinc-400 hover:text-white"
          >
            {showPassword ? (
              <EyeOffIcon className="size-4" />
            ) : (
              <EyeIcon className="size-4" />
            )}
          </button>
        </div>

        <Button type="submit" className="w-full" disabled={isLoading}>
          {isLoading ? (
            <Loader2Icon className="size-4 animate-spin" />
          ) : (
            <LockIcon className="size-4" />
          )}
          <span>{isLoading ? "Verifying..." : "Unlock Studio"}</span>
        </Button>
      </form>
    </div>
  );
}
