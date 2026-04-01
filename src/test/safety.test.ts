import { describe, expect, it } from "vitest";
import { hasSeriousRiskFlags, resolveCoachingMode } from "@/lib/safety";
import type { AnalysisResult } from "@/lib/types";

const baseAnalysis: AnalysisResult = {
  primary_emotions: ["frustrated"],
  likely_patterns: ["avoidance under stress"],
  cognitive_distortions: ["catastrophizing"],
  stress_level: "moderate",
  action_orientation: "mixed",
  coaching_mode_recommendation: "direct",
  summary: "The user feels overloaded and is slipping into avoidance.",
  confidence: 0.78,
  risk_flags: {
    self_harm: false,
    suicidality: false,
    abuse: false,
    panic: false,
    mania_psychosis: false,
    eating_disorder: false,
  },
  recommended_focus: "action",
};

describe("safety logic", () => {
  it("forces safety override for serious risk", () => {
    const flagged: AnalysisResult = {
      ...baseAnalysis,
      risk_flags: { ...baseAnalysis.risk_flags, self_harm: true },
    };

    expect(hasSeriousRiskFlags(flagged)).toBe(true);
    expect(
      resolveCoachingMode({
        requestedMode: "hard-nosed",
        defaultMode: "neutral",
        recommendedMode: "direct",
        allowHardNosedMode: true,
        analysis: flagged,
      }),
    ).toEqual({ mode: "validate", safetyOverride: true });
  });

  it("downgrades hard-nosed mode when not allowed", () => {
    expect(
      resolveCoachingMode({
        requestedMode: "hard-nosed",
        defaultMode: "neutral",
        recommendedMode: "direct",
        allowHardNosedMode: false,
        analysis: baseAnalysis,
      }),
    ).toEqual({ mode: "direct", safetyOverride: false });
  });
});
