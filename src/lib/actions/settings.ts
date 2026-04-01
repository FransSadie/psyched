"use server";

import { settingsSchema } from "@/lib/validations/settings";
import { getSessionUser } from "@/lib/auth/session";
import { sql } from "@/lib/db";

export async function updateSettingsAction(input: { defaultTone: string; allowHardNosedMode: boolean }) {
  const parsed = settingsSchema.safeParse(input);
  if (!parsed.success) {
    return { success: false, error: parsed.error.issues[0]?.message ?? "Invalid settings." };
  }

  const user = await getSessionUser();
  if (!user) return { success: false, error: "You must be signed in." };

  await sql`
    update user_settings
    set
      default_tone = ${parsed.data.defaultTone},
      allow_hard_nosed_mode = ${parsed.data.allowHardNosedMode}
    where user_id = ${user.id}
  `;
  return { success: true };
}
