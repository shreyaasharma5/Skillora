
import { useEffect, useState, type FormEvent } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowRight,
  CheckCircle2,
  Eye,
  EyeOff,
  GraduationCap,
  ShieldCheck,
  Sparkles,
  Target,
  TrendingUp,
} from "lucide-react";
import { supabase, isSupabaseConfigured } from "@/lib/supabase";
import { useAuth } from "@/components/auth/auth-provider";

export const Route = createFileRoute("/auth")({
  component: AuthPage,
});

type Mode = "signin" | "signup";

function GoogleMark() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 48 48"
      className="google-mark"
    >
      <path
        fill="#EA4335"
        d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5Z"
      />
      <path
        fill="#4285F4"
        d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.73 7.18l7.63 5.92c4.45-4.11 7.14-10.16 7.14-17.57Z"
      />
      <path
        fill="#FBBC05"
        d="M10.53 28.59A14.4 14.4 0 0 1 9.75 24c0-1.59.27-3.13.76-4.59l-7.98-6.19A23.9 23.9 0 0 0 0 24c0 3.87.93 7.53 2.56 10.78l7.97-6.19Z"
      />
      <path
        fill="#34A853"
        d="M24 48c6.48 0 11.93-2.13 15.9-5.88l-7.63-5.92c-2.12 1.42-4.84 2.27-8.27 2.27-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48Z"
      />
    </svg>
  );
}

