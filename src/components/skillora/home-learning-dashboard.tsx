import { useCallback, useEffect, useMemo, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Award, BookOpen, BrainCircuit, CalendarCheck, Check, Circle, Code2, Flame, LoaderCircle, RefreshCw, Target, Trophy } from "lucide-react";
import { useAuth } from "@/components/auth/auth-provider";
import { isSupabaseConfigured, supabase } from "@/lib/supabase";
import { generateCareerTwinReport } from "@/server/career-twin";

type Activity = { id: string; activity_date: string; activity_type: string; skill: string | null; details: Record<string, unknown> | null };
type Goal = { id: string; title: string; week_start: string; completed: boolean };
type Achievement = { id: string; achievement_key: string; unlocked_at: string };
const SKILLS = ["Java", "Python", "JavaScript", "SQL", "DSA"];
const ACHIEVEMENTS = [
  { key: "first_session", title: "First Learning Session", description: "Complete your first tracked session.", target: 1, icon: BookOpen },
  { key: "streak_7", title: "7-Day Learning Streak", description: "Learn on seven consecutive days.", target: 7, icon: Flame },
  { key: "coding_10", title: "10 Coding Problems Solved", description: "Record ten completed coding problems.", target: 10, icon: Code2 },
  { key: "first_project", title: "First Project Added", description: "Add a project to your portfolio.", target: 1, icon: Award },
  { key: "first_goal", title: "First Weekly Goal Completed", description: "Complete a weekly goal.", target: 1, icon: Target },
  { key: "first_assessment", title: "First Mock Assessment", description: "Complete a placement assessment.", target: 1, icon: Trophy },
];
const isoDate = (date: Date) => `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
const mondayOf = (date: Date) => { const d = new Date(date.getFullYear(), date.getMonth(), date.getDate()); d.setDate(d.getDate() - ((d.getDay() + 6) % 7)); return isoDate(d); };

export function HomeLearningDashboard() {
  const { user, profile } = useAuth();
  const [activities, setActivities] = useState<Activity[]>([]);
  const [goals, setGoals] = useState<Goal[]>([]);
  const [unlocked, setUnlocked] = useState<Achievement[]>([]);
  const [goalDraft, setGoalDraft] = useState("");
  const [selectedSkill, setSelectedSkill] = useState("Java");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [aiLoading, setAiLoading] = useState(false);
  const [aiError, setAiError] = useState("");
  const [aiResult, setAiResult] = useState<{ nextAction: string; profileSummary: string; gaps: {skill:string;action:string;whyItMatters:string;priority:string}[]; roadmap: {week:string;goal:string;tasks:string[];successEvidence:string}[] } | null>(null);

  const load = useCallback(async () => {
    if (!user || !isSupabaseConfigured) { setActivities([]); setGoals([]); setUnlocked([]); setLoading(false); return; }
    setLoading(true); setError("");
    try {
      // A homepage visit by an authenticated student is a daily check-in.
      // Use a non-null skill sentinel so the composite unique key reliably deduplicates
      // repeated visits (Postgres UNIQUE constraints otherwise allow multiple NULLs).
      const todayKey = isoDate(new Date());
      const { error: checkInError } = await supabase.from("learning_activity").upsert({
        user_id: user.id,
        activity_date: todayKey,
        activity_type: "daily_check_in",
        skill: "__daily_check_in__",
        details: { source: "homepage" },
      }, { onConflict: "user_id,activity_date,activity_type,skill", ignoreDuplicates: true });
      if (checkInError) throw new Error(`Could not record today's check-in: ${checkInError.message}`);

      const [a, g, u] = await Promise.all([
        supabase.from("learning_activity").select("id,activity_date,activity_type,skill,details").eq("user_id", user.id).order("activity_date", { ascending: false }).limit(500),
        supabase.from("weekly_goals").select("id,title,week_start,completed").eq("user_id", user.id).eq("week_start", mondayOf(new Date())).order("created_at", { ascending: true }),
        supabase.from("unlocked_achievements").select("id,achievement_key,unlocked_at").eq("user_id", user.id),
      ]);
      const failed = [a, g, u].find((result) => result.error);
      if (failed?.error) throw new Error(failed.error.message);
      const activityRows = (a.data ?? []) as Activity[];
      const goalRows = (g.data ?? []) as Goal[];
      const unlockedRows = (u.data ?? []) as Achievement[];
      setActivities(activityRows); setGoals(goalRows); setUnlocked(unlockedRows);
      // Unlock only milestones supported by persisted activity. Unique(user_id, achievement_key) prevents duplicates.
      const dates = new Set(activityRows.map((row) => row.activity_date));
      const today = new Date(); const yesterday = new Date(today); yesterday.setDate(yesterday.getDate() - 1);
      let cursor: Date | null = dates.has(isoDate(today)) ? today : dates.has(isoDate(yesterday)) ? yesterday : null;
      let streakDays = 0;
      while (cursor && dates.has(isoDate(cursor))) { streakDays++; cursor = new Date(cursor); cursor.setDate(cursor.getDate() - 1); }
      const codingTotal = activityRows.filter((row) => row.activity_type === "coding_problem_solved").length;
      const earned = new Set<string>();
      if (activityRows.some((row) => row.activity_type === "learning_session")) earned.add("first_session");
      if (streakDays >= 7) earned.add("streak_7");
      if (codingTotal >= 10) earned.add("coding_10");
      if (goalRows.some((goal) => goal.completed)) earned.add("first_goal");
      const newKeys = [...earned].filter((key) => !unlockedRows.some((row) => row.achievement_key === key));
      if (newKeys.length) {
        const { error: achievementError } = await supabase.from("unlocked_achievements").upsert(newKeys.map((achievement_key) => ({ user_id:user.id, achievement_key })), { onConflict:"user_id,achievement_key", ignoreDuplicates:true });
        if (!achievementError) { const { data: refreshed } = await supabase.from("unlocked_achievements").select("id,achievement_key,unlocked_at").eq("user_id", user.id); setUnlocked((refreshed ?? []) as Achievement[]); }
      }
    } catch (e) { setError(e instanceof Error ? e.message : "Could not load your learning data."); }
    finally { setLoading(false); }
  }, [user]);
  useEffect(() => { void load(); }, [load]);

  const activeDates = useMemo(() => new Set(activities.map((item) => item.activity_date)), [activities]);
  const streak = useMemo(() => {
    const today = new Date(); const todayKey = isoDate(today); const yesterday = new Date(today); yesterday.setDate(yesterday.getDate() - 1);
    let cursor = activeDates.has(todayKey) ? today : activeDates.has(isoDate(yesterday)) ? yesterday : null;
    if (!cursor) return 0;
    let count = 0;
    while (activeDates.has(isoDate(cursor))) { count++; cursor = new Date(cursor); cursor.setDate(cursor.getDate() - 1); }
    return count;
  }, [activeDates]);
  const weekDays = useMemo(() => { const monday = new Date(); monday.setDate(monday.getDate() - ((monday.getDay() + 6) % 7)); return Array.from({length:7},(_,i)=>{const d=new Date(monday);d.setDate(monday.getDate()+i);return {key:isoDate(d),label:["M","T","W","T","F","S","S"][i]};}); }, []);
  const completedGoals = goals.filter((g) => g.completed).length;
  const skillStats = useMemo(() => SKILLS.map((name) => { const rows = activities.filter((a) => a.skill?.toLowerCase() === name.toLowerCase() && a.activity_type === "learning_session"); return { name, completed: rows.length, last: rows[0]?.activity_date ?? null }; }), [activities]);
  const codingCount = activities.filter((a) => a.activity_type === "coding_problem_solved").length;
  const progressForAchievement = (key: string) => key === "first_session" ? activities.filter(a=>a.activity_type==="learning_session").length : key === "streak_7" ? streak : key === "coding_10" ? codingCount : key === "first_goal" ? goals.filter(g=>g.completed).length : key === "first_project" || key === "first_assessment" ? (unlocked.some(a=>a.achievement_key===key)?1:0) : 0;

  const recordActivity = async (type: string, skill: string | null = null) => {
    if (!user || !isSupabaseConfigured) { setError("Sign in and connect Supabase to save learning activity across sessions."); return; }
    setSaving(true); setError("");
    try {
      const today = isoDate(new Date());
      const { error: insertError } = await supabase.from("learning_activity").upsert({ user_id:user.id, activity_date:today, activity_type:type, skill, details:{} }, { onConflict:"user_id,activity_date,activity_type,skill" });
      if (insertError) throw insertError;
      await load();
    } catch (e) { setError(e instanceof Error ? e.message : "Could not save activity. Apply the Skillora learning dashboard migration in Supabase first."); }
    finally { setSaving(false); }
  };
  const addGoal = async (event: React.FormEvent) => {
    event.preventDefault(); const title = goalDraft.trim(); if (!title) return;
    if (!user || !isSupabaseConfigured) { setError("Sign in and connect Supabase to save weekly goals."); return; }
    setSaving(true); setError("");
    try { const { error: e } = await supabase.from("weekly_goals").insert({ user_id:user.id, title, week_start:mondayOf(new Date()), completed:false }); if(e) throw e; setGoalDraft(""); await load(); }
    catch(e) { setError(e instanceof Error ? e.message : "Could not add goal."); } finally { setSaving(false); }
  };
  const toggleGoal = async (goal: Goal) => {
    if (!user) return; setSaving(true); setError("");
    try { const { error:e } = await supabase.from("weekly_goals").update({completed:!goal.completed, completed_at:!goal.completed?new Date().toISOString():null}).eq("id",goal.id).eq("user_id",user.id); if(e) throw e; await load(); }
    catch(e) { setError(e instanceof Error ? e.message : "Could not update goal."); } finally { setSaving(false); }
  };
  const generateNextStep = async () => {
    const targetRole = profile?.target_role?.trim();
    const skills = profile?.skill_interests ?? [];
    if (!targetRole && skills.length === 0) { setAiError("Add a target career or skills in your profile first. You can still explore career paths without a resume."); return; }
    setAiLoading(true); setAiError(""); setAiResult(null);
    try { const result = await generateCareerTwinReport({ data: { targetRole:targetRole || "Career exploration", profileSkills:skills, projects:[], assessmentSummary:"" } }); setAiResult({nextAction:result.nextAction,profileSummary:result.profileSummary,gaps:result.gaps,roadmap:result.roadmap}); }
    catch(e) { setAiError(e instanceof Error ? e.message : "Career Twin could not generate a recommendation."); }
    finally { setAiLoading(false); }
  };

  return <div className="home-learning-dashboard site-container">
    <section className="home-learning-block" aria-labelledby="learning-streak-title">
      <div className="home-learning-heading"><div><span className="home-eyebrow"><CalendarCheck size={14}/> YOUR PROGRESS</span><h2 id="learning-streak-title">Consistency beats cramming.</h2><p>Your daily check-in keeps your visit streak going. Learning sessions are tracked separately.</p></div><button className="home-learning-refresh" onClick={()=>void load()} disabled={loading} aria-label="Refresh learning data"><RefreshCw size={15}/></button></div>
      {error && <div className="home-learning-alert" role="alert">{error} <button onClick={()=>void load()}>Retry</button></div>}
      {!user && <p className="home-learning-note">Sign in to save your streak, goals and achievements across devices.</p>}
      <div className="home-learning-grid">
        <article className="home-learning-card"><div className="home-learning-card-title"><Flame/><span>Learning streak</span></div>{loading?<LoaderCircle className="home-spin"/>:<><strong className="home-learning-number">{user?streak:"—"}<small> days</small></strong><p>{streak ? "Keep your momentum going." : "Check in today to start your streak. Learning sessions are tracked separately."}</p><div className="home-learning-week">{weekDays.map(day=><span key={day.key} className={activeDates.has(day.key)?"is-active":""} aria-label={`${day.key}: ${activeDates.has(day.key)?"activity completed":"no recorded activity"}`}>{day.label}</span>)}</div></>}</article>
        <article className="home-learning-card"><div className="home-learning-card-title"><Target/><span>Weekly goals</span></div>{loading?<LoaderCircle className="home-spin"/>:<><strong className="home-learning-number">{completedGoals}<small> / {goals.length}</small></strong><div className="home-learning-track"><span style={{width:`${goals.length?completedGoals/goals.length*100:0}%`}}/></div><p>{goals.length-completedGoals} remaining this week</p><div className="home-learning-goals">{goals.length?goals.map(goal=><label key={goal.id}><input type="checkbox" checked={goal.completed} disabled={saving} onChange={()=>void toggleGoal(goal)}/><span>{goal.title}</span></label>):<p>No goals yet. Add one small, achievable goal for this week.</p>}</div><form onSubmit={addGoal} className="home-learning-add-goal"><input value={goalDraft} onChange={e=>setGoalDraft(e.target.value)} placeholder="e.g. Practise SQL joins" aria-label="New weekly goal" maxLength={120}/><button type="submit" disabled={saving||!goalDraft.trim()}>Add goal</button></form></>}</article>
        <article className="home-learning-card"><div className="home-learning-card-title"><Code2/><span>Coding practice</span></div>{loading?<LoaderCircle className="home-spin"/>:<><strong className="home-learning-number">{activities.some(a=>a.activity_type==="coding_problem_solved")?codingCount:"—"}<small> problems</small></strong><p>{activities.some(a=>a.activity_type==="coding_problem_solved")?"Recorded completed coding problems.":"No coding-problem records yet; nothing is assumed."}</p><button className="home-learning-action" onClick={()=>void recordActivity("coding_problem_solved",selectedSkill)} disabled={saving||!user}><Check size={15}/> Record a solved problem</button><Link to="/placement-prep">Open Placement Prep →</Link></>}</article>
      </div>
      <div className="home-learning-session"><div><strong>Finished a learning session?</strong><p>Record it only after you have completed meaningful practice or a lesson.</p></div><select value={selectedSkill} onChange={e=>setSelectedSkill(e.target.value)} aria-label="Choose skill for completed session">{SKILLS.map(skill=><option key={skill}>{skill}</option>)}</select><button onClick={()=>void recordActivity("learning_session",selectedSkill)} disabled={saving||!user}>{saving?<LoaderCircle className="home-spin" size={15}/>:<Check size={15}/>} Mark session complete</button></div>
    </section>

    <section className="home-learning-block" aria-labelledby="skill-progress-title"><div className="home-learning-heading"><div><span className="home-eyebrow"><BookOpen size={14}/> SKILL DEVELOPMENT</span><h2 id="skill-progress-title">Build skills you can demonstrate.</h2><p>Progress reflects the learning sessions recorded in your account, not estimated mastery.</p></div><Link to="/skills" className="home-learning-link">All skills →</Link></div><div className="home-skill-progress-grid">{skillStats.map(skill=><article key={skill.name} className="home-skill-progress-card"><div><strong>{skill.name}</strong><span>{skill.completed} session{skill.completed===1?"":"s"}</span></div><p>{skill.last?`Last activity ${skill.last}`:"Not started yet"}</p><div className="home-learning-track"><span style={{width:`${Math.min(100,skill.completed*20)}%`}}/></div><Link to="/skills" className="home-learning-action">{skill.completed?"Continue learning":"Start learning"} →</Link></article>)}</div></section>

    <section className="home-learning-block" aria-labelledby="readiness-title"><div className="home-learning-heading"><div><span className="home-eyebrow"><Target size={14}/> CAREER READINESS</span><h2 id="readiness-title">Know what to work on next.</h2><p>We show evidence available in Skillora and link you to the next practical step—without an invented readiness score.</p></div></div><div className="home-readiness-grid">{[{title:"Target career",detail:profile?.target_role||"Not selected yet",done:Boolean(profile?.target_role),to:"/careers" as const,action:profile?.target_role?"Explore roadmap":"Explore careers"},{title:"Skills",detail:profile?.skill_interests?.length?profile.skill_interests.join(", "):"No skills recorded in your profile",done:Boolean(profile?.skill_interests?.length),to:"/skills" as const,action:"Review skills"},{title:"Portfolio",detail:"Portfolio data is managed in Career Workspace and is not synced to the homepage database.",done:false,to:"/careers" as const,action:"Open Career Workspace"},{title:"Placement preparation",detail:"No verified aptitude, coding or interview assessment summary is connected here yet.",done:false,to:"/placement-prep" as const,action:"Start preparation"}].map(item=><article key={item.title} className="home-readiness-card"><span>{item.done?<Check size={16}/>:<Circle size={16}/>}</span><div><strong>{item.title}</strong><p>{item.detail}</p><Link to={item.to}>{item.action} →</Link></div></article>)}</div></section>

    <section className="home-learning-block home-career-twin-block" aria-labelledby="home-twin-title"><div className="home-learning-heading"><div><span className="home-eyebrow"><BrainCircuit size={14}/> AI CAREER TWIN</span><h2 id="home-twin-title">Your next best step.</h2><p>Generate an evidence-based recommendation from your saved target role and profile skills. A resume is optional.</p></div></div>{aiError&&<div className="home-learning-alert" role="alert">{aiError} <button onClick={()=>void generateNextStep()}>Retry</button></div>}{aiResult?<div className="home-twin-result"><strong>{aiResult.nextAction}</strong><p>{aiResult.profileSummary}</p><h3>Skill gaps to investigate</h3>{aiResult.gaps.map(g=><div key={g.skill}><strong>{g.skill} · {g.priority} priority</strong><p>{g.whyItMatters} Next: {g.action}</p></div>)}<h3>Roadmap</h3>{aiResult.roadmap.map(r=><div key={r.week}><strong>{r.week}: {r.goal}</strong><p>{r.tasks.join(" · ")}</p></div>)}<Link to="/careers">Explore career roadmap →</Link></div>:<div className="home-twin-empty"><BrainCircuit size={26}/><div><strong>{profile?.target_role?`Build a plan for ${profile.target_role}`:"Start with your career interests"}</strong><p>{profile?.skill_interests?.length?`Using your saved skills: ${profile.skill_interests.join(", ")}.`:"Add a target role or skills to your profile, then ask Career Twin for a practical next step."} This uses the configured server-side Gemini integration; if unavailable, the error will be shown.</p><div className="home-twin-actions"><button onClick={()=>void generateNextStep()} disabled={aiLoading||loading||!user}>{aiLoading?<><LoaderCircle className="home-spin" size={15}/> Generating…</>:"Generate my next step"}</button><Link to="/complete-profile">Update profile →</Link><Link to="/careers">Explore careers without a resume →</Link></div></div></div>}</section>
  </div>;
}
