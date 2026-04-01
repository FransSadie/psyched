import type { AnalysisResult, JournalEntryInput } from "@/lib/types";
import { getAIProvider } from "@/lib/ai/provider";

export async function analyzeJournal(input: JournalEntryInput): Promise<AnalysisResult> {
  const provider = await getAIProvider();
  return provider.analyzeJournal({ input });
}
