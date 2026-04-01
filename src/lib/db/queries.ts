import { cache } from "react";
import { sql } from "@/lib/db";
import { getSessionUser } from "@/lib/auth/session";
import { average } from "@/lib/utils";
import type {
  CoachingOutputRow,
  DashboardSummary,
  DashboardTrendPoint,
  EntryWithResults,
  JournalAnalysisRow,
  JournalEntryRow,
  UserSettings,
} from "@/lib/types";

type JoinedRow = {
  entry_id: string;
  user_id: string;
  content: string;
  energy: number | null;
  anxiety: number | null;
  confidence: number | null;
  sleep_quality: number | null;
  requested_mode: JournalEntryRow["requested_mode"];
  entry_created_at: string;
  analysis_id: string | null;
  primary_emotions: string[] | null;
  likely_patterns: string[] | null;
  cognitive_distortions: string[] | null;
  stress_level: JournalAnalysisRow["stress_level"] | null;
  action_orientation: JournalAnalysisRow["action_orientation"] | null;
  coaching_mode_recommendation: JournalAnalysisRow["coaching_mode_recommendation"] | null;
  summary: string | null;
  analysis_confidence: number | null;
  risk_flags: JournalAnalysisRow["risk_flags"] | null;
  recommended_focus: JournalAnalysisRow["recommended_focus"] | null;
  analysis_created_at: string | null;
  coaching_id: string | null;
  mode_used: CoachingOutputRow["mode_used"] | null;
  safety_override: boolean | null;
  observations: string | null;
  inferences: string | null;
  recommendations: string | null;
  truth_to_hear: string | null;
  avoid_today: string | null;
  action_steps: string[] | null;
  reflection_question: string | null;
  coaching_created_at: string | null;
};

function mapJoinedRow(row: JoinedRow): EntryWithResults {
  return {
    entry: {
      id: row.entry_id,
      user_id: row.user_id,
      content: row.content,
      energy: row.energy,
      anxiety: row.anxiety,
      confidence: row.confidence,
      sleep_quality: row.sleep_quality,
      requested_mode: row.requested_mode ?? null,
      created_at: row.entry_created_at,
    },
    analysis: row.analysis_id
      ? {
          id: row.analysis_id,
          journal_entry_id: row.entry_id,
          primary_emotions: row.primary_emotions ?? [],
          likely_patterns: row.likely_patterns ?? [],
          cognitive_distortions: row.cognitive_distortions ?? [],
          stress_level: row.stress_level!,
          action_orientation: row.action_orientation!,
          coaching_mode_recommendation: row.coaching_mode_recommendation!,
          summary: row.summary ?? "",
          confidence: row.analysis_confidence ?? 0,
          risk_flags: row.risk_flags!,
          recommended_focus: row.recommended_focus!,
          created_at: row.analysis_created_at!,
        }
      : null,
    coaching: row.coaching_id
      ? {
          id: row.coaching_id,
          journal_entry_id: row.entry_id,
          mode_used: row.mode_used!,
          safety_override: row.safety_override ?? false,
          observations: row.observations ?? "",
          inferences: row.inferences ?? "",
          recommendations: row.recommendations ?? "",
          truth_to_hear: row.truth_to_hear ?? "",
          avoid_today: row.avoid_today ?? "",
          action_steps: row.action_steps ?? [],
          reflection_question: row.reflection_question ?? "",
          created_at: row.coaching_created_at!,
        }
      : null,
  };
}

async function getJoinedEntries(userId: string, limit?: number) {
  const limitClause = typeof limit === "number" ? sql`limit ${limit}` : sql``;
  return sql<JoinedRow[]>`
    select
      je.id as entry_id,
      je.user_id,
      je.content,
      je.energy,
      je.anxiety,
      je.confidence,
      je.sleep_quality,
      je.requested_mode,
      je.created_at::text as entry_created_at,
      ja.id as analysis_id,
      ja.primary_emotions,
      ja.likely_patterns,
      ja.cognitive_distortions,
      ja.stress_level,
      ja.action_orientation,
      ja.coaching_mode_recommendation,
      ja.summary,
      ja.confidence as analysis_confidence,
      ja.risk_flags,
      ja.recommended_focus,
      ja.created_at::text as analysis_created_at,
      co.id as coaching_id,
      co.mode_used,
      co.safety_override,
      co.observations,
      co.inferences,
      co.recommendations,
      co.truth_to_hear,
      co.avoid_today,
      co.action_steps,
      co.reflection_question,
      co.created_at::text as coaching_created_at
    from journal_entries je
    left join journal_analysis ja on ja.journal_entry_id = je.id
    left join coaching_outputs co on co.journal_entry_id = je.id
    where je.user_id = ${userId}
    order by je.created_at desc
    ${limitClause}
  `;
}

