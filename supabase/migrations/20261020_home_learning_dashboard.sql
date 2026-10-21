-- Skillora homepage learning activity, weekly goals, and achievements.
-- Apply in Supabase SQL Editor. All records are scoped to auth.uid() with RLS.
create table if not exists public.learning_activity (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  activity_date date not null default (timezone('utc', now())::date),
  activity_type text not null check (activity_type in ('learning_session','coding_problem_solved','assessment_completed','project_added')),
  skill text,
  details jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  constraint learning_activity_once unique (user_id, activity_date, activity_type, skill)
);
create index if not exists learning_activity_user_date_idx on public.learning_activity(user_id, activity_date desc);

create table if not exists public.weekly_goals (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  title text not null check (char_length(trim(title)) between 1 and 120),
  week_start date not null,
  completed boolean not null default false,
  completed_at timestamptz,
  created_at timestamptz not null default now()
);
create index if not exists weekly_goals_user_week_idx on public.weekly_goals(user_id, week_start);

create table if not exists public.unlocked_achievements (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  achievement_key text not null check (achievement_key in ('first_session','streak_7','coding_10','first_project','first_goal','first_assessment')),
  unlocked_at timestamptz not null default now(),
  unique(user_id, achievement_key)
);

alter table public.learning_activity enable row level security;
alter table public.weekly_goals enable row level security;
alter table public.unlocked_achievements enable row level security;
drop policy if exists "Users manage own learning activity" on public.learning_activity;
create policy "Users manage own learning activity" on public.learning_activity for all to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);
drop policy if exists "Users manage own weekly goals" on public.weekly_goals;
create policy "Users manage own weekly goals" on public.weekly_goals for all to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);
drop policy if exists "Users read own achievements" on public.unlocked_achievements;
create policy "Users read own achievements" on public.unlocked_achievements for select to authenticated using (auth.uid() = user_id);
drop policy if exists "Users insert own achievements" on public.unlocked_achievements;
create policy "Users insert own achievements" on public.unlocked_achievements for insert to authenticated with check (auth.uid() = user_id);
