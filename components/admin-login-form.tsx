"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { createAuthClient } from "better-auth/react";
import { Button } from "@animate-ui/react/primitives/buttons/button";
import { toast } from "sonner";

const authClient = createAuthClient();

export function AdminLoginForm({ configured }: { configured: boolean }) {
  const router = useRouter();
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!configured || pending) return;
    const data = new FormData(event.currentTarget);
    setPending(true);
    setError("");
    try {
      const result = await authClient.signIn.email({
        email: String(data.get("email") ?? "").trim(),
        password: String(data.get("password") ?? ""),
      });
      if (!result.error) {
        toast.success("Signed in successfully.");
        router.replace("/dashboard");
        return;
      }
      const message = result.error.status === 429 ? "Too many attempts. Try again in a minute." : "Incorrect email or password.";
      setError(message);
      toast.error(message);
    } catch {
      const message = "Sign in is unavailable. Try again.";
      setError(message);
      toast.error(message);
    }
    setPending(false);
  }

  return (
    <form className="admin-form" method="post" onSubmit={submit}>
      <label>Email<input name="email" type="email" autoComplete="username" maxLength={254} required disabled={!configured} /></label>
      <label>Password<input name="password" type="password" autoComplete="current-password" maxLength={128} required disabled={!configured} /></label>
      {!configured && <p className="muted">Admin access has not been configured.</p>}
      {error && <p className="admin-error" role="alert">{error}</p>}
      <Button className="button primary-button" type="submit" disabled={!configured || pending}>
        {pending ? "Signing in…" : "Sign in"}
      </Button>
    </form>
  );
}
