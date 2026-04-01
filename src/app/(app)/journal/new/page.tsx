import { redirect } from "next/navigation";
import { JournalForm } from "@/components/journal/journal-form";
import { DisclaimerCard } from "@/components/settings/disclaimer-card";
import { Card } from "@/components/ui/card";
import { getAuthenticatedUser, getUserSettings } from "@/lib/db/queries";

export default async function NewJournalPage() {
  const user = await getAuthenticatedUser();
  if (!user) redirect("/login");
  const settings = await getUserSettings(user.id);
  if (!settings) redirect("/settings");

  return (
    <div className="space-y-6">
      <DisclaimerCard />
      <Card className="p-6">
        <p className="text-xs uppercase tracking-[0.24em] text-[color:var(--muted)]">Entry workflow</p>
        <h1 className="mt-3 font-[family-name:var(--font-serif)] text-4xl">Write. Analyze. Coach. Act.</h1>
        <p className="mt-3 max-w-2xl text-sm text-[color:var(--muted)]">
          The AI does not just chat back. It extracts observations, makes bounded inferences, and turns them into a practical action plan.
        </p>
      </Card>
      <JournalForm allowHardNosedMode={settings.allow_hard_nosed_mode} />
    </div>
  );
}
