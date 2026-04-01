"use server";

import bcrypt from "bcryptjs";
import { redirect } from "next/navigation";
import { authSchema } from "@/lib/validations/auth";
import { createSessionToken, clearSessionCookie, setSessionCookie } from "@/lib/auth/session";
import { sql } from "@/lib/db";

type ActionState = {
  success: boolean;
  error?: string;
};

export async function signInAction(input: { email: string; password: string }): Promise<ActionState> {
  const parsed = authSchema.safeParse(input);
  if (!parsed.success) return { success: false, error: parsed.error.issues[0]?.message ?? "Invalid input." };

  const users = await sql<{ id: string; email: string; password_hash: string }[]>`
    select id, email, password_hash
    from profiles
    where lower(email) = lower(${parsed.data.email})
    limit 1
  `;

  const user = users[0];
  if (!user) return { success: false, error: "Invalid email or password." };

  const passwordOk = await bcrypt.compare(parsed.data.password, user.password_hash);
  if (!passwordOk) return { success: false, error: "Invalid email or password." };

  const token = await createSessionToken({ userId: user.id, email: user.email });
  await setSessionCookie(token);
  return { success: true };
}

export async function signUpAction(input: { email: string; password: string }): Promise<ActionState> {
  const parsed = authSchema.safeParse(input);
  if (!parsed.success) return { success: false, error: parsed.error.issues[0]?.message ?? "Invalid input." };

  const existing = await sql<{ id: string }[]>`
    select id from profiles where lower(email) = lower(${parsed.data.email}) limit 1
  `;
  if (existing[0]) return { success: false, error: "An account with that email already exists." };

  const passwordHash = await bcrypt.hash(parsed.data.password, 12);
  const createdUsers = await sql<{ id: string; email: string }[]>`
    insert into profiles (email, password_hash)
    values (lower(${parsed.data.email}), ${passwordHash})
    returning id, email
  `;
  const user = createdUsers[0];

  await sql`
    insert into user_settings (user_id)
    values (${user.id})
    on conflict (user_id) do nothing
  `;

  const token = await createSessionToken({ userId: user.id, email: user.email });
  await setSessionCookie(token);
  return { success: true };
}

export async function signOutAction() {
  await clearSessionCookie();
  redirect("/login");
}
