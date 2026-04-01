create extension if not exists "pgcrypto";

do $$
begin
  if not exists (select 1 from pg_type where typname = 'stress_level') then
    create type stress_level as enum ('low', 'moderate', 'high');
  end if;

  if not exists (select 1 from pg_type where typname = 'action_orientation') then
    create type action_orientation as enum ('frozen', 'avoidant', 'mixed', 'ready');
  end if;

  if not exists (select 1 from pg_type where typname = 'coaching_mode') then
    create type coaching_mode as enum ('validate', 'neutral', 'direct', 'hard-nosed');
  end if;

  if not exists (select 1 from pg_type where typname = 'recommended_focus') then
    create type recommended_focus as enum ('recovery', 'action', 'reflection', 'social_support', 'professional_help');
  end if;
end $$;

create table if not exists profiles (
  id uuid primary key default gen_random_uuid(),
  email text not null unique,
  password_hash text not null,
  created_at timestamptz not null default now()
);

create table if not exists user_settings (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null unique references profiles(id) on delete cascade,
  default_tone coaching_mode not null default 'neutral',
  allow_hard_nosed_mode boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists journal_entries (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references profiles(id) on delete cascade,
  content text not null,
  energy int check (energy between 1 and 10),
  anxiety int check (anxiety between 1 and 10),
  confidence int check (confidence between 1 and 10),
  sleep_quality int check (sleep_quality between 1 and 10),
  requested_mode coaching_mode,
  created_at timestamptz not null default now()
);

create table if not exists journal_analysis (
  id uuid primary key default gen_random_uuid(),
  journal_entry_id uuid not null unique references journal_entries(id) on delete cascade,
  primary_emotions jsonb not null default '[]'::jsonb,
  likely_patterns jsonb not null default '[]'::jsonb,
  cognitive_distortions jsonb not null default '[]'::jsonb,
  stress_level stress_level not null,
  action_orientation action_orientation not null,
  coaching_mode_recommendation coaching_mode not null,
  summary text not null,
  confidence numeric(3,2) not null check (confidence between 0 and 1),
  risk_flags jsonb not null default '{}'::jsonb,
  recommended_focus recommended_focus not null,
  created_at timestamptz not null default now()
);

create table if not exists coaching_outputs (
  id uuid primary key default gen_random_uuid(),
  journal_entry_id uuid not null unique references journal_entries(id) on delete cascade,
  mode_used coaching_mode not null,
  safety_override boolean not null default false,
  observations text not null,
  inferences text not null,
  recommendations text not null,
  truth_to_hear text not null,
  avoid_today text not null,
  action_steps jsonb not null default '[]'::jsonb,
  reflection_question text not null,
  created_at timestamptz not null default now()
);

create index if not exists idx_journal_entries_user_created_at on journal_entries(user_id, created_at desc);
create index if not exists idx_profiles_email on profiles(email);

insert into user_settings (user_id)
select id from profiles p
where not exists (
  select 1 from user_settings s where s.user_id = p.id
);
