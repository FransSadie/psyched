"use server";

import { journalSchema } from "@/lib/validations/journal";
import { getSessionUser } from "@/lib/auth/session";
import { getUserSettings } from "@/lib/db/queries";
import { runJournalPipeline } from "@/lib/ai/pipeline";

export async function createJournalEntryAction(input: {
  content: string;
  energy: number;
  anxiety: number;
  confidence: number;
  sleepQuality: number;
  requestedMode?: "validate" | "neutral" | "direct" | "hard-nosed" | "";
}) {
  const parsed = journalSchema.safeParse(input);
  if (!parsed.success) {
    return { success: false, error: parsed.error.issues[0]?.message ?? "Invalid journal entry." };
  }

  const user = await getSessionUser();
  if (!user) return { success: false, error: "You must be signed in." };

  const settings = await getUserSettings(user.id);
  if (!settings) return { success: false, error: "We couldn't load your settings." };

  if (parsed.data.requestedMode === "hard-nosed" && !settings.allow_hard_nosed_mode) {
    return { success: false, error: "Hard-nosed mode must be enabled in settings first." };
  }

  try {
    const result = await runJournalPipeline({
      userId: user.id,
      input: parsed.data,
      defaultMode: settings.default_tone,
      allowHardNosedMode: settings.allow_hard_nosed_mode,
    });

    return { success: true, entryId: result.entryId };
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : "Something went wrong while processing your entry.",
    };
  }
}
