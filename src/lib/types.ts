import type { actionOrientations, coachingModes, recommendedFocuses, stressLevels } from "@/lib/constants";

export type CoachingMode = (typeof coachingModes)[number];
export type StressLevel = (typeof stressLevels)[number];
export type ActionOrientation = (typeof actionOrientations)[number];
export type RecommendedFocus = (typeof recommendedFocuses)[number];

export type RiskFlags = {
  self_harm: boolean;
  suicidality: boolean;
  abuse: boolean;
  panic: boolean;
  mania_psychosis: boolean;
  eating_disorder: boolean;
};

export type JournalEntryInput = {
  content: string;
  energy: number;
  anxiety: number;
  confidence: number;
  sleepQuality: number;
  requestedMode?: CoachingMode | "";
};

export type AnalysisResult = {
  primary_emotions: string[];
  likely_patterns: string[];
  cognitive_distortions: string[];
  stress_level: StressLevel;
  action_orientation: ActionOrientation;
  coaching_mode_recommendation: CoachingMode;
  summary: string;
  confidence: number;
  risk_flags: RiskFlags;
  recommended_focus: RecommendedFocus;
};

export type CoachingOutput = {
  observations: string;
  inferences: string;
  recommendations: string;
  truth_to_hear: string;
  avoid_today: string;
  action_steps: string[];
  reflection_question: string;
};

export type PipelineResult = {
  entryId: string;
  analysis: AnalysisResult;
  coaching: CoachingOutput;
  modeUsed: CoachingMode;
  safetyOverride: boolean;
};

export type UserSettings = {
  id: string;
  user_id: string;
  default_tone: CoachingMode;
  allow_hard_nosed_mode: boolean;
  created_at: string;
};

export type Profile = {
  id: string;
  email: string;
  created_at: string;
};

export type JournalEntryRow = {
  id: string;
  user_id: string;
  content: string;
  energy: number | null;
  anxiety: number | null;
  confidence: number | null;
  sleep_quality: number | null;
  requested_mode: CoachingMode | null;
  created_at: string;
};

export type JournalAnalysisRow = {
  id: string;
  journal_entry_id: string;
  primary_emotions: string[];
  likely_patterns: string[];
  cognitive_distortions: string[];
  stress_level: StressLevel;
  action_orientation: ActionOrientation;
  coaching_mode_recommendation: CoachingMode;
  summary: string;
  confidence: number;
  risk_flags: RiskFlags;
  recommended_focus: RecommendedFocus;
  created_at: string;
};

export type CoachingOutputRow = {
  id: string;
  journal_entry_id: string;
  mode_used: CoachingMode;
  safety_override: boolean;
  observations: string;
  inferences: string;
  recommendations: string;
  truth_to_hear: string;
  avoid_today: string;
  action_steps: string[];
  reflection_question: string;
  created_at: string;
};

export type EntryWithResults = {
  entry: JournalEntryRow;
  analysis: JournalAnalysisRow | null;
  coaching: CoachingOutputRow | null;
};

export type DashboardTrendPoint = {
  date: string;
  energy: number | null;
  anxiety: number | null;
  confidence: number | null;
  sleep_quality: number | null;
};

export type DashboardSummary = {
  latestEntry: EntryWithResults | null;
  recentPatterns: string[];
  stats: {
    averageEnergy: number | null;
    averageAnxiety: number | null;
    averageConfidence: number | null;
    averageSleepQuality: number | null;
  };
  streakDays: number;
  trends: DashboardTrendPoint[];
};