function AuthPage() {
  const [mode, setMode] = useState<Mode>("signin");
  const [showPassword, setShowPassword] = useState(false);
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState<{
    type: "success" | "error" | "info";
    text: string;
  } | null>(null);

  const { user, loading } = useAuth();

  const [form, setForm] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
    phone: "",
    educationLevel: "Undergraduate",
    institution: "",
    degree: "B.Tech",
    branch: "Computer Science & Engineering",
    graduationYear: "2027",
    targetRole: "Software Developer",
    skillInterests: "Java, Python, DSA, SQL",
    dailyStudyMinutes: "60",
  });

  // Read URL parameters after mounting and handle authentication errors.
  useEffect(() => {
    const requestedMode = new URLSearchParams(
      window.location.search
    ).get("mode");

    if (requestedMode === "signup") {
      setMode("signup");
    }

    const params = new URLSearchParams(
      `${window.location.search}&${window.location.hash.replace(/^#/, "")}`
    );

    const authError =
      params.get("error_code") || params.get("error");

    if (authError) {
      setMode("signin");

      const description = params.get("error_description");

      setNotice({
        type: "error",
        text:
          authError === "otp_expired"
            ? "That verification link has expired. Try signing in if your email is already verified, or request a fresh confirmation email from Supabase."
            : description
              ? description
              : "Authentication could not be completed. Please sign in again.",
      });

      window.history.replaceState(
        {},
        document.title,
        window.location.pathname
      );
    }
  }, []);

  // Redirect authenticated users to the Skillora home page.
  // Wait for Supabase to finish restoring the session first.
  useEffect(() => {
    if (!loading && user) {
      window.location.replace("/");
    }
  }, [user, loading]);

  const setField = (
    key: keyof typeof form,
    value: string
  ) => {
    setForm((current) => ({
      ...current,
      [key]: value,
    }));
  };

  // Google OAuth login.
  const handleGoogle = async () => {
    setNotice(null);

    if (!isSupabaseConfigured) {
      setNotice({
        type: "error",
        text: "Authentication is not configured yet. Add your Supabase URL and anon key to .env.local first.",
      });
      return;
    }

    setBusy(true);

    try {
      const { error } = await supabase.auth.signInWithOAuth({
        provider: "google",
        options: {
          redirectTo: `${window.location.origin}/auth`,
          queryParams: {
            access_type: "offline",
            prompt: "select_account",
          },
        },
      });

      if (error) {
        setNotice({
          type: "error",
          text: error.message,
        });
        setBusy(false);
      }
    } catch (error) {
      setNotice({
        type: "error",
        text:
          error instanceof Error
            ? error.message
            : "Google sign-in could not be started. Please try again.",
      });

      setBusy(false);
    }
  };

  // Email sign-in and account creation.
  const handleSubmit = async (
    event: FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();
    setNotice(null);

    if (!isSupabaseConfigured) {
      setNotice({
        type: "error",
        text: "Supabase is not configured. Follow the SETUP.md instructions included with this project.",
      });
      return;
    }

    if (mode === "signup") {
      if (form.password.length < 8) {
        setNotice({
          type: "error",
          text: "Password must contain at least 8 characters.",
        });
        return;
      }

      if (form.password !== form.confirmPassword) {
        setNotice({
          type: "error",
          text: "Passwords do not match.",
        });
        return;
      }

      if (
        !form.fullName.trim() ||
        !form.institution.trim()
      ) {
        setNotice({
          type: "error",
          text: "Please enter your full name and college/institution.",
        });
        return;
      }
    }

    setBusy(true);

    try {
      if (mode === "signin") {
        const { data, error } =
          await supabase.auth.signInWithPassword({
            email: form.email.trim(),
            password: form.password,
          });

        if (error) throw error;

        if (!data.session) {
          throw new Error(
            "Sign-in did not create a session. Please try again."
          );
        }

        setNotice({
          type: "success",
          text: "Signed in successfully. Opening Skillora…",
        });

        window.location.replace("/");
        return;
      }

      const metadata = {
        full_name: form.fullName.trim(),
        phone: form.phone.trim(),
        education_level: form.educationLevel,
        institution: form.institution.trim(),
        degree: form.degree,
        branch: form.branch,
        graduation_year: Number(form.graduationYear),
        target_role: form.targetRole,
        skill_interests: form.skillInterests
          .split(",")
          .map((item) => item.trim())
          .filter(Boolean),
        daily_study_minutes: Number(
          form.dailyStudyMinutes
        ),
        onboarding_completed: true,
      };

      const { data, error } = await supabase.auth.signUp({
        email: form.email.trim(),
        password: form.password,
        options: {
          data: metadata,
          emailRedirectTo: `${window.location.origin}/auth`,
        },
      });

      if (error) throw error;

      if (data.session && data.user) {
        const { error: profileError } = await supabase
          .from("profiles")
          .upsert({
            id: data.user.id,
            email: form.email.trim(),
            ...metadata,
          });

        if (profileError) throw profileError;

        setNotice({
          type: "success",
          text: "Account created! Opening your workspace…",
        });

        window.location.assign("/");
        return;
      }

      setNotice({
        type: "success",
        text: "Account created. Check your email and verify your address before signing in. Your profile details have been saved securely.",
      });

      setMode("signin");
    } catch (error) {
      setNotice({
        type: "error",
        text:
          error instanceof Error
            ? error.message
            : "Something went wrong. Please try again.",
      });
    } finally {
      setBusy(false);
    }
  };

  // Password reset.
  const handleForgotPassword = async () => {
    if (
      !isSupabaseConfigured ||
      !form.email.trim()
    ) {
      setNotice({
        type: "info",
        text: "Enter your email address first, then choose Forgot password.",
      });
      return;
    }

    setBusy(true);

    try {
      const { error } =
        await supabase.auth.resetPasswordForEmail(
          form.email.trim(),
          {
            redirectTo: `${window.location.origin}/auth`,
          }
        );

      setNotice(
        error
          ? {
              type: "error",
              text: error.message,
            }
          : {
              type: "success",
              text: "If an account exists for this email, a password-reset link has been sent.",
            }
      );
    } catch (error) {
      setNotice({
        type: "error",
        text:
          error instanceof Error
            ? error.message
            : "Unable to request a password reset. Please try again.",
      });
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="auth-page">
      <aside className="auth-showcase">
        <div className="auth-showcase-glow auth-showcase-glow-one" />
        <div className="auth-showcase-glow auth-showcase-glow-two" />

        <a
          className="auth-brand"
          href="/"
          aria-label="Skillora home"
        >
          <img src="/skillora-mark.png" alt="" />
          <span>
            Skillora<span className="auth-brand-dot">.</span>
          </span>
        </a>

        <div className="auth-showcase-content">
          <div className="auth-eyebrow">
            <Sparkles size={15} />
            YOUR CAREER, WITH DIRECTION
          </div>

          <h1>
            Build skills.
            <br />
            <span>Unlock your</span>
            <br />
            next opportunity.
          </h1>

          <p>
            One focused place to discover your path, prepare for
            placements, and find opportunities that fit your goals.
          </p>

          <div className="auth-benefits">
            <div>
              <span>
                <Target size={18} />
              </span>
              <div>
                <strong>A clearer career path</strong>
                <small>
                  Recommendations built around your goals
                </small>
              </div>
            </div>

            <div>
              <span>
                <TrendingUp size={18} />
              </span>
              <div>
                <strong>Progress you can measure</strong>
                <small>
                  Skills, practice and placement readiness
                </small>
              </div>
            </div>

            <div>
              <span>
                <GraduationCap size={18} />
              </span>
              <div>
                <strong>Made for learners</strong>
                <small>
                  From first skill to first opportunity
                </small>
              </div>
            </div>
          </div>
        </div>

        <div className="auth-showcase-footer">
          <ShieldCheck size={15} />
          Your journey, saved to your personal profile.
        </div>
      </aside>

      <main className="auth-main">
        <div className="auth-mobile-brand">
          <img src="/skillora-mark.png" alt="" />
          <strong>
            Skillora<span>.</span>
          </strong>
        </div>

        <div className="auth-card">
          <div className="auth-card-heading">
            <div className="auth-card-kicker">
              WELCOME TO SKILLORA
            </div>

            <h2>
              {mode === "signup"
                ? "Create your account"
                : "Welcome back"}
            </h2>

            <p>
              {mode === "signup"
                ? "Set up your learner profile to get a more relevant career plan."
                : "Sign in to continue your learning journey."}
            </p>
          </div>

          {!isSupabaseConfigured && (
            <div className="auth-notice info">
              <strong>One-time setup needed</strong>
              <span>
                Authentication and database storage become active
                after you connect a Supabase project. See SETUP.md
                in the project folder.
              </span>
            </div>
          )}

          {notice && (
            <div
              className={`auth-notice ${notice.type}`}
              role="status"
            >
              {notice.type === "success" && (
                <CheckCircle2 size={17} />
              )}
              <span>{notice.text}</span>
            </div>
          )}

          <button
            className="auth-google-button"
            type="button"
            onClick={handleGoogle}
            disabled={busy}
          >
            <GoogleMark />
            Continue with Google
          </button>

          <div className="auth-divider">
            <span />
            <small>or continue with email</small>
            <span />
          </div>

          <form
            onSubmit={handleSubmit}
            className="auth-form"
          >
            {mode === "signup" && (
              <>
                <div className="auth-field">
                  <label htmlFor="fullName">
                    Full name <b>*</b>
                  </label>
                  <input
                    id="fullName"
                    autoComplete="name"
                    placeholder="e.g. Shreya Sharma"
                    value={form.fullName}
                    onChange={(e) =>
                      setField("fullName", e.target.value)
                    }
                    required
                  />
                </div>
              </>
            )}

            <div className="auth-field">
              <label htmlFor="email">
                Email address <b>*</b>
              </label>
              <input
                id="email"
                type="email"
                autoComplete="email"
                placeholder="you@example.com"
                value={form.email}
                onChange={(e) =>
                  setField("email", e.target.value)
                }
                required
              />
            </div>

            <div className="auth-field">
              <div className="auth-label-row">
                <label htmlFor="password">
                  Password <b>*</b>
                </label>

                {mode === "signin" && (
                  <button
                    type="button"
                    className="auth-text-button"
                    onClick={handleForgotPassword}
                    disabled={busy}
                  >
                    Forgot password?
                  </button>
                )}
              </div>

              <div className="auth-password-wrap">
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  autoComplete={
                    mode === "signup"
                      ? "new-password"
                      : "current-password"
                  }
                  placeholder={
                    mode === "signup"
                      ? "At least 8 characters"
                      : "Enter your password"
                  }
                  minLength={
                    mode === "signup" ? 8 : undefined
                  }
                  value={form.password}
                  onChange={(e) =>
                    setField("password", e.target.value)
                  }
                  required
                />

                <button
                  type="button"
                  aria-label={
                    showPassword
                      ? "Hide password"
                      : "Show password"
                  }
                  onClick={() =>
                    setShowPassword(!showPassword)
                  }
                >
                  {showPassword ? (
                    <EyeOff size={17} />
                  ) : (
                    <Eye size={17} />
                  )}
                </button>
              </div>
            </div>

            {mode === "signup" && (
              <>
                <div className="auth-field">
                  <label htmlFor="confirmPassword">
                    Confirm password <b>*</b>
                  </label>
                  <input
                    id="confirmPassword"
                    type={
                      showPassword ? "text" : "password"
                    }
                    autoComplete="new-password"
                    placeholder="Re-enter your password"
                    value={form.confirmPassword}
                    onChange={(e) =>
                      setField(
                        "confirmPassword",
                        e.target.value
                      )
                    }
                    required
                  />
                </div>

                <div className="auth-form-section">
                  <span>YOUR LEARNER PROFILE</span>
                  <small>
                    Used to personalize career and placement
                    recommendations.
                  </small>
                </div>

                <div className="auth-form-grid">
                  <div className="auth-field">
                    <label htmlFor="phone">
                      Phone number
                    </label>
                    <input
                      id="phone"
                      type="tel"
                      autoComplete="tel"
                      placeholder="Optional"
                      value={form.phone}
                      onChange={(e) =>
                        setField("phone", e.target.value)
                      }
                    />
                  </div>

                  <div className="auth-field">
                    <label htmlFor="educationLevel">
                      Education level <b>*</b>
                    </label>
                    <select
                      id="educationLevel"
                      value={form.educationLevel}
                      onChange={(e) =>
                        setField(
                          "educationLevel",
                          e.target.value
                        )
                      }
                    >
                      <option>Undergraduate</option>
                      <option>Diploma</option>
                      <option>Postgraduate</option>
                      <option>Graduate</option>
                      <option>Other</option>
                    </select>
                  </div>

                  <div className="auth-field auth-field-full">
                    <label htmlFor="institution">
                      College / institution <b>*</b>
                    </label>
                    <input
                      id="institution"
                      autoComplete="organization"
                      placeholder="Your college or university"
                      value={form.institution}
                      onChange={(e) =>
                        setField(
                          "institution",
                          e.target.value
                        )
                      }
                      required
                    />
                  </div>

                  <div className="auth-field">
                    <label htmlFor="degree">Degree</label>
                    <select
                      id="degree"
                      value={form.degree}
                      onChange={(e) =>
                        setField("degree", e.target.value)
                      }
                    >
                      <option>B.Tech</option>
                      <option>B.E.</option>
                      <option>BCA</option>
                      <option>B.Sc.</option>
                      <option>MCA</option>
                      <option>M.Tech</option>
                      <option>M.Sc.</option>
                      <option>Diploma</option>
                      <option>Other</option>
                    </select>
                  </div>

                  <div className="auth-field">
                    <label htmlFor="branch">
                      Branch / specialization
                    </label>
                    <input
                      id="branch"
                      placeholder="e.g. CSE, Data Science"
                      value={form.branch}
                      onChange={(e) =>
                        setField("branch", e.target.value)
                      }
                    />
                  </div>

                  <div className="auth-field">
                    <label htmlFor="graduationYear">
                      Graduation year <b>*</b>
                    </label>
                    <select
                      id="graduationYear"
                      value={form.graduationYear}
                      onChange={(e) =>
                        setField(
                          "graduationYear",
                          e.target.value
                        )
                      }
                    >
                      {Array.from(
                        { length: 11 },
                        (_, i) => 2024 + i
                      ).map((year) => (
                        <option
                          key={year}
                          value={year}
                        >
                          {year}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="auth-field">
                    <label htmlFor="targetRole">
                      Target role <b>*</b>
                    </label>
                    <select
                      id="targetRole"
                      value={form.targetRole}
                      onChange={(e) =>
                        setField(
                          "targetRole",
                          e.target.value
                        )
                      }
                    >
                      <option>Not sure yet</option>
                      <option>Software Developer</option>
                      <option>Frontend Developer</option>
                      <option>Backend Developer</option>
                      <option>Full Stack Developer</option>
                      <option>Data Analyst</option>
                      <option>AI / ML Engineer</option>
                      <option>QA / Test Engineer</option>
                      <option>Cloud Engineer</option>
                      <option>Cybersecurity Analyst</option>
                      <option>UI/UX Designer</option>
                    </select>
                  </div>

                  <div className="auth-field auth-field-full">
                    <label htmlFor="skillInterests">
                      Skills you want to learn
                    </label>
                    <input
                      id="skillInterests"
                      placeholder="Java, Python, SQL, DSA"
                      value={form.skillInterests}
                      onChange={(e) =>
                        setField(
                          "skillInterests",
                          e.target.value
                        )
                      }
                    />
                    <small>
                      Separate skills with commas.
                    </small>
                  </div>

                  <div className="auth-field auth-field-full">
                    <label htmlFor="dailyStudyMinutes">
                      Daily study time
                    </label>
                    <select
                      id="dailyStudyMinutes"
                      value={form.dailyStudyMinutes}
                      onChange={(e) =>
                        setField(
                          "dailyStudyMinutes",
                          e.target.value
                        )
                      }
                    >
                      <option value="30">
                        30 minutes
                      </option>
                      <option value="60">1 hour</option>
                      <option value="90">1.5 hours</option>
                      <option value="120">2 hours</option>
                      <option value="180">3+ hours</option>
                    </select>
                  </div>
                </div>

                <label className="auth-consent">
                  <input type="checkbox" required />
                  <span>
                    I agree to the{" "}
                    <a
                      href="/terms"
                      target="_blank"
                      rel="noreferrer"
                    >
                      Terms
                    </a>{" "}
                    and{" "}
                    <a
                      href="/privacy"
                      target="_blank"
                      rel="noreferrer"
                    >
                      Privacy Policy
                    </a>
                    .
                  </span>
                </label>
              </>
            )}

            <button
              className="auth-submit"
              type="submit"
              disabled={busy}
            >
              {busy
                ? "Please wait…"
                : mode === "signup"
                  ? "Create my account"
                  : "Sign in to Skillora"}
              <ArrowRight size={17} />
            </button>
          </form>

          <div className="auth-switch">
            {mode === "signup" ? (
              <>
                Already have an account?{" "}
                <button
                  type="button"
                  onClick={() => {
                    setMode("signin");
                    window.history.replaceState(
                      {},
                      "",
                      "/auth?mode=signin"
                    );
                    setNotice(null);
                  }}
                >
                  Sign in
                </button>
              </>
            ) : (
              <>
                New to Skillora?{" "}
                <button
                  type="button"
                  onClick={() => {
                    setMode("signup");
                    window.history.replaceState(
                      {},
                      "",
                      "/auth?mode=signup"
                    );
                    setNotice(null);
                  }}
                >
                  Create an account
                </button>
              </>
            )}
          </div>

          <p className="auth-privacy-note">
            <ShieldCheck size={14} />
            Your details are used to personalize your experience
            and are protected by your account permissions.
          </p>
        </div>

        <div className="auth-bottom-note">
          <a href="/privacy">Privacy</a>
          <span>·</span>
          <a href="/terms">Terms</a>
          <span>·</span>
          <span>© 2026 Skillora</span>
        </div>
      </main>
    </div>
  );
}
