import { Card } from "@/components/ui/card";

export function StreakCard({ streakDays }: Readonly<{ streakDays: number }>) {
  return (
    <Card className="p-6">
      <p className="text-xs uppercase tracking-[0.24em] text-[color:var(--muted)]">Consistency</p>
      <h3 className="mt-3 font-[family-name:var(--font-serif)] text-5xl">{streakDays}</h3>
      <p className="mt-3 text-sm text-[color:var(--muted)]">
        {streakDays === 1 ? "day in your current streak." : "days in your current streak."}
      </p>
    </Card>
  );
}
