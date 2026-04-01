import { z } from "zod";

export const riskFlagsSchema = z.object({
  self_harm: z.boolean(),
  suicidality: z.boolean(),
  abuse: z.boolean(),
  panic: z.boolean(),
  mania_psychosis: z.boolean(),
  eating_disorder: z.boolean(),
});

export const analysisSchema = z.object({
  primary_emotions: z.array(z.string().min(1)).min(1).max(5),
  likely_patterns: z.array(z.string().min(1)).min(1).max(6),
  cognitive_distortions: z.array(z.string().min(1)).max(6),
  stress_level: z.enum(["low", "moderate", "high"]),
  action_orientation: z.enum(["frozen", "avoidant", "mixed", "ready"]),
  coaching_mode_recommendation: z.enum(["validate", "neutral", "direct", "hard-nosed"]),
  summary: z.string().min(20).max(500),
  confidence: z.number().min(0).max(1),
  risk_flags: riskFlagsSchema,
  recommended_focus: z.enum(["recovery", "action", "reflection", "social_support", "professional_help"]),
});

export const coachingSchema = z.object({
  observations: z.string().min(20).max(700),
  inferences: z.string().min(20).max(700),
  recommendations: z.string().min(20).max(700),
  truth_to_hear: z.string().min(10).max(240),
  avoid_today: z.string().min(10).max(240),
  action_steps: z.array(z.string().min(8).max(180)).length(3),
  reflection_question: z.string().min(10).max(180),
});

export const analysisJsonSchema = {
  type: "object",
  additionalProperties: false,
  properties: {
    primary_emotions: { type: "array", items: { type: "string" }, minItems: 1, maxItems: 5 },
    likely_patterns: { type: "array", items: { type: "string" }, minItems: 1, maxItems: 6 },
    cognitive_distortions: { type: "array", items: { type: "string" }, maxItems: 6 },
    stress_level: { type: "string", enum: ["low", "moderate", "high"] },
    action_orientation: { type: "string", enum: ["frozen", "avoidant", "mixed", "ready"] },
    coaching_mode_recommendation: { type: "string", enum: ["validate", "neutral", "direct", "hard-nosed"] },
    summary: { type: "string" },
    confidence: { type: "number", minimum: 0, maximum: 1 },
    risk_flags: {
      type: "object",
      additionalProperties: false,
      properties: {
        self_harm: { type: "boolean" },
        suicidality: { type: "boolean" },
        abuse: { type: "boolean" },
        panic: { type: "boolean" },
        mania_psychosis: { type: "boolean" },
        eating_disorder: { type: "boolean" },
      },
      required: ["self_harm", "suicidality", "abuse", "panic", "mania_psychosis", "eating_disorder"],
    },
    recommended_focus: {
      type: "string",
      enum: ["recovery", "action", "reflection", "social_support", "professional_help"],
    },
  },
  required: [
    "primary_emotions",
    "likely_patterns",
    "cognitive_distortions",
    "stress_level",
    "action_orientation",
    "coaching_mode_recommendation",
    "summary",
    "confidence",
    "risk_flags",
    "recommended_focus",
  ],
} as const;

export const coachingJsonSchema = {
  type: "object",
  additionalProperties: false,
  properties: {
    observations: { type: "string" },
    inferences: { type: "string" },
    recommendations: { type: "string" },
    truth_to_hear: { type: "string" },
    avoid_today: { type: "string" },
    action_steps: { type: "array", items: { type: "string" }, minItems: 3, maxItems: 3 },
    reflection_question: { type: "string" },
  },
  required: [
    "observations",
    "inferences",
    "recommendations",
    "truth_to_hear",
    "avoid_today",
    "action_steps",
    "reflection_question",
  ],
} as const;
