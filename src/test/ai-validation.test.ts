import { describe, expect, it } from "vitest";
import { analysisSchema, coachingSchema } from "@/lib/validations/ai";

describe("AI schemas", () => {
  it("accepts valid analysis payloads", () => {
    expect(
      analysisSchema.safeParse({
        primary_emotions: ["frustrated"],
        likely_patterns: ["avoidance under stress"],
        cognitive_distortions: ["all-or-nothing thinking"],
        stress_level: "moderate",
        action_orientation: "mixed",
        coaching_mode_recommendation: "direct",
        summary: "The entry points to stress and procrastination cycles.",
        confidence: 0.82,
        risk_flags: {
          self_harm: false,
          suicidality: false,
          abuse: false,
          panic: false,
          mania_psychosis: false,
          eating_disorder: false,
        },
        recommended_focus: "action",
      }).success,
    ).toBe(true);
  });

  it("rejects coaching payloads with the wrong number of action steps", () => {
    expect(
      coachingSchema.safeParse({
        observations: "You sound drained and scattered after a poor night of sleep.",
        inferences: "The entry suggests fatigue is making ordinary tasks feel heavier than they are.",
        recommendations: "Reduce the number of decisions you need to make before lunch.",
        truth_to_hear: "Low energy is real, but it does not excuse total drift.",
        avoid_today: "Do not confuse planning more with doing more.",
        action_steps: ["Pick one task", "Do it"],
        reflection_question: "What helped you regain traction today?",
      }).success,
    ).toBe(false);
  });
});
