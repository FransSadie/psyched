import { redirect } from "next/navigation";
import { SettingsForm } from "@/components/settings/settings-form";
import { DisclaimerCard } from "@/components/settings/disclaimer-card";
import { getAuthenticatedUser, getUserSettings } from "@/lib/db/queries";

export default async function SettingsPage() {
  const user = await getAuthenticatedUser();
  if (!user) redirect("/login");
  const settings = await getUserSettings(user.id);
  if (!settings) redirect("/login");

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs uppercase tracking-[0.24em] text-[color:var(--muted)]">Settings</p>
        <h1 className="mt-3 font-[family-name:var(--font-serif)] text-4xl">Tone, boundaries, and privacy language</h1>
      </div>
      <SettingsForm settings={settings} />
      <DisclaimerCard />
    </div>
  );
}