export const getAuthenticatedUser = cache(async () => getSessionUser());

export const getUserSettings = cache(async (userId: string): Promise<UserSettings | null> => {
  const rows = await sql<UserSettings[]>`
    select id, user_id, default_tone, allow_hard_nosed_mode, created_at::text as created_at
    from user_settings
    where user_id = ${userId}
    limit 1
  `;
  return rows[0] ?? null;
});

export async function getEntryById(userId: string, entryId: string): Promise<EntryWithResults | null> {
  const rows = await sql<JoinedRow[]>`
    select
      je.id as entry_id,
      je.user_id,
      je.content,
      je.energy,
      je.anxiety,
      je.confidence,
      je.sleep_quality,
      je.requested_mode,
      je.created_at::text as entry_created_at,
      ja.id as analysis_id,
      ja.primary_emotions,
      ja.likely_patterns,
      ja.cognitive_distortions,
      ja.stress_level,
      ja.action_orientation,
      ja.coaching_mode_recommendation,
      ja.summary,
      ja.confidence as analysis_confidence,
      ja.risk_flags,
      ja.recommended_focus,
      ja.created_at::text as analysis_created_at,
      co.id as coaching_id,
      co.mode_used,
      co.safety_override,
      co.observations,
      co.inferences,
      co.recommendations,
      co.truth_to_hear,
      co.avoid_today,
      co.action_steps,
      co.reflection_question,
      co.created_at::text as coaching_created_at
    from journal_entries je
    left join journal_analysis ja on ja.journal_entry_id = je.id
    left join coaching_outputs co on co.journal_entry_id = je.id
    where je.user_id = ${userId} and je.id = ${entryId}
    limit 1
  `;

  return rows[0] ? mapJoinedRow(rows[0]) : null;
}

export async function getHistory(userId: string, filters?: { mode?: string; focus?: string }) {
  const rows = (await getJoinedEntries(userId)).map(mapJoinedRow);
  return rows.filter((row) => {
    const modePass = !filters?.mode || row.coaching?.mode_used === filters.mode;
    const focusPass = !filters?.focus || row.analysis?.recommended_focus === filters.focus;
    return modePass && focusPass;
  });
}

export async function getDashboardSummary(userId: string): Promise<DashboardSummary> {
  const rows = (await getJoinedEntries(userId, 10)).map(mapJoinedRow);
  const latestEntry = rows[0] ?? null;
  const patternSet = new Set<string>();
  rows.slice(0, 7).forEach((row) => row.analysis?.likely_patterns.forEach((pattern) => patternSet.add(pattern)));

  const trends: DashboardTrendPoint[] = rows
    .slice()
    .reverse()
    .map(({ entry }) => ({
      date: entry.created_at,
      energy: entry.energy,
      anxiety: entry.anxiety,
      confidence: entry.confidence,
      sleep_quality: entry.sleep_quality,
    }));

  const distinctDates = Array.from(new Set(rows.map((row) => row.entry.created_at.slice(0, 10))));
  let streakDays = 0;
  const cursor = new Date();
  cursor.setHours(0, 0, 0, 0);
  for (const date of distinctDates) {
    const expected = cursor.toISOString().slice(0, 10);
    if (date !== expected) break;
    streakDays += 1;
    cursor.setDate(cursor.getDate() - 1);
  }

  return {
    latestEntry,
    recentPatterns: Array.from(patternSet).slice(0, 6),
    stats: {
      averageEnergy: average(rows.map((row) => row.entry.energy)),
      averageAnxiety: average(rows.map((row) => row.entry.anxiety)),
      averageConfidence: average(rows.map((row) => row.entry.confidence)),
      averageSleepQuality: average(rows.map((row) => row.entry.sleep_quality)),
    },
    streakDays,
    trends,
  };
}
