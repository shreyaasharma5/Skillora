import { createClient } from "@supabase/supabase-js";

const supabaseUrl = import.meta.env["VITE_SUPABASE_URL"] as string | undefined;
const supabaseAnonKey = import.meta.env["VITE_SUPABASE_ANON_KEY"] as string | undefined;

const hasValidProjectUrl = Boolean(
  supabaseUrl &&
  /^https:\/\/[a-z0-9-]+\.supabase\.co\/?$/i.test(supabaseUrl) &&
  !supabaseUrl.includes("YOUR_PROJECT_ID"),
);
const hasUsablePublicKey = Boolean(
  supabaseAnonKey &&
  !supabaseAnonKey.includes("YOUR_SUPABASE") &&
  !supabaseAnonKey.includes("PASTE_YOUR") &&
  supabaseAnonKey !== "public-anon-key-not-configured",
);

export const isSupabaseConfigured = hasValidProjectUrl && hasUsablePublicKey;

export const supabase = createClient(
  supabaseUrl || "https://example.supabase.co",
  supabaseAnonKey || "public-anon-key-not-configured",
  {
    auth: {
      persistSession: true,
      autoRefreshToken: true,
      detectSessionInUrl: true,
    },
  },
);

export type LearnerProfile = {
  id: string;
  email: string;
  full_name: string;
  phone: string | null;
  education_level: string | null;
  institution: string | null;
  degree: string | null;
  branch: string | null;
  graduation_year: number | null;
  target_role: string | null;
  skill_interests: string[];
  daily_study_minutes: number | null;
  onboarding_completed: boolean;
};
