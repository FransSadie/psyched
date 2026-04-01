import type { AnalysisResult, CoachingMode, CoachingOutput, JournalEntryInput } from "@/lib/types";

export type AnalyzeJournalArgs = {
  input: JournalEntryInput;
};

export type GenerateCoachingArgs = {
  input: JournalEntryInput;
  analysis: AnalysisResult;
  mode: CoachingMode;
  safetyOverride: boolean;
};

export interface AIProvider {
  analyzeJournal(args: AnalyzeJournalArgs): Promise<AnalysisResult>;
  generateCoachingResponse(args: GenerateCoachingArgs): Promise<CoachingOutput>;
}

export async function getAIProvider(): Promise<AIProvider> {
  const { createOllamaProvider } = await import("@/lib/ai/providers/ollama");
  return createOllamaProvider();
}
