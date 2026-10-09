# Skillora — local handoff

## Changes in this cleaned copy
- Added `.env.local` for the Supabase project credentials provided in the project files.
- Kept `.env.local` ignored by Git; do not publish it.
- Updated the signup name example to `Shreya Sharma`.
- Set the default browser document title to `Skillora — Your Career Companion`.
- Removed an unused editor-specific error-reporting file.
- Standardized internal source paths on the Skillora brand name.
- Corrected TypeScript environment/metadata property access.

## Run on Windows
1. Extract this ZIP to a new folder (keep a backup of your old folder).
2. Open that folder in VS Code.
3. In the terminal, run `npm install`.
4. Run `npm run dev`.
5. Open the exact localhost URL printed in the terminal.

If the Supabase credentials are rotated, update `.env.local` with the new project URL and publishable/anon key, then restart the dev server. Never put a `service_role` or secret key in frontend environment variables.
- Fixed the sign-in flow: successful email/password login now navigates directly to `/`.
- Made the Skillora landing page public so a missing profile row or an incomplete onboarding flag cannot trap a signed-in user behind the auth boundary.
- Set `/auth` to open on the sign-in view by default; account creation remains available through the existing switch.
- If Supabase returns an expired verification-link error in the URL, the auth page now returns to the sign-in view and shows a clear message.

## Important Supabase note
The frontend cannot bypass Supabase's server-side email-confirmation requirement. If signing in still reports `Email not confirmed`, confirm that user in Supabase Authentication → Users, or adjust the project's email-confirmation setting. Once Supabase accepts the credentials, this build routes directly to the Skillora landing page.
