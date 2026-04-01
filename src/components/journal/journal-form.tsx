"use client";

import { useState, useTransition } from "react";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { createJournalEntryAction } from "@/lib/actions/journal";
import { HARD_NOSED_WARNING } from "@/lib/constants";
import { type JournalFormValues, journalSchema } from "@/lib/validations/journal";
import { Alert } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { MetricSlider } from "@/components/journal/metric-slider";

export function JournalForm({
  allowHardNosedMode,
}: Readonly<{
  allowHardNosedMode: boolean;
}>) {
  const [serverError, setServerError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();
  const form = useForm<JournalFormValues>({
    resolver: zodResolver(journalSchema),
    defaultValues: {
      content: "",
      energy: 5,
      anxiety: 5,
      confidence: 5,
      sleepQuality: 5,
      requestedMode: "",
    },
  });

  const requestedMode = useWatch({ control: form.control, name: "requestedMode" });
  const energy = useWatch({ control: form.control, name: "energy" });
  const anxiety = useWatch({ control: form.control, name: "anxiety" });
  const confidence = useWatch({ control: form.control, name: "confidence" });
  const sleepQuality = useWatch({ control: form.control, name: "sleepQuality" });

  const onSubmit = form.handleSubmit((values) => {
    setServerError(null);
    startTransition(async () => {
      const result = await createJournalEntryAction(values);
      if (!result.success) {
        setServerError(result.error ?? "Could not process your journal entry.");
        return;
      }
      window.location.assign(`/entries/${result.entryId}`);
    });
  });

  return (
    <form onSubmit={onSubmit} className="space-y-7">
      <Card className="p-7">
        <p className="text-xs uppercase tracking-[0.24em] text-[color:var(--muted)]">Raw journal</p>
        <h1 className="mt-4 font-[family-name:var(--font-serif)] text-4xl leading-tight">Write the entry exactly as it is.</h1>
        <p className="mt-4 max-w-2xl text-sm text-[color:var(--muted)]">Messy is fine. The AI will structure it after you submit.</p>
        <div className="mt-6">
          <Textarea
            placeholder="What happened, what you felt, what you told yourself, what you avoided, what you want from today..."
            {...form.register("content")}
          />
          {form.formState.errors.content ? (
            <p className="mt-2 text-xs text-[color:var(--danger)]">{form.formState.errors.content.message}</p>
          ) : null}
        </div>
      </Card>

      <div className="grid gap-5 md:grid-cols-2">
        <MetricSlider label="Energy" value={energy} onChange={(value) => form.setValue("energy", value)} />
        <MetricSlider label="Anxiety" value={anxiety} onChange={(value) => form.setValue("anxiety", value)} />
        <MetricSlider label="Confidence" value={confidence} onChange={(value) => form.setValue("confidence", value)} />
        <MetricSlider label="Sleep Quality" value={sleepQuality} onChange={(value) => form.setValue("sleepQuality", value)} />
      </div>

      <Card className="p-7">
        <p className="text-xs uppercase tracking-[0.24em] text-[color:var(--muted)]">Tone preference</p>
        <div className="mt-5 max-w-sm">
          <Select {...form.register("requestedMode")}>
            <option value="">Use my default tone</option>
            <option value="validate">Validate</option>
            <option value="neutral">Neutral</option>
            <option value="direct">Direct</option>
            <option value="hard-nosed" disabled={!allowHardNosedMode}>
              Hard-nosed {allowHardNosedMode ? "" : "(enable in settings first)"}
            </option>
          </Select>
        </div>
        {requestedMode === "hard-nosed" ? <p className="mt-3 text-sm text-[color:var(--muted)]">{HARD_NOSED_WARNING}</p> : null}
      </Card>

      {serverError ? <Alert title="Could not submit entry" description={serverError} tone="danger" /> : null}

      <div className="flex items-center justify-between gap-5">
        <p className="max-w-xl text-sm text-[color:var(--muted)]">
          Submission stores your raw entry, analysis, selected mode, coaching response, and daily action plan.
        </p>
        <Button type="submit" disabled={isPending}>
          {isPending ? "Analyzing..." : "Analyze entry"}
        </Button>
      </div>
    </form>
  );
}
