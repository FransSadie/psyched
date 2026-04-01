import { resolveCoachingMode } from "@/lib/safety";
import type { JournalEntryInput, PipelineResult } from "@/lib/types";
import { analyzeJournal } from "@/lib/ai/analyzeJournal";
import { generateCoachingResponse } from "@/lib/ai/generateCoachingResponse";
import { sql } from "@/lib/db";

export async function runJournalPipeline(args: {
  userId: string;
  input: JournalEntryInput;
  defaultMode: "validate" | "neutral" | "direct" | "hard-nosed";
  allowHardNosedMode: boolean;
}): Promise<PipelineResult> {
  const insertedEntries = await sql<{ id: string }[]>`
    insert into journal_entries (
      user_id,
      content,
      energy,
      anxiety,
      confidence,
      sleep_quality,
      requested_mode
    ) values (
      ${args.userId},
      ${args.input.content},
      ${args.input.energy},
      ${args.input.anxiety},
      ${args.input.confidence},
      ${args.input.sleepQuality},
      ${args.input.requestedMode || null}
    )
    returning id
  `;
  const entry = insertedEntries[0];

  if (!entry) {
    throw new Error("We couldn't save your journal entry.");
  }

  try {
    const analysis = await analyzeJournal(args.input);
    const resolved = resolveCoachingMode({
      requestedMode: args.input.requestedMode,
      defaultMode: args.defaultMode,
      recommendedMode: analysis.coaching_mode_recommendation,
      allowHardNosedMode: args.allowHardNosedMode,
      analysis,
    });

    const coaching = await generateCoachingResponse({
      input: args.input,
      analysis,
      mode: resolved.mode,
      safetyOverride: resolved.safetyOverride,
    });

    await sql`
      insert into journal_analysis (
        journal_entry_id,
        primary_emotions,
        likely_patterns,
        cognitive_distortions,
        stress_level,
        action_orientation,
        coaching_mode_recommendation,
        summary,
        confidence,
        risk_flags,
        recommended_focus
      ) values (
        ${entry.id},
        ${sql.json(analysis.primary_emotions)},
        ${sql.json(analysis.likely_patterns)},
        ${sql.json(analysis.cognitive_distortions)},
        ${analysis.stress_level},
        ${analysis.action_orientation},
        ${analysis.coaching_mode_recommendation},
        ${analysis.summary},
        ${analysis.confidence},
        ${sql.json(analysis.risk_flags)},
        ${analysis.recommended_focus}
      )
    `;

    await sql`
      insert into coaching_outputs (
        journal_entry_id,
        mode_used,
        safety_override,
        observations,
        inferences,
        recommendations,
        truth_to_hear,
        avoid_today,
        action_steps,
        reflection_question
      ) values (
        ${entry.id},
        ${resolved.mode},
        ${resolved.safetyOverride},
        ${coaching.observations},
        ${coaching.inferences},
        ${coaching.recommendations},
        ${coaching.truth_to_hear},
        ${coaching.avoid_today},
        ${sql.json(coaching.action_steps)},
        ${coaching.reflection_question}
      )
    `;

    return {
      entryId: entry.id,
      analysis,
      coaching,
      modeUsed: resolved.mode,
      safetyOverride: resolved.safetyOverride,
    };
  } catch (error) {
    await sql`delete from journal_entries where id = ${entry.id}`;
    throw error;
  }
}
