import { useEffect, useState, type FormEvent } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight, CheckCircle2, ShieldCheck } from "lucide-react";
import { supabase } from "@/lib/supabase";
import { useAuth } from "@/components/auth/auth-provider";

export const Route = createFileRoute("/complete-profile")({ component: CompleteProfilePage });

function CompleteProfilePage() {
  const { user, profile, refreshProfile } = useAuth();
  const metadata = user?.user_metadata ?? {};
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [form, setForm] = useState({
    full_name: String(metadata["full_name"] ?? metadata["name"] ?? ""),
    phone: String(metadata["phone"] ?? ""),
    education_level: String(metadata["education_level"] ?? "Undergraduate"),
    institution: String(metadata["institution"] ?? ""),
    degree: String(metadata["degree"] ?? "B.Tech"),
    branch: String(metadata["branch"] ?? ""),
    graduation_year: String(metadata["graduation_year"] ?? "2027"),
    target_role: String(metadata["target_role"] ?? "Software Developer"),
    skill_interests: Array.isArray(metadata["skill_interests"]) ? metadata["skill_interests"].join(", ") : String(metadata["skill_interests"] ?? "Java, Python, DSA, SQL"),
    daily_study_minutes: String(metadata["daily_study_minutes"] ?? "60"),
  });
  // This route is also the user's profile editor. Do not redirect users
  // away merely because onboarding is complete; that caused the profile
  // screen to flash briefly and then disappear after clicking the header.
  useEffect(() => {
    if (!profile) return;
    setForm((current) => ({
      ...current,
      full_name: profile.full_name ?? current.full_name,
      phone: profile.phone ?? current.phone,
      education_level: profile.education_level ?? current.education_level,
      institution: profile.institution ?? current.institution,
      degree: profile.degree ?? current.degree,
      branch: profile.branch ?? current.branch,
      graduation_year: String(profile.graduation_year ?? current.graduation_year),
      target_role: profile.target_role ?? current.target_role,
      skill_interests: Array.isArray(profile.skill_interests)
        ? profile.skill_interests.join(", ")
        : current.skill_interests,
      daily_study_minutes: String(profile.daily_study_minutes ?? current.daily_study_minutes),
    }));
  }, [profile]);
  const set = (key: keyof typeof form, value: string) => setForm((current) => ({ ...current, [key]: value }));

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault(); setBusy(true); setError("");
    if (!user) { setError("Your session expired. Please sign in again."); setBusy(false); return; }
    const payload = {
      id: user.id, email: user.email ?? "", full_name: form.full_name.trim(), phone: form.phone.trim() || null,
      education_level: form.education_level, institution: form.institution.trim(), degree: form.degree,
      branch: form.branch.trim() || null, graduation_year: Number(form.graduation_year), target_role: form.target_role,
      skill_interests: form.skill_interests.split(",").map((item) => item.trim()).filter(Boolean),
      daily_study_minutes: Number(form.daily_study_minutes), onboarding_completed: true, updated_at: new Date().toISOString(),
    };
    const { error: saveError } = await supabase.from("profiles").upsert(payload);
    if (saveError) { setError(saveError.message); setBusy(false); return; }
    await refreshProfile();
    window.location.assign("/");
  };

  return <div className="profile-setup-page"><div className="profile-setup-card"><a className="auth-brand profile-setup-brand" href="/"><img src="/skillora-mark.png" alt=""/><span>Skillora<span className="auth-brand-dot">.</span></span></a><div className="auth-card-kicker">ONE LAST STEP</div><h1>Make Skillora yours.</h1><p className="profile-setup-intro">Complete your learner profile so your career roadmap, skill recommendations and job eligibility checks fit your goals.</p><div className="profile-setup-email"><ShieldCheck size={17}/><span>Signed in as <strong>{user?.email}</strong></span></div>{error && <div className="auth-notice error">{error}</div>}<form className="auth-form" onSubmit={submit}><div className="auth-form-grid">
    <div className="auth-field auth-field-full"><label htmlFor="pf-name">Full name *</label><input id="pf-name" required value={form.full_name} onChange={(e) => set("full_name", e.target.value)} autoComplete="name"/></div>
    <div className="auth-field"><label htmlFor="pf-phone">Phone number</label><input id="pf-phone" value={form.phone} onChange={(e) => set("phone", e.target.value)} autoComplete="tel"/></div>
    <div className="auth-field"><label htmlFor="pf-level">Education level *</label><select id="pf-level" value={form.education_level} onChange={(e) => set("education_level", e.target.value)}><option>Undergraduate</option><option>Diploma</option><option>Postgraduate</option><option>Graduate</option><option>Other</option></select></div>
    <div className="auth-field auth-field-full"><label htmlFor="pf-college">College / institution *</label><input id="pf-college" required value={form.institution} onChange={(e) => set("institution", e.target.value)}/></div>
    <div className="auth-field"><label htmlFor="pf-degree">Degree</label><select id="pf-degree" value={form.degree} onChange={(e) => set("degree", e.target.value)}><option>B.Tech</option><option>B.E.</option><option>BCA</option><option>B.Sc.</option><option>MCA</option><option>M.Tech</option><option>M.Sc.</option><option>Diploma</option><option>Other</option></select></div>
    <div className="auth-field"><label htmlFor="pf-branch">Branch / specialization</label><input id="pf-branch" value={form.branch} onChange={(e) => set("branch", e.target.value)}/></div>
    <div className="auth-field"><label htmlFor="pf-year">Graduation year *</label><select id="pf-year" value={form.graduation_year} onChange={(e) => set("graduation_year", e.target.value)}>{Array.from({ length: 11 }, (_, i) => 2024 + i).map((year) => <option key={year}>{year}</option>)}</select></div>
    <div className="auth-field"><label htmlFor="pf-role">Target role *</label><select id="pf-role" value={form.target_role} onChange={(e) => set("target_role", e.target.value)}><option>Not sure yet</option><option>Software Developer</option><option>Frontend Developer</option><option>Backend Developer</option><option>Full Stack Developer</option><option>Data Analyst</option><option>AI / ML Engineer</option><option>QA / Test Engineer</option><option>Cloud Engineer</option><option>Cybersecurity Analyst</option><option>UI/UX Designer</option></select></div>
    <div className="auth-field auth-field-full"><label htmlFor="pf-skills">Skills you want to learn</label><input id="pf-skills" value={form.skill_interests} onChange={(e) => set("skill_interests", e.target.value)}/><small>Separate skills with commas.</small></div>
    <div className="auth-field auth-field-full"><label htmlFor="pf-time">Daily study time</label><select id="pf-time" value={form.daily_study_minutes} onChange={(e) => set("daily_study_minutes", e.target.value)}><option value="30">30 minutes</option><option value="60">1 hour</option><option value="90">1.5 hours</option><option value="120">2 hours</option><option value="180">3+ hours</option></select></div>
  </div><button className="auth-submit" disabled={busy} type="submit">{busy ? "Saving profile…" : "Save profile & continue"}<ArrowRight size={17}/></button></form><p className="auth-privacy-note"><CheckCircle2 size={14}/> Your profile can be updated later.</p></div></div>;
}
