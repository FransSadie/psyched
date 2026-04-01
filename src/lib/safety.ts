import type { AnalysisResult, CoachingMode } from "@/lib/types";

export function hasSeriousRiskFlags(analysis: AnalysisResult) {
  const { risk_flags } = analysis;

  return (
    risk_flags.self_harm ||
    risk_flags.suicidality ||
    risk_flags.mania_psychosis ||
    [risk_flags.abuse, risk_flags.panic, risk_flags.eating_disorder].filter(Boolean).length >= 2
  );
}

export function resolveCoachingMode(args: {
  requestedMode?: CoachingMode | "";
  defaultMode: CoachingMode;
  recommendedMode: CoachingMode;
  allowHardNosedMode: boolean;
  analysis: AnalysisResult;
}) {
  const seriousRisk = hasSeriousRiskFlags(args.analysis);
  const preference = args.requestedMode || args.defaultMode || args.recommendedMode;

  if (seriousRisk) {
    return { mode: "validate" as const, safetyOverride: true };
  }

  if (preference === "hard-nosed" && !args.allowHardNosedMode) {
    return { mode: "direct" as const, safetyOverride: false };
  }

  return { mode: preference, safetyOverride: false };
}
