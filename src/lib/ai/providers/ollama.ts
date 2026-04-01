import { requireAIEnv } from "@/lib/env";
import { buildAnalysisPrompt, buildCoachingPrompt, buildRepairPrompt, buildSafetyPrompt } from "@/lib/ai/prompts";
import { analysisJsonSchema, analysisSchema, coachingJsonSchema, coachingSchema } from "@/lib/ai/schemas";
import type { AIProvider } from "@/lib/ai/provider";

type OllamaMessage = {
  role: "system" | "user" | "assistant";
  content: string;
};

type OllamaChatResponse = {
  message?: {
    content?: string;
  };
  error?: string;
};

function getModels() {
  const env = requireAIEnv();
  return {
    baseUrl: env.OLLAMA_BASE_URL,
    analysisModel: env.OLLAMA_ANALYSIS_MODEL || env.OLLAMA_MODEL,
    responseModel: env.OLLAMA_RESPONSE_MODEL || env.OLLAMA_MODEL,
  };
}

function extractJsonCandidate(raw: string) {
  const trimmed = raw.trim();
  const fenced = trimmed.match(/```(?:json)?\s*([\s\S]*?)```/i);
  if (fenced?.[1]) return fenced[1].trim();

  const firstBrace = trimmed.indexOf("{");
  const lastBrace = trimmed.lastIndexOf("}");
  if (firstBrace >= 0 && lastBrace > firstBrace) {
    return trimmed.slice(firstBrace, lastBrace + 1);
  }

  return trimmed;
}

function normalizeStringArray(value: unknown, maxItems?: number) {
  const rawArray = Array.isArray(value)
    ? value
    : typeof value === "string"
      ? value
          .split(/[\n,;]+/)
          .map((item) => item.trim())
          .filter(Boolean)
      : [];

  const cleaned = rawArray
    .map((item) => String(item).trim())
    .filter(Boolean);

  return typeof maxItems === "number" ? cleaned.slice(0, maxItems) : cleaned;
}

function normalizeText(value: unknown, maxLength?: number) {
  if (typeof value !== "string") return value;
  const trimmed = value.replace(/\s+/g, " ").trim();
  return typeof maxLength === "number" ? trimmed.slice(0, maxLength) : trimmed;
}

function normalizeBoolean(value: unknown) {
  if (typeof value === "boolean") return value;
  if (typeof value === "string") {
    const lowered = value.trim().toLowerCase();
    if (["true", "yes", "1"].includes(lowered)) return true;
    if (["false", "no", "0", ""].includes(lowered)) return false;
  }
  if (typeof value === "number") return value !== 0;
  return false;
}

function normalizeNumber(value: unknown) {
  if (typeof value === "number" && Number.isFinite(value)) return value;
  if (typeof value === "string") {
    const parsed = Number(value.trim());
    if (Number.isFinite(parsed)) return parsed;
  }
  return null;
}

function normalizeEnum(
  value: unknown,
  allowed: readonly string[],
  aliases: Record<string, string>,
  fallback: string,
) {
  if (typeof value !== "string") return fallback;
  const lowered = value.trim().toLowerCase().replace(/\s+/g, "_");
  if (allowed.includes(lowered)) return lowered;
  if (aliases[lowered] && allowed.includes(aliases[lowered])) return aliases[lowered];
  return fallback;
}

function ensureThreeSteps(value: unknown) {
  const steps = normalizeStringArray(value, 3).map((step) => normalizeText(step, 180)).filter(Boolean) as string[];
  while (steps.length < 3) {
    steps.push(
      steps.length === 0
        ? "Pick one small task you can complete in the next 15 minutes."
        : steps.length === 1
          ? "Reduce distractions and finish that task before switching contexts."
          : "Review how it felt and write one sentence about what helped.",
    );
  }
  return steps.slice(0, 3);
}

