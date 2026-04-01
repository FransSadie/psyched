"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { updateSettingsAction } from "@/lib/actions/settings";
import { HARD_NOSED_WARNING } from "@/lib/constants";
import type { UserSettings } from "@/lib/types";
import { type SettingsInput, settingsSchema } from "@/lib/validations/settings";
import { Alert } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Select } from "@/components/ui/select";

export function SettingsForm({ settings }: Readonly<{ settings: UserSettings }>) {
  const router = useRouter();
  const [serverMessage, setServerMessage] = useState<string | null>(null);
  const [serverError, setServerError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();
  const form = useForm<SettingsInput>({
    resolver: zodResolver(settingsSchema),
    defaultValues: {
      defaultTone: settings.default_tone,
      allowHardNosedMode: settings.allow_hard_nosed_mode,
    },
  });

  const onSubmit = form.handleSubmit((values) => {
    setServerError(null);
    setServerMessage(null);
    startTransition(async () => {
      const result = await updateSettingsAction(values);
      if (!result.success) {
        setServerError(result.error ?? "Could not save settings.");
        return;
      }
      setServerMessage("Settings saved.");
      router.refresh();
    });
  });

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <Card className="p-6">
        <p className="text-xs uppercase tracking-[0.22em] text-[color:var(--muted)]">Default coaching tone</p>
        <div className="mt-4 max-w-sm">
          <Select {...form.register("defaultTone")}>
            <option value="validate">Validate</option>
            <option value="neutral">Neutral</option>
            <option value="direct">Direct</option>
            <option value="hard-nosed">Hard-nosed</option>
          </Select>
        </div>
      </Card>

      <Card className="p-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.22em] text-[color:var(--muted)]">Hard-nosed mode</p>
            <p className="mt-2 text-sm text-[color:var(--muted)]">{HARD_NOSED_WARNING}</p>
          </div>
          <label className="inline-flex items-center gap-3">
            <input type="checkbox" className="size-4 accent-[color:var(--accent)]" {...form.register("allowHardNosedMode")} />
            <span className="text-sm font-semibold">Allow it</span>
          </label>
        </div>
      </Card>

      {serverError ? <Alert title="Could not save settings" description={serverError} tone="danger" /> : null}
      {serverMessage ? <Alert title="Saved" description={serverMessage} /> : null}

      <Button type="submit" disabled={isPending}>
        {isPending ? "Saving..." : "Save settings"}
      </Button>
    </form>
  );
}
