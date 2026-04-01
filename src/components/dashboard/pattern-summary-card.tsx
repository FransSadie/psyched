import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";

export function PatternSummaryCard({ patterns }: Readonly<{ patterns: string[] }>) {
  return (
    <Card className="p-6">
      <p className="text-xs uppercase tracking-[0.24em] text-[color:var(--muted)]">Recent patterns</p>
      <h3 className="mt-3 font-[family-name:var(--font-serif)] text-3xl">What keeps showing up</h3>
      <div className="mt-5 flex flex-wrap gap-2">
        {patterns.length ? (
          patterns.map((pattern) => <Badge key={pattern}>{pattern}</Badge>)
        ) : (
          <p className="text-sm text-[color:var(--muted)]">Patterns will appear after a few entries.</p>
        )}
      </div>
    </Card>
  );
}