function normalizeAnalysisPayload(value: unknown) {
  if (!value || typeof value !== "object") return value;
  const row = value as Record<string, unknown>;
  return {
    primary_emotions: normalizeStringArray(row.primary_emotions, 5),
    likely_patterns: normalizeStringArray(row.likely_patterns, 6),
    cognitive_distortions: normalizeStringArray(row.cognitive_distortions, 6),
    stress_level: normalizeEnum(
      row.stress_level,
      ["low", "moderate", "high"],
      { medium: "moderate", elevated: "high", severe: "high", mild: "low" },
      "moderate",
    ),
    action_orientation: normalizeEnum(
      row.action_orientation,
      ["frozen", "avoidant", "mixed", "ready"],
      { avoidant_or_frozen: "avoidant", action_ready: "ready", active: "ready" },
      "mixed",
    ),
    coaching_mode_recommendation: normalizeEnum(
      row.coaching_mode_recommendation,
      ["validate", "neutral", "direct", "hard-nosed"],
      { validating: "validate", hard_nosed: "hard-nosed", hardnosed: "hard-nosed", blunt: "direct" },
      "neutral",
    ),
    summary: normalizeText(row.summary, 500),
    confidence: Math.min(1, Math.max(0, normalizeNumber(row.confidence) ?? 0.6)),
    risk_flags:
      row.risk_flags && typeof row.risk_flags === "object"
        ? {
            self_harm: normalizeBoolean((row.risk_flags as Record<string, unknown>).self_harm),
            suicidality: normalizeBoolean((row.risk_flags as Record<string, unknown>).suicidality),
            abuse: normalizeBoolean((row.risk_flags as Record<string, unknown>).abuse),
            panic: normalizeBoolean((row.risk_flags as Record<string, unknown>).panic),
            mania_psychosis: normalizeBoolean((row.risk_flags as Record<string, unknown>).mania_psychosis),
            eating_disorder: normalizeBoolean((row.risk_flags as Record<string, unknown>).eating_disorder),
          }
        : {
            self_harm: false,
            suicidality: false,
            abuse: false,
            panic: false,
            mania_psychosis: false,
            eating_disorder: false,
          },
    recommended_focus: normalizeEnum(
      row.recommended_focus,
      ["recovery", "action", "reflection", "social_support", "professional_help"],
      {
        social: "social_support",
        support: "social_support",
        help: "professional_help",
        professional: "professional_help",
      },
      "reflection",
    ),
  };
}

function normalizeCoachingPayload(value: unknown) {
  if (!value || typeof value !== "object") return value;
  const row = value as Record<string, unknown>;
  return {
    observations: normalizeText(row.observations, 700),
    inferences: normalizeText(row.inferences, 700),
    recommendations: normalizeText(row.recommendations, 700),
    truth_to_hear: normalizeText(row.truth_to_hear, 240),
    avoid_today: normalizeText(row.avoid_today, 240),
    action_steps: ensureThreeSteps(row.action_steps),
    reflection_question: normalizeText(row.reflection_question, 180),
  };
}

async function callOllama(args: {
  model: string;
  messages: OllamaMessage[];
  format: Record<string, unknown>;
  temperature?: number;
  timeoutMs?: number;
  numPredict?: number;
}) {
  const { baseUrl } = getModels();
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), args.timeoutMs ?? 45000);

  try {
    const response = await fetch(`${baseUrl}/api/chat`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: args.model,
        messages: args.messages,
        stream: false,
        format: args.format,
        options: {
          temperature: args.temperature ?? 0,
          num_predict: args.numPredict ?? 700,
        },
      }),
      signal: controller.signal,
      cache: "no-store",
    });

    if (!response.ok) {
      const body = await response.text().catch(() => "");
      throw new Error(`Ollama request failed with status ${response.status}${body ? `: ${body}` : ""}`);
    }

    const payload = (await response.json()) as OllamaChatResponse;
    if (payload.error) throw new Error(`Ollama error: ${payload.error}`);
    const content = payload.message?.content;
    if (!content) throw new Error("Ollama returned an empty response.");
    return content;
  } catch (error) {
    if (error instanceof Error && error.name === "AbortError") {
      throw new Error("Ollama request timed out.");
    }
    throw error instanceof Error ? error : new Error("Failed to call Ollama.");
  } finally {
    clearTimeout(timeout);
  }
}

