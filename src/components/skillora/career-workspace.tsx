import { useEffect, useMemo, useState, type FormEvent, type ChangeEvent } from "react";
import { ArrowRight, CheckCircle2, Circle, Compass, ExternalLink, Github, Plus, Target, Trash2, BrainCircuit, LoaderCircle, Sparkles, AlertCircle, Check, Upload, FileText, X, GitCompareArrows, Lightbulb, BookOpenCheck } from "lucide-react";
import { generateCareerTwinReport, type CareerTwinReport } from "@/server/career-twin";
import pdfWorkerUrl from "pdfjs-dist/legacy/build/pdf.worker.min.mjs?url";
import { useAuth } from "@/components/auth/auth-provider";

type RoadmapTask = { id: string; title: string; detail: string; week: string; category: string };
type PortfolioProject = { id: string; title: string; description: string; tech: string; repo: string; demo: string };

const PATHS: Record<string, { summary: string; skills: string[]; tasks: RoadmapTask[] }> = {
  "Frontend Developer": {
    summary: "Build accessible, responsive web experiences and prove your skills with a deployed project.",
    skills: ["HTML", "CSS", "JavaScript", "React", "TypeScript", "Git", "API integration", "Testing"],
    tasks: [
      { id: "fe-1", title: "Audit HTML, CSS and responsive layouts", detail: "Build a responsive page and check keyboard navigation and mobile layouts.", week: "Week 1", category: "Fundamentals" },
      { id: "fe-2", title: "Build a React app with reusable components", detail: "Use props, state, forms and clear component boundaries.", week: "Week 2", category: "Build" },
      { id: "fe-3", title: "Connect an API and handle real states", detail: "Include loading, empty, error and success states; don't hard-code success.", week: "Week 3", category: "Integration" },
      { id: "fe-4", title: "Add tests and accessibility checks", detail: "Test key interactions and make controls keyboard accessible.", week: "Week 4", category: "Quality" },
      { id: "fe-5", title: "Deploy and document a portfolio project", detail: "Add screenshots, setup steps, trade-offs and a live demo link.", week: "Week 5", category: "Portfolio" },
    ],
  },
  "Software Developer": {
    summary: "Strengthen programming fundamentals, data structures and software engineering through a tested project.",
    skills: ["Java", "Python", "OOP", "DSA", "SQL", "Git", "Testing", "Problem solving"],
    tasks: [
      { id: "sd-1", title: "Review OOP and core language concepts", detail: "Explain classes, interfaces, exceptions and collections with small examples.", week: "Week 1", category: "Fundamentals" },
      { id: "sd-2", title: "Practise arrays, strings and hash maps", detail: "Solve five problems and write down time and space complexity.", week: "Week 2", category: "DSA" },
      { id: "sd-3", title: "Build a database-backed application", detail: "Use validation, clear data models and meaningful error handling.", week: "Week 3", category: "Build" },
      { id: "sd-4", title: "Add tests and version-control hygiene", detail: "Cover core logic and use clear commits and a useful README.", week: "Week 4", category: "Quality" },
      { id: "sd-5", title: "Complete a mock technical interview", detail: "Practise explaining your approach, edge cases and complexity.", week: "Week 5", category: "Interview" },
    ],
  },
  "Data Analyst": {
    summary: "Turn messy data into defensible insights with SQL, Python and a clear analytical story.",
    skills: ["SQL", "Python", "Pandas", "Statistics", "Data visualization", "Excel", "Communication"],
    tasks: [
      { id: "da-1", title: "Refresh descriptive statistics", detail: "Explain distributions, outliers, correlation and limitations.", week: "Week 1", category: "Fundamentals" },
      { id: "da-2", title: "Practise SQL joins and aggregations", detail: "Answer business questions with reproducible queries.", week: "Week 2", category: "SQL" },
      { id: "da-3", title: "Clean and explore a public dataset", detail: "Document missing values, assumptions and transformations.", week: "Week 3", category: "Analysis" },
      { id: "da-4", title: "Build a dashboard with clear takeaways", detail: "Use readable visuals and explain what the data cannot prove.", week: "Week 4", category: "Visualization" },
      { id: "da-5", title: "Publish a case study", detail: "Share the dataset source, methods, findings and limitations.", week: "Week 5", category: "Portfolio" },
    ],
  },
  "AI/ML Engineer": {
    summary: "Build a reproducible machine-learning project and learn to evaluate models honestly.",
    skills: ["Python", "Statistics", "Pandas", "NumPy", "Machine learning", "Model evaluation", "Git"],
    tasks: [
      { id: "ml-1", title: "Review Python and statistics essentials", detail: "Practise data manipulation, probability and distributions.", week: "Week 1", category: "Fundamentals" },
      { id: "ml-2", title: "Prepare a dataset without leakage", detail: "Split data correctly and document preprocessing choices.", week: "Week 2", category: "Data" },
      { id: "ml-3", title: "Train a baseline model", detail: "Choose a suitable metric and compare against a simple baseline.", week: "Week 3", category: "Modeling" },
      { id: "ml-4", title: "Evaluate errors and limitations", detail: "Inspect failure cases, class imbalance and possible bias.", week: "Week 4", category: "Evaluation" },
      { id: "ml-5", title: "Publish a reproducible project", detail: "Include environment steps, model results and limitations.", week: "Week 5", category: "Portfolio" },
    ],
  },
};



