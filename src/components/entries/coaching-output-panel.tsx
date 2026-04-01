import type { CoachingOutputRow } from "@/lib/types";
import { Card } from "@/components/ui/card";

function Section({ title, children }: Readonly<{ title: string; children: React.ReactNode }>) {
  return (
    <Card className="p-6">
      <p className="text-xs uppercase tracking-[0.24em] text-[color:var(--muted)]">{title}</p>
      <div className="mt-4 text-sm leading-7">{children}</div>
    </Card>
  );
}

export function CoachingOutputPanel({ coaching }: Readonly<{ coaching: CoachingOutputRow }>) {
  return (
    <div className="grid gap-4">
      <div className="grid gap-4 lg:grid-cols-3">
        <Section title="Observations">{coaching.observations}</Section>
        <Section title="Inferences">{coaching.inferences}</Section>
        <Section title="Recommendations">{coaching.recommendations}</Section>
      </div>
      <div className="grid gap-4 lg:grid-cols-[1.2fr_0.8fr]">
        <Card className="p-6">
          <p className="text-xs uppercase tracking-[0.24em] text-[color:var(--muted)]">Truth you need to hear</p>
          <p className="mt-4 font-[family-name:var(--font-serif)] text-3xl leading-tight">{coaching.truth_to_hear}</p>
          <p className="mt-6 text-xs uppercase tracking-[0.24em] text-[color:var(--muted)]">Avoid today</p>
          <p className="mt-4 text-sm leading-7">{coaching.avoid_today}</p>
        </Card>
        <Card className="p-6">
          <p className="text-xs uppercase tracking-[0.24em] text-[color:var(--muted)]">Action plan for today</p>
          <ol className="mt-5 space-y-3">
            {coaching.action_steps.map((step, index) => (
              <li key={step} className="rounded-2xl border bg-[color:var(--surface-soft)] px-4 py-3 text-sm">
                <span className="mr-3 font-semibold">{index + 1}.</span>
                {step}
              </li>
            ))}
          </ol>
          <p className="mt-6 text-xs uppercase tracking-[0.24em] text-[color:var(--muted)]">Tonight</p>
          <p className="mt-4 text-sm leading-7">{coaching.reflection_question}</p>
        </Card>
      </div>
    </div>
  );
}
