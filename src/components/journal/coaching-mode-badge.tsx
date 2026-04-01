import type { CoachingMode } from "@/lib/types";
import { Badge } from "@/components/ui/badge";

const styles: Record<CoachingMode, string> = {
  validate: "bg-[rgba(47,124,123,0.14)] text-[color:var(--success)]",
  neutral: "bg-[color:var(--surface-soft)] text-[color:var(--muted)]",
  direct: "bg-[color:var(--warning-soft)] text-[color:var(--warning)]",
  "hard-nosed": "bg-[color:var(--danger-soft)] text-[color:var(--danger)]",
};

export function CoachingModeBadge({ mode }: Readonly<{ mode: CoachingMode }>) {
  return <Badge className={styles[mode]}>{mode}</Badge>;
}
