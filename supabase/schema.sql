-- Skillora learner profiles and secure Row Level Security policies.
-- Run this entire file in Supabase Dashboard -> SQL Editor.

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text not null,
  full_name text not null default '',
  phone text,
  education_level text,
  institution text,
  degree text,
  branch text,
  graduation_year integer,
  target_role text,
  skill_interests text[] not null default '{}',
  daily_study_minutes integer,
  onboarding_completed boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.profiles enable row level security;

drop policy if exists "Learners can read their own profile" on public.profiles;
create policy "Learners can read their own profile"
  on public.profiles for select to authenticated
  using (auth.uid() = id);

drop policy if exists "Learners can create their own profile" on public.profiles;
create policy "Learners can create their own profile"
  on public.profiles for insert to authenticated
  with check (auth.uid() = id);

drop policy if exists "Learners can update their own profile" on public.profiles;
create policy "Learners can update their own profile"
  on public.profiles for update to authenticated
  using (auth.uid() = id)
  with check (auth.uid() = id);

-- Create a profile at sign-up time, including when email confirmation is enabled.
-- Supabase Auth stores the submitted profile fields in raw_user_meta_data.
create or replace function public.handle_new_skillora_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.profiles (
    id, email, full_name, phone, education_level, institution, degree, branch,
    graduation_year, target_role, skill_interests, daily_study_minutes, onboarding_completed
  ) values (
    new.id,
    coalesce(new.email, ''),
    coalesce(new.raw_user_meta_data ->> 'full_name', new.raw_user_meta_data ->> 'name', ''),
    nullif(new.raw_user_meta_data ->> 'phone', ''),
    nullif(new.raw_user_meta_data ->> 'education_level', ''),
    nullif(new.raw_user_meta_data ->> 'institution', ''),
    nullif(new.raw_user_meta_data ->> 'degree', ''),
    nullif(new.raw_user_meta_data ->> 'branch', ''),
    case when coalesce(new.raw_user_meta_data ->> 'graduation_year', '') ~ '^\d{4}$'
      then (new.raw_user_meta_data ->> 'graduation_year')::integer else null end,
    nullif(new.raw_user_meta_data ->> 'target_role', ''),
    case when jsonb_typeof(new.raw_user_meta_data -> 'skill_interests') = 'array'
      then array(select jsonb_array_elements_text(new.raw_user_meta_data -> 'skill_interests'))
      else '{}'::text[] end,
    case when coalesce(new.raw_user_meta_data ->> 'daily_study_minutes', '') ~ '^\d+$'
      then (new.raw_user_meta_data ->> 'daily_study_minutes')::integer else null end,
    coalesce((new.raw_user_meta_data ->> 'onboarding_completed')::boolean, false)
  )
  on conflict (id) do update set email = excluded.email;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created_skillora on auth.users;
create trigger on_auth_user_created_skillora
after insert on auth.users
for each row execute procedure public.handle_new_skillora_user();

create or replace function public.update_skillora_profile_timestamp()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists skillora_profile_updated_at on public.profiles;
create trigger skillora_profile_updated_at
before update on public.profiles
for each row execute procedure public.update_skillora_profile_timestamp();
