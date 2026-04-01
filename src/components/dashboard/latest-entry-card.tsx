import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { CoachingModeBadge } from "@/components/journal/coaching-mode-badge";
import { formatDateTime } from "@/lib/utils";
import type { EntryWithResults } from "@/lib/types";

export function LatestEntryCard({ entry }: Readonly<{ entry: EntryWithResults | null }>) {
  return (
    <Card className="p-6">
      <div className="flex items-start justify-between gap-5">
        <div>
          <p className="text-xs uppercase tracking-[0.24em] text-[color:var(--muted)]">Latest entry</p>
          <h2 className="mt-4 font-[family-name:var(--font-serif)] text-3xl leading-tight">
            {entry ? entry.analysis?.summary ?? "Processing..." : "No entries yet"}
          </h2>
          <p className="mt-4 text-sm text-[color:var(--muted)]">
            {entry ? formatDateTime(entry.entry.created_at) : "Start with one honest entry and let the coach turn it into structure."}
          </p>
        </div>
        {entry?.coaching ? <CoachingModeBadge mode={entry.coaching.mode_used} /> : null}
      </div>
      <p className="mt-6 line-clamp-4 text-sm leading-7 text-[color:var(--muted)]">
        {entry?.entry.content ?? "You have not written your first entry yet."}
      </p>
      <div className="mt-7">
        <Link href={entry ? `/entries/${entry.entry.id}` : "/journal/new"}>
          <Button className="group gap-2 pr-4 hover:translate-x-1 hover:shadow-[0_14px_30px_rgba(0,0,0,0.18)]">
            <span>{entry ? "Open full read" : "Write today's entry"}</span>
            <ArrowRight className="size-4 transition-transform duration-150 group-hover:translate-x-1" />
          </Button>
        </Link>
      </div>
    </Card>
  );
}
