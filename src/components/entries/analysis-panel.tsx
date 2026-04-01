import type { JournalAnalysisRow } from "@/lib/types";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";

export function AnalysisPanel({ analysis }: Readonly<{ analysis: JournalAnalysisRow }>) {
  return (
    <Card className="p-6">
      <p className="text-xs uppercase tracking-[0.24em] text-[color:var(--muted)]">Structured analysis</p>
      <h2 className="mt-4 font-[family-name:var(--font-serif)] text-3xl leading-tight">{analysis.summary}</h2>
      <div className="mt-6 grid gap-6 md:grid-cols-2">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-[color:var(--muted)]">Primary emotions</p>
          <div className="mt-4 flex flex-wrap gap-2">
            {analysis.primary_emotions.map((item) => (
              <Badge key={item}>{item}</Badge>
            ))}
          </div>
        </div>
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-[color:var(--muted)]">Likely patterns</p>
          <div className="mt-4 flex flex-wrap gap-2">
            {analysis.likely_patterns.map((item) => (
              <Badge key={item}>{item}</Badge>
            ))}
          </div>
        </div>
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-[color:var(--muted)]">Cognitive distortions</p>
          <div className="mt-4 flex flex-wrap gap-2">
            {analysis.cognitive_distortions.length ? (
              analysis.cognitive_distortions.map((item) => <Badge key={item}>{item}</Badge>)
            ) : (
              <p className="text-sm text-[color:var(--muted)]">None confidently detected.</p>
            )}
          </div>
        </div>
        <div className="space-y-3 text-sm leading-7">
          <p>
            <span className="font-semibold">Stress:</span> {analysis.stress_level}
          </p>
          <p>
            <span className="font-semibold">Action orientation:</span> {analysis.action_orientation}
          </p>
          <p>
            <span className="font-semibold">Recommended focus:</span> {analysis.recommended_focus}
          </p>
          <p>
            <span className="font-semibold">Model confidence:</span> {Math.round(analysis.confidence * 100)}%
          </p>
        </div>
      </div>
    </Card>
  );
}
