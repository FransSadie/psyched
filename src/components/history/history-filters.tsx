import Link from "next/link";
import { coachingModes, recommendedFocuses } from "@/lib/constants";
import { Badge } from "@/components/ui/badge";

export function HistoryFilters({
  selectedMode,
  selectedFocus,
}: Readonly<{
  selectedMode?: string;
  selectedFocus?: string;
}>) {
  return (
    <div className="space-y-4">
      <div>
        <p className="mb-2 text-xs uppercase tracking-[0.22em] text-[color:var(--muted)]">Filter by tone</p>
        <div className="flex flex-wrap gap-2">
          <Link href={selectedFocus ? `/history?focus=${selectedFocus}` : "/history"}>
            <Badge
              className={
                !selectedMode
                  ? "bg-[color:var(--inverse-surface)] text-[color:var(--inverse-text)]"
                  : "cursor-pointer hover:-translate-y-0.5 hover:bg-[color:var(--surface-soft)] hover:text-[color:var(--foreground)]"
              }
            >
              All
            </Badge>
          </Link>
          {coachingModes.map((mode) => (
            <Link key={mode} href={`/history?mode=${mode}${selectedFocus ? `&focus=${selectedFocus}` : ""}`}>
              <Badge
                className={
                  selectedMode === mode
                    ? "bg-[color:var(--inverse-surface)] text-[color:var(--inverse-text)]"
                    : "cursor-pointer hover:-translate-y-0.5 hover:bg-[color:var(--surface-soft)] hover:text-[color:var(--foreground)]"
                }
              >
                {mode}
              </Badge>
            </Link>
          ))}
        </div>
      </div>
      <div>
        <p className="mb-2 text-xs uppercase tracking-[0.22em] text-[color:var(--muted)]">Filter by focus</p>
        <div className="flex flex-wrap gap-2">
          <Link href={selectedMode ? `/history?mode=${selectedMode}` : "/history"}>
            <Badge
              className={
                !selectedFocus
                  ? "bg-[color:var(--inverse-surface)] text-[color:var(--inverse-text)]"
                  : "cursor-pointer hover:-translate-y-0.5 hover:bg-[color:var(--surface-soft)] hover:text-[color:var(--foreground)]"
              }
            >
              All
            </Badge>
          </Link>
          {recommendedFocuses.map((focus) => (
            <Link key={focus} href={`/history?focus=${focus}${selectedMode ? `&mode=${selectedMode}` : ""}`}>
              <Badge
                className={
                  selectedFocus === focus
                    ? "bg-[color:var(--inverse-surface)] text-[color:var(--inverse-text)]"
                    : "cursor-pointer hover:-translate-y-0.5 hover:bg-[color:var(--surface-soft)] hover:text-[color:var(--foreground)]"
                }
              >
                {focus}
              </Badge>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
