import type { AnalysisResult, CoachingMode, CoachingOutput, JournalEntryInput } from "@/lib/types";
import { getAIProvider } from "@/lib/ai/provider";

export async function generateCoachingResponse(args: {
  input: JournalEntryInput;
  analysis: AnalysisResult;
  mode: CoachingMode;
  safetyOverride: boolean;
}): Promise<CoachingOutput> {
  const provider = await getAIProvider();
  return provider.generateCoachingResponse(args);
}
