"use client";

import { startTransition, useActionState, useEffect, type ReactNode } from "react";
import { Button } from "@animate-ui/react/primitives/buttons/button";
import { toast } from "sonner";

export function AdminForm({ action, label, children }: {
  action: (previous: string, form: FormData) => Promise<string>;
  label: string;
  children: ReactNode;
}) {
  const [error, submit, pending] = useActionState(action, "");

  useEffect(() => {
    if (error && !pending) toast.error(error);
  }, [error, pending]);

  return (
    <form className="admin-form" action={submit} onSubmit={(event) => {
      event.preventDefault();
      if (pending) return;
      const data = new FormData(event.currentTarget);
      startTransition(() => submit(data));
    }}>
      {children}
      {error && <p className="admin-error">{error}</p>}
      <Button className="button primary-button" type="submit" disabled={pending}>
        {pending ? "Please wait…" : label}
      </Button>
    </form>
  );
}
