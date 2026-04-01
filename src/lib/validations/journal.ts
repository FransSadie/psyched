import { z } from "zod";

const rating = z.number().int().min(1).max(10);

export const journalSchema = z.object({
  content: z.string().min(40, "Write at least a few sentences so the coach has enough context."),
  energy: rating,
  anxiety: rating,
  confidence: rating,
  sleepQuality: rating,
  requestedMode: z.enum(["validate", "neutral", "direct", "hard-nosed"]).optional().or(z.literal("")),
});

export type JournalFormValues = z.infer<typeof journalSchema>;
