# Skillora authentication setup

The login/signup UI uses Supabase Auth. Learner profiles are stored in a Supabase Postgres table with Row Level Security (RLS). Email sign-up requires email verification; Google sign-in uses Supabase OAuth.

## 1. Create a Supabase project

1. Create a project at https://supabase.com/.
2. Open **Project Settings → API** (or **Connect**) and copy the Project URL and publishable/anon key.
3. In the project folder, copy `.env.example` to `.env.local`.
4. Fill in:

```env
VITE_SUPABASE_URL=https://YOUR_PROJECT_ID.supabase.co
VITE_SUPABASE_ANON_KEY=YOUR_SUPABASE_PUBLISHABLE_OR_ANON_KEY
```

Never put a Supabase `service_role` or secret key in a `VITE_` variable or frontend code.

## 2. Create the profile database

1. In Supabase Dashboard, open **SQL Editor → New query**.
2. Paste and run the complete contents of `supabase/schema.sql`.
3. The SQL creates `public.profiles`, row-level security policies, and an Auth trigger that stores submitted sign-up profile data, even while email verification is pending.

## 3. Enable email verification

In Supabase Dashboard, open **Authentication → Providers → Email**. Keep email provider enabled and enable email confirmations. Set the Site URL to your local URL while developing (the exact URL shown by `npm run dev`, for example `http://localhost:5173`) and add that URL under **Authentication → URL Configuration → Redirect URLs**.

Email verification is handled by Supabase. Skillora does not mark an email as verified itself.

## 4. Enable Google sign-in

1. In Google Cloud Console, configure an OAuth consent screen and create an OAuth Client ID (Web application).
2. Add your local app URL as an authorized JavaScript origin.
3. Add the Supabase callback URL shown in **Supabase → Authentication → Providers → Google** as an authorized redirect URI in Google Cloud.
4. Copy the Google Client ID and Client Secret into the Supabase Google provider settings and enable the provider.
5. In Supabase URL Configuration, add your local app URL (for example `http://localhost:5173/auth`) to the allowed redirect URLs.

Google verifies the identity of the Google account; the first login still asks the user to complete missing learner-profile details.

## 5. Install and run

```bash
npm install
npm run dev
```

Open the exact local URL printed in the terminal. All routes except `/auth` are gated behind authentication and a completed learner profile. A new Google user is sent to `/complete-profile`.

## Profile fields collected

Full name, email, optional phone, education level, college/institution, degree, branch/specialization, graduation year, target role, skill interests, and daily study time. Passwords are managed by Supabase Auth and are never stored in the `profiles` table.

## Notes

- Email and password sign-up only becomes a verified account after the user follows the Supabase confirmation link.
- Google sign-in requires Google OAuth configuration; the UI button alone cannot enable it.
- Use only the public/publishable anon key in the browser. RLS ensures signed-in learners can only read/update their own profile.
- In production, update Supabase Site URL and redirect URLs to your deployed domain and configure custom email templates as desired.