const storageKey = (userId: string | undefined, suffix: string) => `skillora:${userId || "guest"}:${suffix}`;

export function CareerIntelligenceWorkspace() {
  const { user, profile } = useAuth();
  const suggested = profile?.target_role?.toLowerCase().includes("data") ? "Data Analyst" :
    profile?.target_role?.toLowerCase().includes("front") ? "Frontend Developer" :
    profile?.target_role?.toLowerCase().includes("ai") || profile?.target_role?.toLowerCase().includes("machine") ? "AI/ML Engineer" : "Software Developer";
  const [role, setRole] = useState(suggested);
  const [minutes, setMinutes] = useState(profile?.daily_study_minutes ?? 45);
  const [selectedPaths, setSelectedPaths] = useState<string[]>([suggested, "Frontend Developer", "Data Analyst"].filter((value, index, list) => list.indexOf(value) === index).slice(0, 3));
  const [interest, setInterest] = useState("building");
  const [loaded, setLoaded] = useState(false);
  const profileSkills = (profile?.skill_interests ?? []).map((skill) => skill.toLowerCase());
  const plan = PATHS[role] ?? PATHS["Software Developer"];

  useEffect(() => {
    try {
      const saved = localStorage.getItem(storageKey(user?.id, "career-path-simulator"));
      if (saved) {
        const parsed = JSON.parse(saved) as { role?: string; selectedPaths?: string[]; minutes?: number; interest?: string };
        if (parsed.role && PATHS[parsed.role]) setRole(parsed.role);
        if (Array.isArray(parsed.selectedPaths)) setSelectedPaths(parsed.selectedPaths.filter((item) => Boolean(PATHS[item])).slice(0, 3));
        if (typeof parsed.minutes === "number") setMinutes(parsed.minutes);
        if (typeof parsed.interest === "string") setInterest(parsed.interest);
      }
    } catch { /* The simulator works without browser storage. */ }
    setLoaded(true);
  }, [user?.id]);

  useEffect(() => {
    if (!loaded) return;
    try {
      localStorage.setItem(storageKey(user?.id, "career-path-simulator"), JSON.stringify({ role, selectedPaths, minutes, interest }));
    } catch { /* Saving preferences is optional. */ }
  }, [role, selectedPaths, minutes, interest, loaded, user?.id]);

  const compare = useMemo(() => selectedPaths.map((pathName) => {
    const path = PATHS[pathName] ?? PATHS["Software Developer"]!;
    const matched = path.skills.filter((skill) => profileSkills.some((item) => item.includes(skill.toLowerCase()) || skill.toLowerCase().includes(item)));
    const missing = path.skills.filter((skill) => !matched.includes(skill));
    const overlap = profileSkills.length ? Math.round((matched.length / path.skills.length) * 100) : null;
    const interestFit =
      interest === "building" ? (["Frontend Developer", "Software Developer"].includes(pathName) ? 100 : 55) :
      interest === "data" ? (pathName === "Data Analyst" ? 100 : 45) :
      interest === "intelligence" ? (pathName === "AI/ML Engineer" ? 100 : 45) :
      interest === "quality" ? (pathName === "Software Developer" ? 75 : pathName === "Frontend Developer" ? 65 : 60) : 60;
    return { name: pathName, ...path, matched, missing, overlap, interestFit };
  }).sort((a, b) => (b.interestFit + (b.overlap ?? 0) * 0.35) - (a.interestFit + (a.overlap ?? 0) * 0.35)), [selectedPaths, profile?.skill_interests, interest]);

  const topMatch = compare[0];
  const pathIdeas: Record<string, string> = {
    "Frontend Developer": "Build and deploy an accessible, responsive React website that consumes a real API.",
    "Software Developer": "Build a tested CRUD application with a database, input validation and a clear README.",
    "Data Analyst": "Analyse a public dataset, answer three practical questions and publish a dashboard with limitations.",
    "AI/ML Engineer": "Train and evaluate a baseline ML model, document metrics and publish reproducible steps.",
  };

  return (
    <section className="career-intelligence section">
      <div className="site-container">
        <div className="career-intelligence-heading">
          <div>
            <div className="section-kicker">YOUR CAREER INTELLIGENCE</div>
            <h2>Compare paths before you commit.</h2>
            <p>Explore how different roles align with the skills you already know, what each path asks you to build, and which small next step could help you test your interest. No resume required.</p>
          </div>
          <div className="career-intelligence-progress">
            <span>PATHS IN COMPARISON</span>
            <strong>{selectedPaths.length}/3</strong>
            <div className="career-progress-track"><i style={{ width: `${(selectedPaths.length / 3) * 100}%` }} /></div>
            <small>Choose up to three career paths</small>
          </div>
        </div>
        <div className="career-simulator-layout">
          <div className="career-workspace-card career-simulator-controls">
            <div className="career-workspace-card-title"><span className="career-workspace-icon"><GitCompareArrows size={19}/></span><div><h3>Career Path Simulator</h3><p>Compare options using your profile signals and preferences.</p></div></div>
            <label className="career-field-label" htmlFor="simulator-interest">What kind of work sounds interesting?</label>
            <select id="simulator-interest" className="career-select" value={interest} onChange={(event) => setInterest(event.target.value)}>
              <option value="building">Building apps and digital products</option>
              <option value="data">Finding patterns in data</option>
              <option value="intelligence">Working with AI and intelligent systems</option>
              <option value="quality">Testing, debugging and improving quality</option>
              <option value="exploring">I'm still exploring</option>
            </select>
            <label className="career-field-label simulator-path-label">Choose paths to compare (up to 3)</label>
            <div className="career-simulator-path-options">
              {Object.keys(PATHS).map((pathName) => {
                const checked = selectedPaths.includes(pathName);
                const disabled = !checked && selectedPaths.length >= 3;
                return <label className={`career-simulator-path-option ${checked ? "is-selected" : ""} ${disabled ? "is-disabled" : ""}`} key={pathName}>
                  <input type="checkbox" checked={checked} disabled={disabled} onChange={() => setSelectedPaths((previous) => checked ? previous.filter((item) => item !== pathName) : [...previous, pathName])}/>
                  <span><strong>{pathName}</strong><small>{(PATHS[pathName] ?? PATHS["Software Developer"]!).skills.slice(0, 4).join(" · ")}</small></span>
                </label>;
              })}
            </div>
            <div className="career-study-time"><label htmlFor="simulator-study-minutes">Time available each day</label><select id="simulator-study-minutes" value={minutes} onChange={(event) => setMinutes(Number(event.target.value))}><option value={20}>20 minutes</option><option value={30}>30 minutes</option><option value={45}>45 minutes</option><option value={60}>1 hour</option><option value={90}>90 minutes</option></select></div>
            <p className="career-note">Comparisons are based on the skill interests saved in your profile. They are exploratory signals, not a prediction of job success.</p>
          </div>
          <div className="career-workspace-card career-simulator-results">
            <div className="career-workspace-card-title"><span className="career-workspace-icon"><Target size={19}/></span><div><h3>Your comparison</h3><p>Use these differences to decide what to explore next.</p></div></div>
            {!selectedPaths.length ? <div className="career-simulator-empty"><Compass size={24}/><strong>Choose at least one path</strong><span>Select a career on the left to see its skills, project idea and learning focus.</span></div> : (
              <>
                <div className="career-simulator-cards">
                  {compare.map((item, index) => <article className={`career-simulator-card ${index === 0 ? "is-leading" : ""}`} key={item.name}>
                    <div className="career-simulator-card-top"><span>{index === 0 ? "FIRST TO EXPLORE" : `OPTION ${index + 1}`}</span>{item.overlap !== null ? <strong>{item.overlap}% profile skill overlap</strong> : <strong>Profile not added yet</strong>}</div>
                    <h4>{item.name}</h4><div className="career-simulator-interest-fit">{item.interestFit >= 80 ? "Strong interest alignment" : item.interestFit >= 60 ? "Some interest alignment" : "Explore to test your interest"}</div>
                    <p>{item.summary}</p>
                    <div className="career-simulator-match-track"><i style={{ width: `${item.overlap ?? 0}%` }}/></div>
                    <div className="career-simulator-skill-groups">
                      <div><small>SKILLS ALREADY IN PROFILE</small><div className="career-skill-chips">{item.matched.length ? item.matched.map((skill) => <a className="career-skill-chip matched career-skill-link" key={skill} href={`/guide/skill/${skill.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")}`} title={`Open ${skill} learning guide`}>{skill} <ArrowRight size={11}/></a>) : <span className="career-muted">No matching profile signals yet</span>}</div></div>
                      <div><small>SKILLS TO EXPLORE</small><div className="career-skill-chips">{item.missing.slice(0, 4).map((skill) => <a className="career-skill-chip career-skill-link" key={skill} href={`/guide/skill/${skill.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")}`} title={`Open ${skill} learning guide`}>{skill} <ArrowRight size={11}/></a>)}</div></div>
                    </div>
                    <div className="career-simulator-project"><Lightbulb size={16}/><span><strong>Try a small project</strong>{pathIdeas[item.name]}</span></div>
                    <button type="button" className="career-simulator-target-button" onClick={() => {
                      setRole(item.name);
                      window.dispatchEvent(new CustomEvent("skillora:career-target", { detail: item.name }));
                      window.scrollTo({ top: 0, behavior: "smooth" });
                    }}>{role === item.name ? "Selected for Career Twin" : "Use this as Career Twin target"} <ArrowRight size={15}/></button>
                  </article>)}
                </div>
                <div className="career-simulator-next-step"><BookOpenCheck size={19}/><div><strong>Your next experiment</strong><p>{topMatch ? `Spend ${minutes} minutes a day for one week exploring ${topMatch.name}. ${topMatch.matched.length ? `Start by applying ${topMatch.matched.slice(0, 2).join(" and ")} in a small project.` : "Start with one foundation skill and a beginner project."} Revisit the comparison after you have built or practised something.` : "Choose a path to get a practical next step."}</p></div></div>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}


export function CareerTwinAI() {
  const { user, profile } = useAuth();
  const suggested = profile?.target_role?.toLowerCase().includes("data") ? "Data Analyst" :
    profile?.target_role?.toLowerCase().includes("front") ? "Frontend Developer" :
    profile?.target_role?.toLowerCase().includes("ai") || profile?.target_role?.toLowerCase().includes("machine") ? "AI/ML Engineer" : "Software Developer";
  const [targetRole, setTargetRole] = useState(suggested);
  const [resumeText, setResumeText] = useState("");
  const [resumeFileName, setResumeFileName] = useState("");
  const [resumePages, setResumePages] = useState(0);
  const [parsingResume, setParsingResume] = useState(false);
  const [assessmentSummary, setAssessmentSummary] = useState("");
  const [projects, setProjects] = useState<PortfolioProject[]>([]);
  const [report, setReport] = useState<CareerTwinReport | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const profileSkills = profile?.skill_interests ?? [];

  useEffect(() => {
    const handleCareerTarget = (event: Event) => {
      const nextRole = (event as CustomEvent<string>).detail;
      if (nextRole && PATHS[nextRole]) {
        setTargetRole(nextRole);
        setNotice(`Career Twin target updated to ${nextRole}.`);
      }
    };
    window.addEventListener("skillora:career-target", handleCareerTarget);
    return () => window.removeEventListener("skillora:career-target", handleCareerTarget);
  }, []);

  useEffect(() => {
    try {
      const rawProjects = localStorage.getItem(storageKey(user?.id, "portfolio"));
      if (rawProjects) {
        const parsed = JSON.parse(rawProjects) as PortfolioProject[];
        if (Array.isArray(parsed)) setProjects(parsed);
      }
      const rawAssessments = localStorage.getItem("skillora-placement-practice-v1");
      if (rawAssessments) {
        const saved = JSON.parse(rawAssessments) as {
          attempts?: { area?: string; topic?: string; correct?: number; total?: number; score?: number; points?: number }[];
          topicStats?: Record<string, { correct: number; total: number; seconds: number }>;
          interviewCount?: number;
          communicationCount?: number;
        };
        const attempts = saved.attempts ?? [];
        const topicStats = Object.entries(saved.topicStats ?? {}).map(([topic, stats]) => `${topic}: ${stats.correct}/${stats.total} correct`);
        const attemptSummary = attempts.slice(-12).map((attempt) => `${attempt.area ?? "Practice"} / ${attempt.topic ?? "Mixed"}: ${attempt.correct ?? attempt.points ?? "score not recorded"}${attempt.total ? `/${attempt.total}` : ""}`).join("; ");
        const summary = [
          attempts.length ? `Saved quiz attempts: ${attempts.length}. Recent attempts: ${attemptSummary}` : "",
          topicStats.length ? `Topic performance: ${topicStats.join("; ")}` : "",
          `Mock interview practices: ${saved.interviewCount ?? 0}; communication practices: ${saved.communicationCount ?? 0}.`,
        ].filter(Boolean).join("\n");
        setAssessmentSummary(summary);
      }
    } catch {
      setNotice("Some locally saved portfolio or practice data couldn't be read. You can still provide details manually.");
    }
  }, [user?.id]);

  async function handleResumeUpload(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;
    setError("");
    setNotice("");
    setReport(null);
    if (!/\.pdf$/i.test(file.name) && file.type !== "application/pdf") {
      setError("Please upload your resume as a PDF file. You don't need to paste the resume text.");
      return;
    }
    if (file.size > 10 * 1024 * 1024) {
      setError("This PDF is larger than 10 MB. Please upload a smaller resume file.");
      return;
    }
    setParsingResume(true);
    setResumeText("");
    setResumeFileName("");
    setResumePages(0);
    try {
      const pdfjs = await import("pdfjs-dist/legacy/build/pdf.mjs");
      pdfjs.GlobalWorkerOptions.workerSrc = pdfWorkerUrl;
      const bytes = new Uint8Array(await file.arrayBuffer());
      const pdf = await pdfjs.getDocument({ data: bytes, isEvalSupported: false }).promise;
      if (pdf.numPages > 35) {
        await pdf.destroy();
        throw new Error("This resume PDF has more than 35 pages. Please upload a shorter resume document.");
      }
      const pages: string[] = [];
      for (let pageNumber = 1; pageNumber <= pdf.numPages; pageNumber += 1) {
        const page = await pdf.getPage(pageNumber);
        const content = await page.getTextContent();
        const text = content.items.map((item) => "str" in item ? item.str : "").join(" ");
        pages.push(text);
      }
      await pdf.destroy();
      const extracted = pages.join("\n\n").replace(/[ \t]+\n/g, "\n").replace(/\n{3,}/g, "\n\n").trim();
      if (extracted.length < 80) {
        throw new Error("We couldn't extract readable text from this PDF. It may be a scanned image. Please upload a text-based PDF; scanned-PDF OCR is not enabled yet.");
      }
      setResumeText(extracted.slice(0, 18000));
      setResumeFileName(file.name);
      setResumePages(pages.length);
      setNotice(`Resume PDF processed in this browser (${pages.length} page${pages.length === 1 ? "" : "s"}). Its extracted content is ready for AI analysis.`);
    } catch (cause) {
      setResumeText("");
      setResumeFileName("");
      setResumePages(0);
      setError(cause instanceof Error ? cause.message : "We couldn't read this PDF. Please try another PDF.");
    } finally {
      setParsingResume(false);
    }
  }

  function removeResume() {
    setResumeText("");
    setResumeFileName("");
    setResumePages(0);
    setReport(null);
    setError("");
    setNotice("");
  }

  async function runAnalysis(event: FormEvent) {
    event.preventDefault();
    if (resumeText.trim().length < 80) {
      setError("Upload a readable resume PDF before generating your Career Twin analysis.");
      return;
    }
    setLoading(true);
    setError("");
    setNotice("");
    setReport(null);
    try {
      const result = await generateCareerTwinReport({
        data: {
          targetRole,
          resumeText: resumeText.trim(),
          profileSkills,
          projects: projects.map(({ title, description, tech, repo, demo }) => ({ title, description, tech, repo, demo })),
          assessmentSummary,
        },
      });
      setReport(result);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Career Twin couldn't create the report. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="career-twin-ai career-workspace-card" aria-labelledby="career-twin-ai-title">
      <div className="career-twin-ai-header">
        <span className="career-workspace-icon"><BrainCircuit size={21}/></span>
        <div>
          <span className="career-twin-eyebrow"><Sparkles size={13}/> PERSONALIZED CAREER INTELLIGENCE</span>
          <h2 id="career-twin-ai-title">Meet your AI Career Twin</h2>
          <p>Combine your resume, learner profile, portfolio and Placement Prep history into an evidence-based career plan.</p>
        </div>
      </div>
      <form className="career-twin-form" onSubmit={runAnalysis}>
        <label>Target career
          <select value={targetRole} onChange={(event) => setTargetRole(event.target.value)}>
            {["Software Developer", "Frontend Developer", "Data Analyst", "AI/ML Engineer", "Backend Developer", "Full-stack Developer", "Cloud Engineer", "QA Engineer"].map((role) => <option key={role}>{role}</option>)}
          </select>
        </label>
        <div className="career-twin-upload-field">
          <div className="career-twin-upload-heading">
            <span>Upload your resume PDF</span>
            <span className="career-twin-optional">PDF only · up to 10 MB · text extracted in your browser</span>
          </div>
          <label className={`career-twin-dropzone ${resumeFileName ? "has-file" : ""}`}>
            <input type="file" accept="application/pdf,.pdf" onChange={handleResumeUpload} disabled={parsingResume || loading} />
            {parsingResume ? <LoaderCircle size={25} className="career-twin-spinner"/> : resumeFileName ? <FileText size={25}/> : <Upload size={25}/>}
            <strong>{parsingResume ? "Reading your resume PDF…" : resumeFileName || "Choose your resume PDF"}</strong>
            <span>{parsingResume ? "Extracting selectable text from each page" : resumeFileName ? `${resumePages} page${resumePages === 1 ? "" : "s"} processed · Select to replace the file` : "Click to browse files · No manual text entry required"}</span>
          </label>
          {resumeFileName && <button type="button" className="career-twin-remove-file" onClick={removeResume}><X size={14}/> Remove resume</button>}
          <p className="career-twin-upload-privacy"><CheckCircle2 size={14}/> PDF parsing happens in this browser. Extracted text is sent to Gemini only when you click Generate AI career analysis.</p>
        </div>
        <div className="career-twin-input-grid">
          <div className="career-twin-data-card">
            <strong><Check size={15}/> Learner profile</strong>
            <p>{profileSkills.length ? `${profileSkills.length} profile skills will be included.` : "No saved profile skills found. Add skills to your profile for a more complete analysis."}</p>
          </div>
          <div className="career-twin-data-card">
            <strong><Check size={15}/> Portfolio</strong>
            <p>{projects.length ? `${projects.length} project(s) found in your Skills portfolio.` : "No saved portfolio projects found yet."}</p>
          </div>
        </div>
        <label>Placement Prep results <span className="career-twin-optional">Loaded from local practice history; edit or add context</span>
          <textarea value={assessmentSummary} onChange={(event) => setAssessmentSummary(event.target.value)} rows={3} maxLength={6000} placeholder="Your saved practice results will appear here when available. You can add recent scores and weak topics."/>
        </label>
        {notice && <p className="career-twin-notice" role="status"><AlertCircle size={15}/>{notice}</p>}
        {error && <p className="career-twin-error" role="alert"><AlertCircle size={16}/>{error}</p>}
        <div className="career-twin-form-footer">
          <p>Your supplied text is sent to the configured AI provider for analysis. Avoid adding sensitive information that isn't needed.</p>
          <button className="career-primary-button" type="submit" disabled={loading}>
            {loading ? <><LoaderCircle className="career-twin-spinner" size={17}/> Analyzing evidence…</> : <><Sparkles size={17}/> Generate AI career analysis</>}
          </button>
        </div>
      </form>
      {report && <div className="career-twin-report" aria-live="polite">
        <div className="career-twin-report-title"><div><span className="career-twin-eyebrow">YOUR PERSONALIZED REPORT</span><h3>Career intelligence results</h3></div><span className="career-twin-live-label"><CheckCircle2 size={14}/> AI generated</span></div>
        <p className="career-twin-summary">{report.profileSummary}</p>
        <div className="career-twin-report-grid">
          <section><h4>Strengths with evidence</h4>{report.strengths.map((item, index) => <article className="career-twin-result-item" key={`${item.title}-${index}`}><div><strong>{item.title}</strong><span className={`career-twin-priority ${item.confidence}`}>{item.confidence} confidence</span></div><p>{item.evidence}</p></article>)}</section>
          <section><h4>Skill gaps to work on</h4>{report.gaps.map((item, index) => <article className="career-twin-result-item" key={`${item.skill}-${index}`}><div><strong>{item.skill}</strong><span className={`career-twin-priority ${item.priority}`}>{item.priority} priority</span></div><p>{item.whyItMatters}</p><p><b>Next action:</b> {item.action}</p></article>)}</section>
          <section><h4>Career paths to explore</h4>{report.roleRecommendations.map((item, index) => <article className="career-twin-result-item" key={`${item.role}-${index}`}><div><strong>{item.role}</strong><span className={`career-twin-priority ${item.fit}`}>{item.fit}</span></div><p>{item.reason}</p></article>)}</section>
          <section><h4>Resume improvements</h4>{report.resumeFeedback.map((item, index) => <article className="career-twin-result-item" key={`${item.area}-${index}`}><div><strong>{item.area}</strong><span className={`career-twin-priority ${item.priority}`}>{item.priority}</span></div><p>{item.issue}</p><p><b>Improve:</b> {item.improvement}</p></article>)}</section>
        </div>
        <section className="career-twin-roadmap"><h4>Four-week action plan</h4>{report.roadmap.map((item, index) => <article key={`${item.week}-${index}`}><div><span>{item.week}</span><strong>{item.goal}</strong></div><ul>{item.tasks.map((task, taskIndex) => <li key={`${task}-${taskIndex}`}>{task}</li>)}</ul><p><b>Evidence of progress:</b> {item.successEvidence}</p></article>)}</section>
        <div className="career-twin-next-action"><Target size={18}/><div><strong>Your next best action</strong><p>{report.nextAction}</p></div></div>
        <p className="career-twin-disclaimer">AI-generated guidance can be inaccurate. Verify suggestions against your real experience and target job requirements. Missing evidence does not mean you lack a skill.</p>
      </div>}
    </section>
  );
}

export function ProofPortfolio() {
  const { user } = useAuth();
  const [projects, setProjects] = useState<PortfolioProject[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [form, setForm] = useState({ title: "", description: "", tech: "", repo: "", demo: "" });
  const [error, setError] = useState("");
  useEffect(() => {
    try {
      const saved = localStorage.getItem(storageKey(user?.id, "portfolio"));
      if (saved) {
        const parsed = JSON.parse(saved) as PortfolioProject[];
        if (Array.isArray(parsed)) setProjects(parsed);
      }
    } catch { /* Keep an empty portfolio if storage is unavailable. */ }
    setLoaded(true);
  }, [user?.id]);
  useEffect(() => {
    if (loaded) { try { localStorage.setItem(storageKey(user?.id, "portfolio"), JSON.stringify(projects)); } catch { /* Storage is optional. */ } }
  }, [projects, loaded, user?.id]);
  function addProject(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setError("");
    if (!form.title.trim() || !form.description.trim()) { setError("Add a project title and a short description."); return; }
    for (const url of [form.repo, form.demo].filter(Boolean)) {
      try { const parsed = new URL(url); if (!["http:", "https:"].includes(parsed.protocol)) throw new Error(); }
      catch { setError("Repository and demo links must be valid https:// or http:// URLs."); return; }
    }
    setProjects((previous) => [{ ...form, id: crypto.randomUUID() }, ...previous]);
    setForm({ title: "", description: "", tech: "", repo: "", demo: "" });
  }
  return (
    <section className="section section-alt">
      <div className="site-container">
        <div className="career-intelligence-heading portfolio-heading"><div><div className="section-kicker">PROOF OF SKILLS</div><h2>Build a portfolio with evidence.</h2><p>Collect projects and links you can discuss in interviews. Items are self-reported; links are not independently verified.</p></div><div className="portfolio-count"><Github size={19}/><strong>{projects.length}</strong><span>projects added</span></div></div>
        <div className="portfolio-layout">
          <form className="career-workspace-card portfolio-form" onSubmit={addProject}>
            <h3><Plus size={18}/> Add a project</h3>
            <label>Project name<input required maxLength={90} value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder="e.g. SolarSmart"/></label>
            <label>What did you build?<textarea required maxLength={500} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} placeholder="Problem, your contribution and outcome…" rows={3}/></label>
            <label>Technologies<input maxLength={160} value={form.tech} onChange={(e) => setForm({ ...form, tech: e.target.value })} placeholder="React, TypeScript, Node.js"/></label>
            <label>GitHub repository URL<input type="url" value={form.repo} onChange={(e) => setForm({ ...form, repo: e.target.value })} placeholder="https://github.com/…"/></label>
            <label>Live demo URL<input type="url" value={form.demo} onChange={(e) => setForm({ ...form, demo: e.target.value })} placeholder="https://…"/></label>
            {error && <p className="career-form-error" role="alert">{error}</p>}
            <button className="career-primary-button" type="submit"><Plus size={16}/> Add to portfolio</button>
          </form>
          <div className="portfolio-projects">
            {projects.length === 0 ? <div className="career-workspace-card portfolio-empty"><Github size={25}/><h3>Your portfolio starts here</h3><p>Add a real project, explain your contribution and link your code or demo. This creates a useful project inventory; it does not certify the work.</p></div> : projects.map((project) => <article className="career-workspace-card portfolio-project" key={project.id}>
              <div className="portfolio-project-top"><div><h3>{project.title}</h3>{project.tech && <div className="career-skill-chips">{project.tech.split(",").map((tech) => <span className="career-skill-chip" key={tech.trim()}>{tech.trim()}</span>)}</div>}</div><button type="button" className="portfolio-delete" onClick={() => setProjects((previous) => previous.filter((item) => item.id !== project.id))} aria-label={`Remove ${project.title}`}><Trash2 size={16}/></button></div>
              <p>{project.description}</p><div className="portfolio-links">{project.repo && <a href={project.repo} target="_blank" rel="noreferrer"><Github size={15}/> Repository <ExternalLink size={12}/></a>}{project.demo && <a href={project.demo} target="_blank" rel="noreferrer"><ExternalLink size={15}/> Live demo</a>}</div>
            </article>)}
          </div>
        </div>
      </div>
    </section>
  );
}
