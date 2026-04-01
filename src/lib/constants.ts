export const APP_NAME = "PSYCHED";
export const APP_TAGLINE = "A journaling-based mental performance coach.";
export const DISCLAIMER =
  "This is a coaching and self-reflection tool. It is not therapy, diagnosis, or crisis support.";
export const HARD_NOSED_WARNING =
  "Hard-nosed mode is blunt by design. It should feel clarifying, not punishing.";

export const coachingModes = ["validate", "neutral", "direct", "hard-nosed"] as const;
export const recommendedFocuses = [
  "recovery",
  "action",
  "reflection",
  "social_support",
  "professional_help",
] as const;
export const stressLevels = ["low", "moderate", "high"] as const;
export const actionOrientations = ["frozen", "avoidant", "mixed", "ready"] as const;

export const ratingFields = [
  { key: "energy", label: "Energy" },
  { key: "anxiety", label: "Anxiety" },
  { key: "confidence", label: "Confidence" },
  { key: "sleepQuality", label: "Sleep Quality" },
] as const;
