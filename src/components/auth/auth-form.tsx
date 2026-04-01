"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AuthInput, authSchema } from "@/lib/validations/auth";
import { signInAction, signUpAction } from "@/lib/actions/auth";
import { DISCLAIMER } from "@/lib/constants";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Alert } from "@/components/ui/alert";

export function AuthForm() {
  const router = useRouter();
  const [mode, setMode] = useState<"sign-in" | "sign-up">("sign-in");
  const [isPending, startTransition] = useTransition();
  const [serverError, setServerError] = useState<string | null>(null);
  const form = useForm<AuthInput>({
    resolver: zodResolver(authSchema),
    defaultValues: { email: "", password: "" },
  });

  const onSubmit = form.handleSubmit((values) => {
    setServerError(null);
    startTransition(async () => {
      const result = mode === "sign-in" ? await signInAction(values) : await signUpAction(values);
      if (!result.success) {
        setServerError(result.error ?? "Authentication failed.");
        return;
      }
      router.push("/dashboard");
      router.refresh();
    });
  });

  return (
    <Card className="w-full max-w-md p-10">
      <p className="text-xs uppercase tracking-[0.24em] text-[color:var(--muted)]">Welcome to PSYCHED</p>
      <h2 className="mt-4 font-[family-name:var(--font-serif)] text-5xl leading-[0.98]">Coach the pattern, not just the feeling.</h2>
      <p className="mt-4 text-sm text-[color:var(--muted)]">{DISCLAIMER}</p>

      <div className="mt-8 grid grid-cols-2 gap-2 rounded-full bg-[color:var(--surface-soft)] p-1.5">
        <button
          type="button"
          onClick={() => setMode("sign-in")}
          className={`rounded-full px-4 py-2.5 text-sm font-semibold ${
            mode === "sign-in"
              ? "bg-[color:var(--inverse-surface)] text-[color:var(--inverse-text)]"
              : "text-[color:var(--muted)]"
          }`}
        >
          Sign in
        </button>
        <button
          type="button"
          onClick={() => setMode("sign-up")}
          className={`rounded-full px-4 py-2.5 text-sm font-semibold ${
            mode === "sign-up"
              ? "bg-[color:var(--inverse-surface)] text-[color:var(--inverse-text)]"
              : "text-[color:var(--muted)]"
          }`}
        >
          Sign up
        </button>
      </div>

      <form className="mt-8 space-y-5" onSubmit={onSubmit}>
        <div>
          <Input type="email" placeholder="Email address" {...form.register("email")} />
          {form.formState.errors.email ? (
            <p className="mt-2 text-xs text-[color:var(--danger)]">{form.formState.errors.email.message}</p>
          ) : null}
        </div>
        <div>
          <Input type="password" placeholder="Password" {...form.register("password")} />
          {form.formState.errors.password ? (
            <p className="mt-2 text-xs text-[color:var(--danger)]">{form.formState.errors.password.message}</p>
          ) : null}
        </div>
        {serverError ? <Alert title="Could not continue" description={serverError} tone="danger" /> : null}
        <Button type="submit" className="w-full" disabled={isPending}>
          {isPending ? "Working..." : mode === "sign-in" ? "Sign in" : "Create account"}
        </Button>
      </form>
    </Card>
  );
}
