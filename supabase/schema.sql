-- Skillora learner profiles and secure Row Level Security policies.
-- Run this entire file in Supabase Dashboard -> SQL Editor.ls -la Skillora
drop trigger if exists skillora_profile_updated_at on public.profiles;
create trigger skillora_profile_updated_at
before update on public.profiles
for each row execute procedure public.update_skillora_profile_timestamp();
