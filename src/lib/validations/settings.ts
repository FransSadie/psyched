import { z } from "zod";

export const settingsSchema = z.object({
  defaultTone: z.enum(["validate", "neutral", "direct", "hard-nosed"]),
  allowHardNosedMode: z.boolean(),
});

export type SettingsInput = z.infer<typeof settingsSchema>;
