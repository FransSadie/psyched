import { redirect } from "next/navigation";
import { HistoryFilters } from "@/components/history/history-filters";
import { HistoryList } from "@/components/history/history-list";
import { DisclaimerCard } from "@/components/settings/disclaimer-card";
import { EmptyState } from "@/components/ui/empty-state";
import { getAuthenticatedUser, getHistory } from "@/lib/db/queries";

export default async function HistoryPage({
  searchParams,
}: Readonly<{
  searchParams: Promise<{ mode?: string; focus?: string }>;
}>) {
  const user = await getAuthenticatedUser();
  if (!user) redirect("/login");
  const filters = await searchParams;
  const entries = await getHistory(user.id, filters);

  return (
    <div className="space-y-6">
      <DisclaimerCard />
      <div>
        <p className="text-xs uppercase tracking-[0.24em] text-[color:var(--muted)]">History</p>
        <h1 className="mt-3 font-[family-name:var(--font-serif)] text-4xl">Past entries and coaching reads</h1>
      </div>
      <HistoryFilters selectedMode={filters.mode} selectedFocus={filters.focus} />
      {entries.length ? (
        <HistoryList entries={entries} />
      ) : (
        <EmptyState
          title="No entries match those filters."
          description="Clear the filters or write a new entry to generate a fresh coaching read."
          ctaHref="/journal/new"
          ctaLabel="Write a new entry"
        />
      )}
    </div>
  );
}
