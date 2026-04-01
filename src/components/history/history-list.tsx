import Link from "next/link";
import { Card } from "@/components/ui/card";
import { CoachingModeBadge } from "@/components/journal/coaching-mode-badge";
import { formatDateTime } from "@/lib/utils";
import type { EntryWithResults } from "@/lib/types";

export function HistoryList({ entries }: Readonly<{ entries: EntryWithResults[] }>) {
  return (
    <div className="space-y-4">
      {entries.map((row) => (
        <Link key={row.entry.id} href={`/entries/${row.entry.id}`}>
          <Card className="p-5 transition hover:-translate-y-0.5 hover:bg-[color:var(--surface-hover)]">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
              <div>
                <p className="text-xs uppercase tracking-[0.22em] text-[color:var(--muted)]">
                  {formatDateTime(row.entry.created_at)}
                </p>
                <h3 className="mt-2 font-[family-name:var(--font-serif)] text-2xl">
                  {row.analysis?.summary ?? "Entry submitted"}
                </h3>
                <p className="mt-2 line-clamp-2 text-sm text-[color:var(--muted)]">{row.entry.content}</p>
              </div>
              <div className="flex flex-wrap gap-2">
                {row.coaching ? <CoachingModeBadge mode={row.coaching.mode_used} /> : null}
                {row.analysis ? <span className="rounded-full border px-3 py-1 text-xs">{row.analysis.recommended_focus}</span> : null}
                {row.analysis ? <span className="rounded-full border px-3 py-1 text-xs">{row.analysis.stress_level}</span> : null}
              </div>
            </div>
          </Card>
        </Link>
      ))}
    </div>
  );
}
