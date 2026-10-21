-- Allow one idempotent homepage check-in per authenticated user per local calendar date.
-- Safe to apply after the homepage learning dashboard migration.
alter table public.learning_activity
  drop constraint if exists learning_activity_activity_type_check;

alter table public.learning_activity
  add constraint learning_activity_activity_type_check
  check (activity_type in (
    'learning_session',
    'coding_problem_solved',
    'assessment_completed',
    'project_added',
    'daily_check_in'
  ));

notify pgrst, 'reload schema';