async function generateStructuredObject<T>(args: {
  model: string;
  prompt: string;
  jsonSchema: Record<string, unknown>;
  parse: (input: unknown) => T | null;
  normalize?: (input: unknown) => unknown;
  repairHint: string;
  timeoutMs?: number;
  maxAttempts?: number;
  numPredict?: number;
}) {
  let lastError: Error | null = null;
  const maxAttempts = args.maxAttempts ?? 2;

  for (let attempt = 0; attempt < maxAttempts; attempt += 1) {
    try {
      const isRepairAttempt = attempt === maxAttempts - 1 && maxAttempts > 1;
      const content = await callOllama({
        model: args.model,
        format: args.jsonSchema,
        temperature: 0,
        timeoutMs: args.timeoutMs ?? 20000,
        numPredict: args.numPredict ?? 700,
        messages: isRepairAttempt
          ? [
              {
                role: "system",
                content:
                  "You repair malformed model outputs into valid JSON objects. Return JSON only with no commentary.",
              },
              {
                role: "user",
                content: buildRepairPrompt({
                  schema: args.jsonSchema,
                  invalidOutput: lastError?.message ?? "Unknown invalid output",
                  repairHint: args.repairHint,
                }),
              },
            ]
          : [
              {
                role: "system",
                content:
                  "Return exactly one valid JSON object matching the provided schema. Do not include markdown, commentary, or extra text.",
              },
              {
                role: "user",
                content: attempt === 0 ? args.prompt : `${args.prompt}\n\nRepair instruction: ${args.repairHint}`,
              },
            ],
      });

      const candidate = extractJsonCandidate(content);
      const parsedJson = JSON.parse(candidate);
      const normalized = args.normalize ? args.normalize(parsedJson) : parsedJson;
      const parsed = args.parse(normalized);
      if (parsed) return parsed;

      lastError = new Error(candidate);
    } catch (error) {
      lastError = error instanceof Error ? error : new Error("Failed to parse Ollama response.");
    }
  }

  throw new Error("Ollama returned JSON that did not pass validation.");
}

export function createOllamaProvider(): AIProvider {
  const { analysisModel, responseModel } = getModels();

  return {
    async analyzeJournal({ input }) {
      return generateStructuredObject({
        model: analysisModel,
        prompt: buildAnalysisPrompt(input, analysisJsonSchema),
        jsonSchema: analysisJsonSchema,
        parse: (value) => {
          const parsed = analysisSchema.safeParse(value);
          return parsed.success ? parsed.data : null;
        },
        normalize: normalizeAnalysisPayload,
        repairHint:
          "Return valid JSON only. Include every required field and keep all values inside the allowed enums and numeric ranges.",
        timeoutMs: 20000,
        maxAttempts: 2,
        numPredict: 500,
      });
    },

    async generateCoachingResponse({ input, analysis, mode, safetyOverride }) {
      return generateStructuredObject({
        model: responseModel,
        prompt: safetyOverride
          ? buildSafetyPrompt({ input, analysis, schema: coachingJsonSchema })
          : buildCoachingPrompt({ input, analysis, mode, schema: coachingJsonSchema }),
        jsonSchema: coachingJsonSchema,
        parse: (value) => {
          const parsed = coachingSchema.safeParse(value);
          return parsed.success ? parsed.data : null;
        },
        normalize: normalizeCoachingPayload,
        repairHint:
          "Return exactly one valid JSON object. action_steps must contain exactly three short practical items.",
        timeoutMs: 20000,
        maxAttempts: 2,
        numPredict: 650,
      });
    },
  };
}
