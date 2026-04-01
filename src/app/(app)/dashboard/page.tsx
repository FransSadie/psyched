import Link from "next/link";
import { LatestEntryCard } from "@/components/dashboard/latest-entry-card";
import { PatternSummaryCard } from "@/components/dashboard/pattern-summary-card";
import { StatsStrip } from "@/components/dashboard/stats-strip";
import { StreakCard } from "@/components/dashboard/streak-card";
import { DisclaimerCard } from "@/components/settings/disclaimer-card";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { TrendChart } from "@/components/ui/chart";
import { EmptyState } from "@/components/ui/empty-state";
import { buildStats } from "@/lib/dashboard/selectors";
import { getAuthenticatedUser, getDashboardSummary } from "@/lib/db/queries";

export default async function DashboardPage() {
  const user = await getAuthenticatedUser();
  if (!user) return null;
  const summary = await getDashboardSummary(user.id);

  if (!summary.latestEntry) {
    return (
      <div className="space-y-6">
        <DisclaimerCard />
        <EmptyState
          title="Your dashboard starts with the first honest entry."
          description="Write today’s journal entry and PSYCHED will turn it into a structured read, coaching response, and action plan."
          ctaHref="/journal/new"
          ctaLabel="Write today’s entry"
        />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <DisclaimerCard />
      <StatsStrip items={buildStats(summary)} />
      <div className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
        <LatestEntryCard entry={summary.latestEntry} />
        <div className="grid gap-6">
          <StreakCard streakDays={summary.streakDays} />
          <PatternSummaryCard patterns={summary.recentPatterns} />
        </div>
      </div>
      <Card className="p-6">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.24em] text-[color:var(--muted)]">Trends</p>
            <h2 className="mt-3 font-[family-name:var(--font-serif)] text-3xl">Recent energy, anxiety, and confidence</h2>
          </div>
          <Link href="/journal/new">
            <Button>New entry</Button>
          </Link>
        </div>
        <div className="mt-6">
          <TrendChart data={summary.trends} />
        </div>
      </Card>
    </div>
  );
}
