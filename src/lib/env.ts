import { z } from "zod";

const publicParsed = z
  .object({
    NEXT_PUBLIC_APP_URL: z.url(),
  })
  .safeParse({
    NEXT_PUBLIC_APP_URL: process.env.NEXT_PUBLIC_APP_URL,
  });

const aiParsed = z
  .object({
    OLLAMA_BASE_URL: z.url().default("http://localhost:11434"),
    OLLAMA_MODEL: z.string().min(1).default("gemma3"),
    OLLAMA_ANALYSIS_MODEL: z.string().optional(),
    OLLAMA_RESPONSE_MODEL: z.string().optional(),
  })
  .safeParse({
    OLLAMA_BASE_URL: process.env.OLLAMA_BASE_URL ?? "http://localhost:11434",
    OLLAMA_MODEL: process.env.OLLAMA_MODEL ?? "gemma3",
    OLLAMA_ANALYSIS_MODEL: process.env.OLLAMA_ANALYSIS_MODEL,
    OLLAMA_RESPONSE_MODEL: process.env.OLLAMA_RESPONSE_MODEL,
  });

const serverParsed = z
  .object({
    DATABASE_URL: z.string().min(1),
    AUTH_SECRET: z.string().min(16),
  })
  .safeParse({
    DATABASE_URL: process.env.DATABASE_URL,
    AUTH_SECRET: process.env.AUTH_SECRET,
  });

export function requirePublicEnv() {
  if (!publicParsed.success) {
    throw new Error(
      `Invalid public environment variables: ${publicParsed.error.issues
        .map((issue) => `${issue.path.join(".")}: ${issue.message}`)
        .join(", ")}`,
    );
  }
  return publicParsed.data;
}

export function requireAIEnv() {
  if (!aiParsed.success) {
    throw new Error(
      `Invalid AI environment variables: ${aiParsed.error.issues
        .map((issue) => `${issue.path.join(".")}: ${issue.message}`)
        .join(", ")}`,
    );
  }
  return aiParsed.data;
}

export function requireServerEnv() {
  if (!serverParsed.success) {
    throw new Error(
      `Invalid server environment variables: ${serverParsed.error.issues
        .map((issue) => `${issue.path.join(".")}: ${issue.message}`)
        .join(", ")}`,
    );
  }
  return serverParsed.data;
}

export function requireEnv() {
  return {
    ...requirePublicEnv(),
    ...requireAIEnv(),
    ...requireServerEnv(),
  };
}
