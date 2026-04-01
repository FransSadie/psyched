import type { DashboardSummary } from "@/lib/types";

export function buildStats(summary: DashboardSummary) {
  return [
    { label: "Avg energy", value: summary.stats.averageEnergy },
    { label: "Avg anxiety", value: summary.stats.averageAnxiety },
    { label: "Avg confidence", value: summary.stats.averageConfidence },
    { label: "Avg sleep", value: summary.stats.averageSleepQuality },
  ];
}
