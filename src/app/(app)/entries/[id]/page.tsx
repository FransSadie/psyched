import { notFound, redirect } from "next/navigation";
import { AnalysisPanel } from "@/components/entries/analysis-panel";
import { CoachingOutputPanel } from "@/components/entries/coaching-output-panel";
import { RiskBanner } from "@/components/entries/risk-banner";
import { CoachingModeBadge } from "@/components/journal/coaching-mode-badge";
import { DisclaimerCard } from "@/components/settings/disclaimer-card";
import { Card } from "@/components/ui/card";
import { formatDateTime } from "@/lib/utils";
import { getAuthenticatedUser, getEntryById } from "@/lib/db/queries";

export default async function EntryDetailPage({
  params,
}: Readonly<{
  params: Promise<{ id: string }>;
}>) {
  const user = await getAuthenticatedUser();
  if (!user) redirect("/login");

  const { id } = await params;
  const entry = await getEntryById(user.id, id);
  if (!entry || !entry.analysis || !entry.coaching) notFound();

  return (
    <div className="space-y-6">
      <DisclaimerCard />
      <RiskBanner flags={entry.analysis.risk_flags} safetyOverride={entry.coaching.safety_override} />
      <Card className="p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-xs uppercase tracking-[0.24em] text-[color:var(--muted)]">{formatDateTime(entry.entry.created_at)}</p>
            <h1 className="mt-3 font-[family-name:var(--font-serif)] text-4xl">Entry results</h1>
          </div>
          <div className="flex flex-wrap gap-2">
            <CoachingModeBadge mode={entry.coaching.mode_used} />
            <span className="rounded-full border px-3 py-1 text-xs uppercase tracking-[0.16em]">{entry.analysis.recommended_focus}</span>
          </div>
        </div>
        <div className="mt-6 rounded-[24px] border bg-[color:var(--surface-soft)] p-5">
          <p className="text-xs uppercase tracking-[0.2em] text-[color:var(--muted)]">Raw journal text</p>
          <p className="mt-3 whitespace-pre-wrap text-sm leading-7">{entry.entry.content}</p>
        </div>
      </Card>
      <AnalysisPanel analysis={entry.analysis} />
      <CoachingOutputPanel coaching={entry.coaching} />
    </div>
  );
}
