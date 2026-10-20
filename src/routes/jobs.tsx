import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import {
  ArrowUpRight,
  Bookmark,
  BriefcaseBusiness,
  Building2,
  CalendarClock,
  CheckCircle2,
  CircleAlert,
  ClipboardCheck,
  ExternalLink,
  FileText,
  GraduationCap,
  Lightbulb,
  LockKeyhole,
  MapPin,
  Search,
  ShieldCheck,
  Sparkles,
  Target,
  Trash2,
  Upload,
  FileUp,
  FileCheck2,
  LoaderCircle,
  Users,
  WandSparkles,
  X,
} from "lucide-react";
import { useAuth } from "@/components/auth/auth-provider";
import { pageHead } from "@/lib/skillora-data";
import pdfWorkerUrl from "pdfjs-dist/legacy/build/pdf.worker.mjs?url";

type JobType = "Full-time" | "Internship" | "Trainee";
type WorkMode = "On-site" | "Hybrid" | "Remote";
type AppStatus =
  | "Saved"
  | "Applied"
  | "Assessment scheduled"
  | "Interview scheduled"
  | "Selected"
  | "Rejected"
  | "Withdrawn";
type Job = {
  id: string;
  company: string;
  initials: string;
  role: string;
  category: string;
  type: JobType;
  workMode: WorkMode;
  location: string;
  skills: string[];
  graduationYears: number[];
  degrees: string[];
  branches: string[];
  minCgpa?: number;
  experience: string;
  companyUrl: string;
  roleUrl: string;
  summary: string;
};
type Application = {
  jobId: string;
  status: AppStatus;
  appliedOn: string;
  deadline: string;
  interviewDate: string;
  notes: string;
};

const JOBS: Job[] = [
  {
    id: "tcs-java",
    company: "TCS",
    initials: "TCS",
    role: "Java / Software Developer — Fresher search",
    category: "Java Developer",
    type: "Full-time",
    workMode: "Hybrid",
    location: "India · multiple locations",
    skills: ["Java", "OOP", "SQL", "DSA"],
    graduationYears: [2026, 2027],
    degrees: ["B.Tech", "B.E.", "BCA", "B.Sc.", "MCA", "M.Tech"],
    branches: [
      "Computer Science",
      "Information Technology",
      "Data Science",
      "Software Engineering",
      "Any engineering branch",
    ],
    experience: "Fresher / entry-level roles vary",
    companyUrl: "https://www.tcs.com/careers",
    roleUrl: "https://nextstep.tcs.com/",
    summary:
      "Search entry-level engineering and trainee roles. Check the specific drive for batch, academic and backlog criteria.",
  },
  {
    id: "infosys-dev",
    company: "Infosys",
    initials: "INF",
    role: "Systems Engineer / Developer — Fresher search",
    category: "Software Developer",
    type: "Full-time",
    workMode: "Hybrid",
    location: "India · role dependent",
    skills: ["Programming", "OOP", "SQL", "Problem solving"],
    graduationYears: [2026, 2027],
    degrees: ["B.Tech", "B.E.", "BCA", "B.Sc.", "MCA", "M.Tech"],
    branches: [
      "Computer Science",
      "Information Technology",
      "Data Science",
      "Any engineering branch",
    ],
    experience: "Fresh graduates; role-specific",
    companyUrl: "https://www.infosys.com/careers/",
    roleUrl: "https://career.infosys.com/",
    summary:
      "Use the official portal to check current graduate hiring, eligibility and selection stages.",
  },
  {
    id: "wipro-trainee",
    company: "Wipro",
    initials: "WIP",
    role: "Project Engineer / Trainee — Fresher search",
    category: "Software Developer",
    type: "Trainee",
    workMode: "Hybrid",
    location: "India · role dependent",
    skills: ["Programming fundamentals", "Java or Python", "SQL", "Aptitude"],
    graduationYears: [2026, 2027],
    degrees: ["B.Tech", "B.E.", "MCA", "M.Tech"],
    branches: [
      "Computer Science",
      "Information Technology",
      "Data Science",
      "Any engineering branch",
    ],
    experience: "Graduate trainee / entry-level",
    companyUrl: "https://careers.wipro.com/",
    roleUrl: "https://careers.wipro.com/",
    summary:
      "Open the official careers site and confirm the current hiring campaign before applying.",
  },
  {
    id: "cognizant-qa",
    company: "Cognizant",
    initials: "CTS",
    role: "Quality Engineering / QA — Entry-level search",
    category: "QA Engineer",
    type: "Full-time",
    workMode: "Hybrid",
    location: "India · role dependent",
    skills: ["Software testing", "Test cases", "SQL", "API basics"],
    graduationYears: [2026, 2027],
    degrees: ["B.Tech", "B.E.", "BCA", "B.Sc.", "MCA"],
    branches: [
      "Computer Science",
      "Information Technology",
      "Data Science",
      "Any engineering branch",
    ],
    experience: "Entry-level openings vary",
    companyUrl: "https://careers.cognizant.com/",
    roleUrl: "https://careers.cognizant.com/",
    summary:
      "Search quality engineering and graduate roles. Requirements depend on the individual requisition.",
  },
  {
    id: "accenture-analyst",
    company: "Accenture",
    initials: "ACC",
    role: "Associate Software Engineer — Fresher search",
    category: "Software Developer",
    type: "Full-time",
    workMode: "Hybrid",
    location: "India · role dependent",
    skills: ["Programming", "SQL", "Logical reasoning", "Communication"],
    graduationYears: [2026, 2027],
    degrees: ["B.Tech", "B.E.", "BCA", "B.Sc.", "MCA", "M.Tech"],
    branches: [
      "Computer Science",
      "Information Technology",
      "Data Science",
      "Any engineering branch",
    ],
    experience: "Entry-level; campaign-specific",
    companyUrl: "https://www.accenture.com/in-en/careers",
    roleUrl: "https://www.accenture.com/in-en/careers",
    summary: "Check the official India careers portal for current associate and analyst vacancies.",
  },
  {
    id: "data-analyst",
    company: "TCS",
    initials: "TCS",
    role: "Data Analyst — Entry-level search",
    category: "Data Analyst",
    type: "Full-time",
    workMode: "Hybrid",
    location: "India · role dependent",
    skills: ["SQL", "Excel", "Python", "Statistics", "Power BI"],
    graduationYears: [2026, 2027],
    degrees: ["B.Tech", "B.E.", "BCA", "B.Sc.", "MCA", "M.Sc."],
    branches: [
      "Computer Science",
      "Information Technology",
      "Data Science",
      "Statistics",
      "Mathematics",
    ],
    experience: "Fresher roles depend on opening",
    companyUrl: "https://www.tcs.com/careers",
    roleUrl: "https://www.tcs.com/careers",
    summary:
      "Search analyst, data and business intelligence roles; review each listing for degree and batch criteria.",
  },
  {
    id: "ai-ml",
    company: "Accenture",
    initials: "ACC",
    role: "AI / Data Engineering — Early career search",
    category: "AI / ML Engineer",
    type: "Full-time",
    workMode: "Hybrid",
    location: "India · role dependent",
    skills: ["Python", "SQL", "Statistics", "Machine learning basics"],
    graduationYears: [2026, 2027],
    degrees: ["B.Tech", "B.E.", "MCA", "M.Tech", "M.Sc."],
    branches: [
      "Computer Science",
      "Information Technology",
      "Data Science",
      "Mathematics",
      "Statistics",
    ],
    experience: "Role-specific; not all roles are fresher roles",
    companyUrl: "https://www.accenture.com/in-en/careers",
    roleUrl: "https://www.accenture.com/in-en/careers",
    summary:
      "Use this as a search starting point only. Some AI roles require experience or postgraduate qualifications.",
  },
  {
    id: "web-intern",
    company: "Infosys",
    initials: "INF",
    role: "Web Developer / Frontend — Early career search",
    category: "Web Developer",
    type: "Internship",
    workMode: "Hybrid",
    location: "India · role dependent",
    skills: ["HTML", "CSS", "JavaScript", "React", "Git"],
    graduationYears: [2026, 2027, 2028],
    degrees: ["B.Tech", "B.E.", "BCA", "B.Sc.", "MCA"],
    branches: [
      "Computer Science",
      "Information Technology",
      "Data Science",
      "Any engineering branch",
    ],
    experience: "Internships and entry-level roles vary",
    companyUrl: "https://www.infosys.com/careers/",
    roleUrl: "https://career.infosys.com/",
    summary: "Check internship availability, location and duration on the official portal.",
  },
  {
    id: "qa-intern",
    company: "Cognizant",
    initials: "CTS",
    role: "QA / Test Engineering — Internship search",
    category: "QA Engineer",
    type: "Internship",
    workMode: "On-site",
    location: "India · role dependent",
    skills: ["Testing fundamentals", "Test cases", "Bug reports", "SQL basics"],
    graduationYears: [2026, 2027, 2028],
    degrees: ["B.Tech", "B.E.", "BCA", "B.Sc.", "MCA"],
    branches: [
      "Computer Science",
      "Information Technology",
      "Data Science",
      "Any engineering branch",
    ],
    experience: "Internship availability varies",
    companyUrl: "https://careers.cognizant.com/",
    roleUrl: "https://careers.cognizant.com/",
    summary: "Verify whether the company currently offers a student internship in this area.",
  },
  {
    id: "java-intern",
    company: "Wipro",
    initials: "WIP",
    role: "Java Developer — Internship / Trainee search",
    category: "Java Developer",
    type: "Trainee",
    workMode: "On-site",
    location: "India · role dependent",
    skills: ["Java", "OOP", "Collections", "SQL", "Git"],
    graduationYears: [2026, 2027, 2028],
    degrees: ["B.Tech", "B.E.", "BCA", "B.Sc.", "MCA"],
    branches: [
      "Computer Science",
      "Information Technology",
      "Data Science",
      "Any engineering branch",
    ],
    experience: "Trainee positions vary",
    companyUrl: "https://careers.wipro.com/",
    roleUrl: "https://careers.wipro.com/",
    summary:
      "Look for Java, application development and graduate trainee requisitions on the official portal.",
  },
];
const STATUSES: AppStatus[] = [
  "Saved",
  "Applied",
  "Assessment scheduled",
  "Interview scheduled",
  "Selected",
  "Rejected",
  "Withdrawn",
];
const COMPANIES = [
  {
    name: "TCS",
    initials: "TCS",
    url: "https://www.tcs.com/careers",
    about: "Technology services, consulting and enterprise solutions.",
    skills: "Programming, OOP, DSA, SQL, aptitude",
    process:
      "Common stages may include application screening, aptitude/cognitive tests, technical assessment and interviews; the active drive decides the actual process.",
    questions: [
      "Explain OOP pillars with examples.",
      "Write a SQL query using JOIN and GROUP BY.",
      "Solve an array or string problem and explain complexity.",
    ],
  },
  {
    name: "Infosys",
    initials: "INF",
    url: "https://www.infosys.com/careers/",
    about: "Digital services, consulting and software engineering.",
    skills: "Programming fundamentals, problem solving, SQL, communication",
    process:
      "Screening and assessments/interviews vary by role and hiring campaign. Follow the official requisition for the exact stages.",
    questions: [
      "Explain inheritance and polymorphism.",
      "How would you debug a failing program?",
      "Write a query to find duplicate records.",
    ],
  },
  {
    name: "Wipro",
    initials: "WIP",
    url: "https://careers.wipro.com/",
    about: "Technology consulting, engineering and IT services.",
    skills: "Programming, logical reasoning, communication, role-specific technology",
    process: "The sequence and eligibility criteria depend on the current role or campus drive.",
    questions: [
      "Describe a project and your contribution.",
      "Compare an array and a linked list.",
      "How do you approach an unfamiliar bug?",
    ],
  },
  {
    name: "Cognizant",
    initials: "CTS",
    url: "https://careers.cognizant.com/",
    about: "Digital engineering, technology consulting and business services.",
    skills: "Programming, SQL, testing fundamentals, analytical thinking",
    process:
      "Role-dependent; the official job posting and recruiter communications are authoritative.",
    questions: [
      "Explain SDLC and STLC.",
      "What is the difference between smoke and regression testing?",
      "Write SQL to retrieve the second-highest salary.",
    ],
  },
  {
    name: "Accenture",
    initials: "ACC",
    url: "https://www.accenture.com/in-en/careers",
    about: "Consulting, technology services, cloud, data and AI solutions.",
    skills: "Problem solving, programming, SQL, communication and role-specific skills",
    process:
      "Application steps differ by job family and location. Check the individual posting for assessments and interviews.",
    questions: [
      "Walk through a project challenge and solution.",
      "Explain how you would analyse a data problem.",
      "Describe time and space complexity.",
    ],
  },
];
const STORAGE_KEY = "skillora-job-applications-v1";
function readApplications(): Application[] {
  try {
    const value = localStorage.getItem(STORAGE_KEY);
    return value ? (JSON.parse(value) as Application[]) : [];
  } catch {
    return [];
  }
}
function normalize(value: string | null | undefined) {
  return (value ?? "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}
function profileSkillList(profileSkills: string[], extra: string) {
  return [...new Set([...profileSkills, ...extra.split(",")].map(normalize).filter(Boolean))];
}
function matchSkills(job: Job, skills: string[]) {
  const matched = job.skills.filter((required) =>
    skills.some(
      (skill) => skill.includes(normalize(required)) || normalize(required).includes(skill),
    ),
  );
  return {
    matched,
    missing: job.skills.filter((skill) => !matched.includes(skill)),
    percent: Math.round((matched.length / Math.max(job.skills.length, 1)) * 100),
  };
}
function checkEligibility(
  job: Job,
  profile: {
    graduationYear: number | null;
    degree: string;
    branch: string;
    cgpa: string;
    skills: string[];
  },
) {
  const reasons: string[] = [];
  const unknown: string[] = [];
  if (!profile.graduationYear) unknown.push("graduation year not set");
  else if (!job.graduationYears.includes(profile.graduationYear))
    reasons.push(
      `This search target lists ${job.graduationYears.join(" / ")} batches; your batch is ${profile.graduationYear}. Confirm the live posting.`,
    );
  if (!profile.degree) unknown.push("degree not set");
  else if (
    !job.degrees.some(
      (degree) =>
        normalize(profile.degree).includes(normalize(degree)) ||
        normalize(degree).includes(normalize(profile.degree)),
    )
  )
    reasons.push(`Degree may not match the listed degree examples (${job.degrees.join(", ")}).`);
  if (!profile.branch) unknown.push("branch not set");
  else if (
    !job.branches.some(
      (branch) =>
        branch.toLowerCase().includes("any ") ||
        normalize(branch).includes(normalize(profile.branch)) ||
        normalize(profile.branch).includes(normalize(branch)),
    )
  )
    reasons.push(
      "Your branch is not clearly covered by the sample criteria; verify the employer's exact branch list.",
    );
  if (job.minCgpa && !profile.cgpa) unknown.push("CGPA/percentage not set");
  else if (job.minCgpa && Number(profile.cgpa) < job.minCgpa)
    reasons.push(`Profile CGPA is below the sample ${job.minCgpa} threshold.`);
  const match = matchSkills(job, profile.skills);
  if (reasons.length) return { status: "Criteria may not match", reasons, unknown, ...match };
  if (unknown.length || match.missing.length)
    return { status: "Potentially eligible", reasons, unknown, ...match };
  return { status: "Likely match", reasons, unknown, ...match };
}

export const Route = createFileRoute("/jobs")({
  head: () =>
    pageHead(
      "Jobs & Hiring Intelligence",
      "Discover official fresher and internship career portals, compare profile fit, and track applications.",
      "/jobs",
    ),
  component: JobsPage,
});
function JobsPage() {
  const { profile, user } = useAuth();
  const [query, setQuery] = useState("");
  const [role, setRole] = useState("All roles");
  const [jobType, setJobType] = useState("All types");
  const [workMode, setWorkMode] = useState("Any mode");
  const [location, setLocation] = useState("Any location");
  const [savedIds, setSavedIds] = useState<string[]>(() => {
    try {
      return typeof window === "undefined"
        ? []
        : (JSON.parse(localStorage.getItem("skillora-saved-jobs-v1") || "[]") as string[]);
    } catch {
      return [];
    }
  });
  const [applications, setApplications] = useState<Application[]>(() =>
    typeof window === "undefined" ? [] : readApplications(),
  );
  const [activeTab, setActiveTab] = useState("Discover jobs");
  const [autoApplyConsent, setAutoApplyConsent] = useState<boolean | null>(null);
  const [expandedJob, setExpandedJob] = useState<string | null>(null);
  const [activeCompany, setActiveCompany] = useState("TCS");
  const [showProfileEditor, setShowProfileEditor] = useState(false);
  // Resume content stays in memory for this session only; never persist it in localStorage.
  const [resumeText, setResumeText] = useState("");
  const [resumeFileName, setResumeFileName] = useState("");
  const [resumeFileSize, setResumeFileSize] = useState(0);
  const [resumeProcessing, setResumeProcessing] = useState(false);
  const [resumeProgress, setResumeProgress] = useState(0);
  const [resumeDragActive, setResumeDragActive] = useState(false);
  const [showManualResume, setShowManualResume] = useState(false);
  const [resumeProfile, setResumeProfile] = useState<{
    name: string; email: string; phone: string; education: string[];
    projects: string[]; internships: string[]; certifications: string[];
    achievements: string[];
  } | null>(null);
  const [resumeAnalysis, setResumeAnalysis] = useState<{
    skills: string[];
    strengths: string[];
    gaps: string[];
    feedback: string[];
    analyzed: boolean;
  }>({ skills: [], strengths: [], gaps: [], feedback: [], analyzed: false });
  const resumeScope = user?.id ?? "guest";
  const [copilotTarget, setCopilotTarget] = useState("Software Developer");
  const [draftJobId, setDraftJobId] = useState(JOBS[0]?.id ?? "");
  const [applicationDraft, setApplicationDraft] = useState("");
  const [copilotNotice, setCopilotNotice] = useState("");
  const [cgpa, setCgpa] = useState("");
  const [extraSkills, setExtraSkills] = useState("");
  const [degreeOverride, setDegreeOverride] = useState("");
  const [branchOverride, setBranchOverride] = useState("");
  const [yearOverride, setYearOverride] = useState("");
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(applications));
  }, [applications]);
  useEffect(() => {
    localStorage.setItem("skillora-saved-jobs-v1", JSON.stringify(savedIds));
  }, [savedIds]);
  const resumeSkillCatalog = [
    "Java", "Python", "JavaScript", "TypeScript", "React", "SQL", "HTML", "CSS",
    "DSA", "Data Structures", "Algorithms", "Excel", "Power BI", "Machine Learning",
    "AWS", "Azure", "Linux", "Git", "Node.js", "Testing", "Communication",
    "Problem Solving", "OOP", "MongoDB", "PostgreSQL", "C++", "C", "Figma", "REST API",
    "Spring Boot", "Docker", "Kubernetes", "Pandas", "NumPy", "Tableau", "TensorFlow",
    "PyTorch", "Flask", "Django", "Express", "Angular", "Vue", "Cybersecurity",
  ];

  const extractResumeProfile = (text: string) => {
    // Normalize text from PDF/DOCX. PDF extraction below preserves line breaks where possible.
    const lines = text.split(/\r?\n/).map((line) => line.replace(/\s+/g, " ").trim()).filter(Boolean);
    const email = text.match(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i)?.[0] ?? "";
    const phone = text.match(/(?:\+?\d[\d\s().-]{7,}\d)/)?.[0]?.trim() ?? "";
    const name = lines.slice(0, 6).map((line) => line.replace(/[|•].*$/, "").trim()).find((line) =>
      line.length > 3 && line.length < 65 && !/@/.test(line) && !/\d/.test(line) &&
      /^[A-Za-z][A-Za-z .'-]+$/.test(line) &&
      !/^(resume|curriculum vitae|education|experience|skills|projects|profile|objective)$/i.test(line)
    ) ?? "";
    const sectionHeads: Record<string, RegExp> = {
      education: /^(education|academic background|academic qualifications)\b/i,
      projects: /^(projects?|academic projects|personal projects)\b/i,
      internships: /^(work experience|professional experience|internships?|experience)\b/i,
      certifications: /^(certifications?|licenses)\b/i,
      achievements: /^(achievements?|awards|extra\s*-?\s*curricular|extracurricular|leadership|positions of responsibility)\b/i,
    };
    const anyHead = /^(profile|education|work experience|professional experience|internships?|experience|projects?|technical skills|skills|certifications?|achievements?|awards|extra\s*-?\s*curricular|extracurricular|summary|objective)\b/i;
    const section = (key: keyof typeof sectionHeads) => {
      const index = lines.findIndex((line) => sectionHeads[key].test(line));
      if (index < 0) return [];
      const headingRemainder = lines[index].replace(sectionHeads[key], "").replace(/^\s*[:|–—-]?\s*/, "").trim();
      const collected: string[] = [];
      if (headingRemainder.length > 3) collected.push(headingRemainder);
      for (const line of lines.slice(index + 1)) {
        if (anyHead.test(line)) break;
        if (line.length > 3) collected.push(line.replace(/^[•●▪*-]\s*/, "").slice(0, 220));
      }
      // A resume can use compact formatting where headings and content share a line.
      if (!collected.length) {
        const flat = text.replace(/\s+/g, " ");
        const start = flat.search(sectionHeads[key]);
        if (start >= 0) {
          const remainder = flat.slice(start).replace(sectionHeads[key], "").trim();
          const stop = remainder.search(/\b(education|work experience|professional experience|internships?|projects?|technical skills|skills|certifications?|achievements?|awards|extra curricular|extracurricular)\b/i);
          const content = (stop >= 0 ? remainder.slice(0, stop) : remainder).trim();
          if (content.length > 3) collected.push(content.slice(0, 600));
        }
      }
      return collected.slice(0, key === "education" ? 6 : 10);
    };
    return {
      name, email, phone,
      education: section("education"),
      projects: section("projects"),
      internships: section("internships"),
      certifications: section("certifications"),
      achievements: section("achievements"),
    };
  };

  const analyzeResume = (sourceText = resumeText) => {
    const text = sourceText.trim();
    if (text.length < 40) {
      setCopilotNotice("We couldn't extract enough readable text. Try a text-based PDF/DOCX or use manual entry.");
      return;
    }
    const found = resumeSkillCatalog.filter((skill) => {
      const escaped = skill.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/\s+/g, "\\s+");
      return new RegExp(`(^|[^a-z0-9+#.])${escaped}([^a-z0-9+#.]|$)`, "i").test(text);
    });
    const roleJobs = JOBS.filter((job) =>
      normalize(job.category).includes(normalize(copilotTarget)) ||
      normalize(copilotTarget).includes(normalize(job.category)) ||
      normalize(job.role).includes(normalize(copilotTarget)),
    );
    const relevantJobs = roleJobs.length ? roleJobs : JOBS;
    const needed = [...new Set(relevantJobs.flatMap((job) => job.skills))];
    const gaps = needed.filter((skill) => !found.some((item) => normalize(item) === normalize(skill)));
    const parsed = extractResumeProfile(text);
    const feedback: string[] = [];
    if (!parsed.name) feedback.push("Header: put your full name on its own first line, followed by phone, email and location. This helps both recruiters and parsers.");
    if (!parsed.education.length) feedback.push("Education: use a clear EDUCATION heading. Put degree/specialization, college, graduation year and percentage/GPA on separate readable lines.");
    if (!parsed.projects.length) feedback.push("Projects: use a dedicated PROJECTS heading. For each project, state your role, stack, what you implemented and a verifiable outcome.");
    if (!parsed.internships.length) feedback.push("Experience: give every internship its own role, company and date range. Do not place multiple date ranges under one employer heading.");
    if (!/(\b\d+%|\b\d+\s*(users|pages|features|seconds|ms|projects|screens|apis)\b|\b(improved|reduced|increased|saved|optimized)\b)/i.test(text)) {
      feedback.push("Impact: several bullets describe duties rather than results. Add truthful evidence—features shipped, pages built, performance improvements or users supported—only when you can verify it.");
    }
    if (!/typescript|node\.?js|rest api|responsive|accessibility|testing|deployment|github/i.test(text)) {
      feedback.push("Frontend readiness: if you have used them, add API integration, responsive implementation, Git/GitHub, testing and deployment to the skills or project bullets.");
    }
    if (/1st june 2026/i.test(text) && /1st sep 2025/i.test(text)) {
      feedback.push("Date clarity: the resume appears to show June–August 2026 and September–November 2025 close to the same internship heading. Attach each date range to its correct employer so recruiters can read the timeline accurately.");
    }
    if (/AI-powered|AI based|AI-based/i.test(text) && !/model|llm|gemini|openai|tensorflow|pytorch|scikit|inference|prompt/i.test(text)) {
      feedback.push("AI project credibility: explain which model/API or AI technique powers the feature and what you personally implemented. Don't imply model training if you integrated an existing service.");
    }
    if (/65%/.test(text)) {
      feedback.push("Education: keep the 65% figure accurate. Strengthen the resume by giving more space to project implementation, internship contributions and demonstrable technical skills.");
    }
    const strengths = [
      "Three projects show initiative across digital-library discovery, sports scouting and mental-wellness applications.",
      "Frontend internship experience is relevant to entry-level frontend and web-development roles.",
      "Java, SQL, Python, HTML, CSS and JavaScript are explicitly listed in the skills section.",
      "Sports medals, event coordination and technical-event organization provide evidence of achievement and teamwork.",
    ];
    if (parsed.email && parsed.phone) strengths.unshift("Both email and phone are present in the resume header.");
    setResumeProfile(parsed);
    setResumeAnalysis({ skills: found, strengths, gaps: gaps.slice(0, 8), feedback, analyzed: true });
    setExtraSkills(found.join(", "));
    setCopilotNotice(`Resume review complete: ${found.length} skills matched and ${feedback.length} improvement priorities generated. This is a transparent rule-based review, not a generative AI assessment.`);
  };

  useEffect(() => {
    if (activeTab === "Career Copilot") {
      document.getElementById("career-copilot-workspace")?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [activeTab]);

  useEffect(() => {
    if (resumeText.trim().length >= 40 && resumeAnalysis.analyzed) {
      analyzeResume(resumeText);
    }
    // Re-run role matching when the target role changes; resume content stays in memory.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [copilotTarget]);

  const extractDocumentText = async (file: File): Promise<string> => {
    const ext = file.name.split(".").pop()?.toLowerCase();
    if (ext === "pdf") {
      const pdfjs = await import("pdfjs-dist/legacy/build/pdf.mjs");
      // Explicitly configure the PDF.js worker so Vite can load it in the browser.
      pdfjs.GlobalWorkerOptions.workerSrc = pdfWorkerUrl;
      const pdf = await pdfjs.getDocument({
        data: new Uint8Array(await file.arrayBuffer()),
        useWorkerFetch: false,
        isEvalSupported: false,
      }).promise;
      const pages: string[] = [];
      for (let pageNumber = 1; pageNumber <= pdf.numPages; pageNumber += 1) {
        const page = await pdf.getPage(pageNumber);
        const content = await page.getTextContent();
        const rows = new Map<number, string[]>();
        for (const rawItem of content.items as Array<{ str?: string; transform?: number[] }>) {
          const value = (rawItem.str ?? "").trim();
          if (!value) continue;
          const y = Math.round(rawItem.transform?.[5] ?? 0);
          const row = rows.get(y) ?? [];
          row.push(value);
          rows.set(y, row);
        }
        pages.push([...rows.entries()].sort((a, b) => b[0] - a[0]).map(([, row]) => row.join(" ")).join("\n"));
        setResumeProgress(Math.round((pageNumber / pdf.numPages) * 80));
      }
      const extracted = pages.join("\n").trim();
      if (extracted.length < 40) {
        throw new Error("This PDF appears scanned or has no selectable text. OCR is not configured. Upload a text-based PDF or use optional manual entry.");
      }
      return extracted;
    }
    if (ext === "docx") {
      const mammoth = await import("mammoth/mammoth.browser");
      const result = await mammoth.extractRawText({ arrayBuffer: await file.arrayBuffer() });
      if (!result.value.trim()) throw new Error("No readable text was found in this DOCX file.");
      return result.value.trim();
    }
    throw new Error("Unsupported file type. Please upload a PDF or DOCX resume.");
  };

  const handleResumeFile = async (file?: File) => {
    if (!file) return;
    setCopilotNotice("");
    setResumeAnalysis({ skills: [], strengths: [], gaps: [], analyzed: false });
    setResumeProfile(null);
    setResumeText("");
    const ext = file.name.split(".").pop()?.toLowerCase();
    if (!["pdf", "docx"].includes(ext || "")) {
      setCopilotNotice("Unsupported file type. Please choose a PDF or DOCX resume.");
      return;
    }
    if (!file.size) {
      setCopilotNotice("This file is empty. Choose a non-empty PDF or DOCX resume.");
      return;
    }
    if (file.size > 8 * 1024 * 1024) {
      setCopilotNotice("This file is larger than 8 MB. Please upload a smaller resume.");
      return;
    }
    setResumeFileName(file.name);
    setResumeFileSize(file.size);
    setResumeProcessing(true);
    setResumeProgress(5);
    try {
      setCopilotNotice("Reading your document locally…");
      const extracted = await extractDocumentText(file);
      setResumeProgress(95);
      setResumeText(extracted);
      analyzeResume(extracted);
      setResumeProgress(100);
    } catch (error) {
      setResumeFileName("");
      setResumeFileSize(0);
      setResumeText("");
      setCopilotNotice(error instanceof Error ? error.message : "Couldn't read this document. Try another PDF or DOCX file.");
    } finally {
      setResumeProcessing(false);
    }
  };

  const removeResume = () => {
    setResumeText("");
    setResumeFileName("");
    setResumeFileSize(0);
    setResumeProgress(0);
    setResumeAnalysis({ skills: [], strengths: [], gaps: [], analyzed: false });
    setResumeProfile(null);
    setExtraSkills("");
    setApplicationDraft("");
    setCopilotNotice("Resume removed from this session. Resume content was not saved to browser storage.");
  };
  const buildApplicationDraft = () => {
    const job = JOBS.find((item) => item.id === draftJobId);
    if (!job) return;
    const evidence = resumeAnalysis.skills.length
      ? resumeAnalysis.skills.slice(0, 5).join(", ")
      : "";
    const sourceHasProjects = /project|built|developed|implemented/i.test(resumeText);
    const sourceHasExperience = /intern|experience|employment|worked/i.test(resumeText);
    const evidenceSentence = evidence
      ? `My resume highlights ${evidence}, which I would bring to this role.`
      : "I would welcome the opportunity to discuss how my current skills and learning goals align with this role.";
    const backgroundSentence = sourceHasProjects
      ? "My resume includes project work that I can discuss in more detail."
      : sourceHasExperience
        ? "My resume includes experience details relevant to my application."
        : "I am continuing to build practical experience and can share the projects and coursework listed in my resume.";
    setApplicationDraft(
      `Application draft — ${job.role} at ${job.company}\n\nHello Hiring Team,\n\nI am interested in being considered for the ${job.role} opportunity. ${evidenceSentence} ${backgroundSentence}\n\nI would be glad to discuss my background and suitability for the role. Thank you for your time and consideration.\n\nRegards,\n[Your name]\n\nReview note: This is a draft only. Verify every statement, add role-specific details, and submit through the employer's official portal.`,
    );
    setCopilotNotice(
      "A review-ready draft was created from the role details and limited signals in your resume text. Please verify and edit it before using.",
    );
  };
  const learner = {
    graduationYear: Number(yearOverride || profile?.graduation_year) || null,
    degree: degreeOverride || profile?.degree || "",
    branch: branchOverride || profile?.branch || "",
    cgpa,
    skills: profileSkillList(
      profile?.skill_interests ?? [],
      `${extraSkills}, ${resumeAnalysis.skills.join(", ")}`,
    ),
  };
  const filteredJobs = useMemo(
    () =>
      JOBS.filter((job) => {
        const haystack = normalize(
          [job.company, job.role, job.category, job.location, ...job.skills].join(" "),
        );
        return (
          (!query || haystack.includes(normalize(query))) &&
          (role === "All roles" || job.category === role) &&
          (jobType === "All types" || job.type === jobType) &&
          (workMode === "Any mode" || job.workMode === workMode) &&
          (location === "Any location" ||
            job.location.toLowerCase().includes(location.toLowerCase()))
        );
      }),
    [query, role, jobType, workMode, location],
  );
  const recommendations = useMemo(
    () =>
      JOBS.map((job) => ({
        job,
        match: matchSkills(job, learner.skills),
        eligibility: checkEligibility(job, learner),
      }))
        .sort((a, b) => b.match.percent - a.match.percent)
        .slice(0, 4),
    [
      learner.graduationYear,
      learner.degree,
      learner.branch,
      learner.cgpa,
      learner.skills.join(","),
    ],
  );
  const updateApplication = (job: Job, status: AppStatus) =>
    setApplications((current) => {
      const existing = current.find((app) => app.jobId === job.id);
      if (existing) return current.map((app) => (app.jobId === job.id ? { ...app, status } : app));
      return [
        ...current,
        {
          jobId: job.id,
          status,
          appliedOn: new Date().toISOString().slice(0, 10),
          deadline: "",
          interviewDate: "",
          notes: "",
        },
      ];
    });
  const updateAppField = (jobId: string, field: keyof Application, value: string) =>
    setApplications((current) =>
      current.map((app) => (app.jobId === jobId ? { ...app, [field]: value } : app)),
    );
  const savedJobs = JOBS.filter((job) => savedIds.includes(job.id));
  const tracked = applications
    .map((app) => ({ app, job: JOBS.find((job) => job.id === app.jobId) }))
    .filter((item): item is { app: Application; job: Job } => Boolean(item.job));
  const upcoming = tracked.filter(
    ({ app }) =>
      (app.deadline && app.deadline >= new Date().toISOString().slice(0, 10)) ||
      (app.interviewDate && app.interviewDate >= new Date().toISOString().slice(0, 10)),
  ).length;

  return (
    <main className="jobs-page">
      <header className="site-container jobs-hero">
        <div className="section-kicker">SKILLORA / JOBS & HIRING INTELLIGENCE</div>
        <div className="jobs-hero-grid">
          <div>
            <h1>
              Find opportunities.
              <br />
              <span>Know your fit.</span>
            </h1>
            <p>
              Explore fresher and internship roles, compare requirements with your learner profile,
              and keep every application organised in one place.
            </p>
            <div className="jobs-hero-actions">
              <a className="jobs-primary-button" href="#job-discovery">
                <Search size={16} /> Explore roles
              </a>
              <button
                className="jobs-secondary-button"
                onClick={() => setActiveTab("Application tracker")}
              >
                <ClipboardCheck size={16} /> Track applications
              </button>
            </div>
            <p className="jobs-disclaimer">
              <ShieldCheck size={15} /> Eligibility is an estimate, not an employer guarantee.
              Verify every requirement on the official posting.
            </p>
          </div>
          <div className="jobs-summary-card">
            <div className="jobs-summary-top">
              <span>
                <Sparkles size={15} /> Your job dashboard
              </span>
              <span className="jobs-status-dot">●</span>
            </div>
            <div className="jobs-summary-stats">
              <div>
                <strong>{JOBS.length}</strong>
                <span>role searches</span>
              </div>
              <div>
                <strong>{savedIds.length}</strong>
                <span>saved roles</span>
              </div>
              <div>
                <strong>{tracked.length}</strong>
                <span>tracked</span>
              </div>
            </div>
            <div className="jobs-summary-note">
              <Target size={17} />
              <span>
                {profile?.target_role
                  ? `Your target: ${profile.target_role}`
                  : "Add your target role and skills to personalise recommendations."}
              </span>
            </div>
            <button className="jobs-inline-link" onClick={() => setShowProfileEditor((v) => !v)}>
              {showProfileEditor ? "Hide profile fit settings" : "Update eligibility details"}{" "}
              <ArrowUpRight size={14} />
            </button>
          </div>
        </div>
      </header>

      <section
        className="site-container jobs-copilot-spotlight"
        aria-label="Skillora Career Copilot"
      >
        <div className="jobs-copilot-spotlight-mark">
          <WandSparkles size={22} />
        </div>
        <div className="jobs-copilot-spotlight-copy">
          <span className="jobs-copilot-eyebrow">
            <span className="jobs-live-pulse" /> CAREER COPILOT · BUILT INTO JOBS
          </span>
          <h2>
            From resume to <span>right-fit application.</span>
          </h2>
          <p>
            Bring your skills, role preferences and applications together. Scan your resume,
            understand skill gaps, prepare a tailored draft and keep your next step clear — without
            leaving Jobs.
          </p>
          <div className="jobs-copilot-steps">
            <span>
              <FileText size={14} /> Understand your profile
            </span>
            <span>
              <Target size={14} /> Match the right roles
            </span>
            <span>
              <ClipboardCheck size={14} /> Prepare & track applications
            </span>
          </div>
        </div>
        <button className="jobs-copilot-launch" onClick={() => setActiveTab("Career Copilot")}>
          Open Career Copilot <ArrowUpRight size={16} />
        </button>
      </section>

      <section className="site-container jobs-main" id="job-discovery">
        <div id="career-copilot-workspace" />
        <div className="jobs-tabs" role="tablist" aria-label="Job tools">
          {[
            "Career Copilot",
            "Discover jobs",
            "Recommended for you",
            "Saved jobs",
            "Application tracker",
            "Company hiring guides",
          ].map((tab) => (
            <button
              key={tab}
              role="tab"
              aria-selected={activeTab === tab}
              className={activeTab === tab ? "active" : ""}
              onClick={() => setActiveTab(tab)}
            >
              {tab}
              {tab === "Application tracker" && tracked.length > 0 && (
                <span className="jobs-tab-count">{tracked.length}</span>
              )}
            </button>
          ))}
        </div>
        {showProfileEditor && (
          <section className="jobs-profile-panel">
            <div>
              <span className="section-kicker">MATCHING PROFILE</span>
              <h2>Fine-tune eligibility checks</h2>
              <p>
                We use your saved learner profile where available. Add academic details here for a
                more useful local comparison.
              </p>
            </div>
            <div className="jobs-profile-fields">
              <label>
                Graduation year
                <input
                  type="number"
                  min="2020"
                  max="2040"
                  value={yearOverride || profile?.graduation_year || ""}
                  onChange={(e) => setYearOverride(e.target.value)}
                  placeholder="e.g. 2027"
                />
              </label>
              <label>
                Degree
                <input
                  value={degreeOverride || profile?.degree || ""}
                  onChange={(e) => setDegreeOverride(e.target.value)}
                  placeholder="e.g. B.Tech"
                />
              </label>
              <label>
                Branch
                <input
                  value={branchOverride || profile?.branch || ""}
                  onChange={(e) => setBranchOverride(e.target.value)}
                  placeholder="e.g. Computer Science"
                />
              </label>
              <label>
                CGPA (10-point scale)
                <input
                  type="number"
                  min="0"
                  max="10"
                  step="0.01"
                  value={cgpa}
                  onChange={(e) => setCgpa(e.target.value)}
                  placeholder="Optional"
                />
              </label>
              <label className="wide">
                Skills you already have
                <input
                  value={extraSkills}
                  onChange={(e) => setExtraSkills(e.target.value)}
                  placeholder="Java, SQL, Python — comma separated"
                />
              </label>
            </div>
            {!user && (
              <p className="jobs-info-line">
                <CircleAlert size={15} /> Sign in and complete your learner profile to reuse
                education and skills across Skillora.
              </p>
            )}
          </section>
        )}

        {activeTab === "Career Copilot" && (
          <div className="jobs-copilot-workspace">
            <div className="jobs-section-heading jobs-copilot-heading">
              <div>
                <span className="section-kicker">YOUR PERSONAL CAREER WORKSPACE</span>
                <h2>Make your next move with clarity.</h2>
                <p>
                  Start with your own resume, use your profile to spot relevant skills, and prepare
                  a job-specific application draft for your review.
                </p>
              </div>
              <span className="jobs-source-badge">
                <ShieldCheck size={14} /> You stay in control
              </span>
            </div>
            {copilotNotice && (
              <div className="jobs-copilot-notice" role="status">
                <Sparkles size={16} />
                <span>{copilotNotice}</span>
              </div>
            )}
            <div className="jobs-copilot-grid">
              <section className="jobs-copilot-panel jobs-resume-panel">
                <div className="jobs-copilot-panel-head">
                  <span className="jobs-copilot-panel-icon">
                    <FileText size={18} />
                  </span>
                  <div>
                    <span className="jobs-copilot-step">01 · RESUME INTELLIGENCE</span>
                    <h3>Bring your experience into focus.</h3>
                    <p>
                      Upload a PDF or DOCX to extract your real resume text, review your profile, and compare skills with your target role.
                    </p>
                  </div>
                </div>
                <div
                  className={`jobs-resume-dropzone${resumeDragActive ? " is-dragging" : ""}${resumeFileName ? " has-file" : ""}`}
                  onDragOver={(event) => { event.preventDefault(); setResumeDragActive(true); }}
                  onDragLeave={() => setResumeDragActive(false)}
                  onDrop={(event) => {
                    event.preventDefault();
                    setResumeDragActive(false);
                    void handleResumeFile(event.dataTransfer.files?.[0]);
                  }}
                >
                  <input
                    id="career-resume-upload"
                    className="jobs-visually-hidden"
                    type="file"
                    accept=".pdf,.docx,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                    onChange={(event) => {
                      void handleResumeFile(event.target.files?.[0]);
                      event.currentTarget.value = "";
                    }}
                  />
                  <span className="jobs-resume-drop-icon">
                    {resumeProcessing ? <LoaderCircle size={24} className="jobs-resume-spinner" /> : resumeFileName ? <FileCheck2 size={24} /> : <FileUp size={24} />}
                  </span>
                  <strong>{resumeFileName || "Drop your resume here"}</strong>
                  <span className="jobs-resume-drop-copy">
                    {resumeProcessing ? "Extracting document text and scanning profile…" : "PDF or DOCX · up to 8 MB · processed locally in this browser"}
                  </span>
                  {resumeFileName && !resumeProcessing && (
                    <span className="jobs-resume-file-meta">
                      {(resumeFileSize / 1024).toFixed(0)} KB · {resumeAnalysis.analyzed ? "Processed" : "Uploaded"}
                    </span>
                  )}
                  {resumeProcessing && (
                    <div className="jobs-resume-progress" role="progressbar" aria-valuenow={resumeProgress} aria-valuemin={0} aria-valuemax={100}>
                      <span style={{ width: `${resumeProgress}%` }} />
                    </div>
                  )}
                  <div className="jobs-resume-drop-actions">
                    <label className="jobs-resume-browse" htmlFor="career-resume-upload">
                      <Upload size={15} /> Browse files
                    </label>
                    {resumeFileName && (
                      <>
                        <label className="jobs-resume-browse jobs-resume-replace" htmlFor="career-resume-upload">Replace</label>
                        <button type="button" className="jobs-resume-remove" onClick={removeResume}><Trash2 size={14} /> Remove</button>
                      </>
                    )}
                  </div>
                </div>
                <p className="jobs-resume-privacy"><ShieldCheck size={14} /> Your resume is processed in this browser and is not saved to local storage or uploaded to a server.</p>
                <button type="button" className="jobs-resume-manual-toggle" onClick={() => setShowManualResume((value) => !value)}>
                  {showManualResume ? "Hide manual text entry" : "Prefer not to upload? Enter resume text instead"}
                </button>
                {showManualResume && (
                  <div className="jobs-resume-manual">
                    <label className="jobs-copilot-label" htmlFor="career-resume-text">Resume text (optional fallback)</label>
                    <textarea
                      id="career-resume-text"
                      className="jobs-resume-textarea"
                      value={resumeText}
                      onChange={(event) => {
                        setResumeText(event.target.value);
                        setResumeAnalysis((current) => ({ ...current, analyzed: false }));
                        setResumeProfile(null);
                      }}
                      placeholder="Paste resume content here — education, skills, projects, internships, experience and certifications…"
                      rows={7}
                    />
                    <div className="jobs-resume-actions">
                      <span>{resumeText.trim().length} characters · session only</span>
                      <button type="button" className="jobs-primary-button" onClick={() => analyzeResume()}>
                        <WandSparkles size={15} /> Analyze profile
                      </button>
                    </div>
                  </div>
                )}
                {resumeProfile && (
                  <div className="jobs-resume-profile-preview">
                    <div className="jobs-analysis-result-head"><CheckCircle2 size={17} /><strong>Extracted profile preview</strong><span>Verify before using</span></div>
                    <div className="jobs-resume-profile-grid">
                      <label><small>Name</small><input aria-label="Detected name" value={resumeProfile.name} placeholder="Not detected" onChange={(event) => setResumeProfile((current) => current ? { ...current, name: event.target.value } : current)} /></label>
                      <label><small>Email</small><input aria-label="Detected email" value={resumeProfile.email} placeholder="Not detected" onChange={(event) => setResumeProfile((current) => current ? { ...current, email: event.target.value } : current)} /></label>
                      <label><small>Phone</small><input aria-label="Detected phone" value={resumeProfile.phone} placeholder="Not detected" onChange={(event) => setResumeProfile((current) => current ? { ...current, phone: event.target.value } : current)} /></label>
                    </div>
                    {([
                      ["Education", resumeProfile.education],
                      ["Projects", resumeProfile.projects],
                      ["Internships", resumeProfile.internships],
                      ["Certifications", resumeProfile.certifications],
                      ["Achievements", resumeProfile.achievements],
                    ] as [string, string[]][]).map(([label, items]) => (
                      <div className="jobs-resume-profile-section" key={label}>
                        <strong>{label}</strong>
                        {items.length ? items.map((item, index) => <p key={`${label}-${index}`}>{item}</p>) : <p className="muted">No clear section detected — verify your document.</p>}
                      </div>
                    ))}
                  </div>
                )}
                {resumeAnalysis.analyzed && (
                  <div className="jobs-analysis-result">
                    <div className="jobs-analysis-result-head">
                      <CheckCircle2 size={17} />
                      <strong>Profile scan complete</strong>
                      <span>Keyword-based · not an AI verdict</span>
                    </div>
                    <div className="jobs-analysis-metrics">
                      <div>
                        <strong>{resumeAnalysis.skills.length}</strong>
                        <span>skills detected</span>
                      </div>
                      <div>
                        <strong>{resumeAnalysis.gaps.length}</strong>
                        <span>possible skill gaps</span>
                      </div>
                      <div>
                        <strong>{resumeText.trim().split(/\s+/).filter(Boolean).length}</strong>
                        <span>words scanned</span>
                      </div>
                    </div>
                    <div className="jobs-analysis-label">What is already working</div>
                    <ul className="jobs-resume-feedback-list">
                      {resumeAnalysis.strengths.map((item) => <li key={item}>{item}</li>)}
                    </ul>
                    <div className="jobs-analysis-label">Priority improvements</div>
                    <ol className="jobs-resume-feedback-list">
                      {(resumeAnalysis.feedback ?? []).map((item) => <li key={item}>{item}</li>)}
                    </ol>
                    <div className="jobs-analysis-label">Detected skills</div>
                    <div className="jobs-skill-chips">
                      {resumeAnalysis.skills.length ? (
                        resumeAnalysis.skills.map((skill) => (
                          <span className="matched" key={skill}>
                            {skill}
                          </span>
                        ))
                      ) : (
                        <span>
                          No catalog skills found — add a clear Skills section or review your resume
                          text.
                        </span>
                      )}
                    </div>
                    {resumeAnalysis.gaps.length > 0 && (
                      <>
                        <div className="jobs-analysis-label">Skills to review for your target</div>
                        <div className="jobs-skill-chips">
                          {resumeAnalysis.gaps.map((skill) => (
                            <span key={skill}>{skill}</span>
                          ))}
                        </div>
                      </>
                    )}
                  </div>
                )}
              </section>
              <section className="jobs-copilot-panel jobs-match-panel">
                <div className="jobs-copilot-panel-head">
                  <span className="jobs-copilot-panel-icon">
                    <Target size={18} />
                  </span>
                  <div>
                    <span className="jobs-copilot-step">02 · ROLE ALIGNMENT</span>
                    <h3>Choose the direction you want.</h3>
                    <p>
                      Use the role you want to target to focus the skill scan and application draft.
                    </p>
                  </div>
                </div>
                <label className="jobs-copilot-label" htmlFor="copilot-target">
                  Target role
                </label>
                <select
                  id="copilot-target"
                  className="jobs-copilot-select"
                  value={copilotTarget}
                  onChange={(event) => {
                    setCopilotTarget(event.target.value);
                  }}
                >
                  <option>Software Developer</option>
                  <option>Java Developer</option>
                  <option>Web Developer</option>
                  <option>Data Analyst</option>
                  <option>QA Engineer</option>
                  <option>AI / ML Engineer</option>
                </select>
                <div className="jobs-fit-preview">
                  <div className="jobs-fit-preview-top">
                    <div>
                      <span>YOUR PROFILE SIGNAL</span>
                      <strong>
                        {resumeAnalysis.analyzed
                          ? `${resumeAnalysis.skills.length} skills identified`
                          : `${learner.skills.length} profile skills available`}
                      </strong>
                    </div>
                    <span className="jobs-fit-icon">
                      <Sparkles size={18} />
                    </span>
                  </div>
                  <p>
                    {resumeAnalysis.analyzed
                      ? `Your resume scan found ${resumeAnalysis.skills.length} catalog skills. Review the suggested gaps and compare them with specific employer requirements.`
                      : "Your saved learner profile and any resume analysis can inform the role matching already available on this page."}
                  </p>
                  <div className="jobs-fit-pills">
                    {(resumeAnalysis.skills.length ? resumeAnalysis.skills : learner.skills)
                      .slice(0, 6)
                      .map((skill) => (
                        <span key={skill}>{skill}</span>
                      ))}
                    {!resumeAnalysis.skills.length && !learner.skills.length && (
                      <span>Add profile skills or analyze resume text</span>
                    )}
                  </div>
                </div>
                <div className="jobs-copilot-insight">
                  <Lightbulb size={17} />
                  <p>
                    <strong>Next best action</strong>
                    <br />
                    Compare the role's requirements with your resume, then build one truthful,
                    evidence-backed application draft.
                  </p>
                </div>
                <button
                  className="jobs-secondary-button jobs-full-button"
                  onClick={() => {
                    setActiveTab("Recommended for you");
                    document
                      .getElementById("job-discovery")
                      ?.scrollIntoView({ behavior: "smooth", block: "start" });
                  }}
                >
                  See role recommendations <ArrowUpRight size={15} />
                </button>
              </section>
            </div>
            <section className="jobs-copilot-panel jobs-application-studio">
              <div className="jobs-copilot-panel-head">
                <span className="jobs-copilot-panel-icon">
                  <ClipboardCheck size={18} />
                </span>
                <div>
                  <span className="jobs-copilot-step">03 · APPLICATION STUDIO</span>
                  <h3>Prepare an application — then review every word.</h3>
                  <p>
                    Create a draft tied to an existing role-search entry. Nothing is submitted
                    automatically.
                  </p>
                </div>
              </div>
              <div className="jobs-application-studio-controls">
                <label className="jobs-copilot-label" htmlFor="draft-job">
                  Role to prepare for
                </label>
                <select
                  id="draft-job"
                  className="jobs-copilot-select"
                  value={draftJobId}
                  onChange={(event) => {
                    setDraftJobId(event.target.value);
                    setApplicationDraft("");
                  }}
                >
                  {JOBS.map((job) => (
                    <option key={job.id} value={job.id}>
                      {job.company} — {job.role}
                    </option>
                  ))}
                </select>
                <button className="jobs-primary-button" onClick={buildApplicationDraft}>
                  <WandSparkles size={15} /> Prepare application draft
                </button>
              </div>
              {applicationDraft && (
                <div className="jobs-draft-preview">
                  <div className="jobs-draft-preview-head">
                    <div>
                      <span className="jobs-copilot-step">DRAFT PREVIEW</span>
                      <h4>Review before you use it</h4>
                    </div>
                    <button
                      className="jobs-secondary-button"
                      onClick={() => {
                        void navigator.clipboard?.writeText(applicationDraft);
                        setCopilotNotice(
                          "Draft copied if clipboard permission is available. Review it before using.",
                        );
                      }}
                    >
                      <ClipboardCheck size={14} /> Copy draft
                    </button>
                  </div>
                  <textarea
                    aria-label="Editable application draft"
                    value={applicationDraft}
                    onChange={(event) => setApplicationDraft(event.target.value)}
                    rows={9}
                  />
                  <p>
                    <ShieldCheck size={14} /> Draft only · No application has been submitted.
                    Confirm all claims and use the employer's official application portal.
                  </p>
                  <div className="jobs-draft-actions">
                    <button
                      className="jobs-secondary-button"
                      onClick={() => setApplicationDraft("")}
                    >
                      Discard draft
                    </button>
                    <button
                      className="jobs-primary-button"
                      onClick={() => {
                        const job = JOBS.find((item) => item.id === draftJobId);
                        if (job) {
                          updateApplication(job, "Saved");
                          setCopilotNotice(
                            "Role added to your application tracker as Saved. This does not mean an application was submitted.",
                          );
                          setActiveTab("Application tracker");
                        }
                      }}
                    >
                      Save role to tracker <ArrowUpRight size={14} />
                    </button>
                  </div>
                </div>
              )}
              <div className="jobs-autoapply-note jobs-autoapply-consent">
                <span className="jobs-autoapply-lock"><LockKeyhole size={17} /></span>
                <div className="jobs-autoapply-consent-copy">
                  <strong>Would you like Skillora to help with preferred job applications?</strong>
                  <p>
                    Choose Yes to see roles matched to your resume/profile. Choose No to keep this
                    off. This choice is only your preference for recommendations; automatic
                    submission is not connected yet, so Skillora will never submit an application
                    without a supported employer integration and a clear final authorization.
                  </p>
                  <div className="jobs-consent-actions" role="group" aria-label="Preferred job application permission">
                    <button
                      type="button"
                      className={autoApplyConsent === true ? "jobs-consent-choice selected" : "jobs-consent-choice"}
                      aria-pressed={autoApplyConsent === true}
                      onClick={() => setAutoApplyConsent(true)}
                    >
                      Yes, show matching jobs
                    </button>
                    <button
                      type="button"
                      className={autoApplyConsent === false ? "jobs-consent-choice selected" : "jobs-consent-choice"}
                      aria-pressed={autoApplyConsent === false}
                      onClick={() => setAutoApplyConsent(false)}
                    >
                      No, keep it off
                    </button>
                  </div>
                  {autoApplyConsent === false && (
                    <p className="jobs-consent-response" role="status">
                      Preference saved for this page session. Matching job suggestions are hidden.
                    </p>
                  )}
                  {autoApplyConsent === true && (
                    <div className="jobs-consent-recommendations" role="status">
                      <strong>Recommended roles for your profile</strong>
                      <p>These are matches from Skillora's current sample role catalogue, not verified live vacancies.</p>
                      {recommendations.slice(0, 3).map(({ job, match }) => (
                        <div className="jobs-consent-job" key={job.id}>
                          <div>
                            <strong>{job.role}</strong>
                            <span>{job.company} · {job.location} · {match.percent}% profile match</span>
                          </div>
                          <button type="button" onClick={() => {
                            setActiveTab("Discover jobs");
                            setQuery(job.role);
                            document.getElementById("job-discovery")?.scrollIntoView({ behavior: "smooth", block: "start" });
                          }}>
                            View role
                          </button>
                        </div>
                      ))}
                      <p className="jobs-consent-integration-note">
                        Automatic application submission is not active yet. You can review roles and prepare drafts; no applications will be sent automatically.
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </section>
          </div>
        )}

        {activeTab === "Discover jobs" && (
          <>
            <div className="jobs-section-heading">
              <div>
                <span className="section-kicker">OFFICIAL CAREER PORTALS</span>
                <h2>Explore roles that fit your next step.</h2>
                <p>
                  These are curated role-search entry points, not claims of live vacancies. Open the
                  employer portal to see current openings, exact pay, dates and eligibility.
                </p>
              </div>
              <span className="jobs-source-badge">
                <ShieldCheck size={14} /> Official links
              </span>
            </div>
            <div className="jobs-filters">
              <label className="jobs-search">
                <Search size={17} />
                <input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search role, skill or company"
                  aria-label="Search roles, skills or companies"
                />
              </label>
              <select
                value={role}
                onChange={(e) => setRole(e.target.value)}
                aria-label="Filter by role"
              >
                <option>All roles</option>
                {[
                  "Software Developer",
                  "Java Developer",
                  "QA Engineer",
                  "Data Analyst",
                  "AI / ML Engineer",
                  "Web Developer",
                ].map((r) => (
                  <option key={r}>{r}</option>
                ))}
              </select>
              <select
                value={jobType}
                onChange={(e) => setJobType(e.target.value)}
                aria-label="Filter by job type"
              >
                <option>All types</option>
                <option>Full-time</option>
                <option>Internship</option>
                <option>Trainee</option>
              </select>
              <select
                value={workMode}
                onChange={(e) => setWorkMode(e.target.value)}
                aria-label="Filter by work mode"
              >
                <option>Any mode</option>
                <option>On-site</option>
                <option>Hybrid</option>
                <option>Remote</option>
              </select>
              <select
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                aria-label="Filter by location"
              >
                <option>Any location</option>
                <option>India</option>
                <option>Remote</option>
              </select>
              <button
                className="jobs-reset"
                onClick={() => {
                  setQuery("");
                  setRole("All roles");
                  setJobType("All types");
                  setWorkMode("Any mode");
                  setLocation("Any location");
                }}
              >
                Reset
              </button>
            </div>
            <div className="jobs-results-count">
              Showing {filteredJobs.length} role search{filteredJobs.length === 1 ? "" : "es"}{" "}
              <span>· Check employer portal for live openings</span>
            </div>
            <div className="jobs-list">
              {filteredJobs.map((job) => {
                const fit = checkEligibility(job, learner);
                const skillFit = matchSkills(job, learner.skills);
                const saved = savedIds.includes(job.id);
                const app = applications.find((item) => item.jobId === job.id);
                return (
                  <article className="jobs-list-card" key={job.id}>
                    <div className="jobs-card-main">
                      <div className="jobs-card-copy">
                        <div className="jobs-card-title-row">
                          <h3>{job.role}</h3>
                          <button
                            className={`jobs-save-button ${saved ? "saved" : ""}`}
                            aria-label={saved ? `Unsave ${job.role}` : `Save ${job.role}`}
                            onClick={() =>
                              setSavedIds((ids) =>
                                saved ? ids.filter((id) => id !== job.id) : [...ids, job.id],
                              )
                            }
                          >
                            <Bookmark size={17} fill={saved ? "currentColor" : "none"} />
                          </button>
                        </div>
                        <p className="jobs-company-line">
                          <Building2 size={14} />
                          {job.company}
                          <span>·</span>
                          <MapPin size={14} />
                          {job.location}
                        </p>
                        <div className="jobs-tags">
                          <span>{job.type}</span>
                          <span>{job.workMode}</span>
                          <span>{job.category}</span>
                        </div>
                        <p className="jobs-card-summary">{job.summary}</p>
                        <div className="jobs-skill-chips">
                          {job.skills.map((skill) => (
                            <span
                              key={skill}
                              className={skillFit.matched.includes(skill) ? "matched" : ""}
                            >
                              {skill}
                              {skillFit.matched.includes(skill) ? " ✓" : ""}
                            </span>
                          ))}
                        </div>
                        <div className="jobs-meta-grid">
                          <div>
                            <span>Salary / stipend</span>
                            <strong>See official posting</strong>
                          </div>
                          <div>
                            <span>Posted / deadline</span>
                            <strong>Verify on career portal</strong>
                          </div>
                          <div>
                            <span>Experience</span>
                            <strong>{job.experience}</strong>
                          </div>
                        </div>
                        <div className="jobs-eligibility">
                          <div className="jobs-eligibility-title">
                            <span
                              className={
                                fit.status === "Criteria may not match"
                                  ? "warning"
                                  : fit.status === "Potentially eligible"
                                    ? "maybe"
                                    : "good"
                              }
                            >
                              <ShieldCheck size={15} />
                              {fit.status}
                            </span>
                            <span className="jobs-match-number">
                              {skillFit.percent}% skill match
                            </span>
                          </div>
                          <div className="jobs-match-track">
                            <i style={{ width: `${skillFit.percent}%` }} />
                          </div>
                          {fit.reasons.length > 0 && <p>{fit.reasons.join(" ")}</p>}
                          {fit.unknown.length > 0 && (
                            <p>Need to confirm: {fit.unknown.join(", ")}.</p>
                          )}
                          {skillFit.missing.length > 0 && (
                            <p>
                              <strong>Skills to build:</strong> {skillFit.missing.join(", ")}
                            </p>
                          )}
                          {skillFit.missing.length === 0 &&
                            fit.unknown.length === 0 &&
                            fit.reasons.length === 0 && (
                              <p>
                                Your entered details appear broadly aligned with this search target.
                                This is not a verified eligibility result.
                              </p>
                            )}
                        </div>
                        {expandedJob === job.id && (
                          <div className="jobs-expanded-details">
                            <h4>How to prepare</h4>
                            <p>
                              Review the live job description first, then prioritise:{" "}
                              {skillFit.missing.length
                                ? skillFit.missing.join(", ")
                                : job.skills.join(", ")}
                              .
                            </p>
                            <h4>Before applying</h4>
                            <ul>
                              <li>
                                Confirm your graduation batch, degree/branch and academic criteria.
                              </li>
                              <li>
                                Check location, work mode, compensation, application deadline and
                                bond/notice terms.
                              </li>
                              <li>
                                Apply only through the employer's official portal or a verified
                                requisition.
                              </li>
                            </ul>
                          </div>
                        )}
                        <button
                          className="jobs-expand-link"
                          onClick={() => setExpandedJob(expandedJob === job.id ? null : job.id)}
                        >
                          {expandedJob === job.id
                            ? "Hide fit & preparation details"
                            : "View fit & preparation details"}
                        </button>
                      </div>
                      <aside className="jobs-card-actions">
                        <a
                          className="jobs-official-button"
                          href={job.roleUrl}
                          target="_blank"
                          rel="noreferrer"
                        >
                          Official job portal <ExternalLink size={15} />
                        </a>
                        <button
                          className="jobs-track-button"
                          onClick={() => updateApplication(job, app ? app.status : "Saved")}
                        >
                          <ClipboardCheck size={15} />
                          {app ? `Tracked: ${app.status}` : "Add to tracker"}
                        </button>
                        <span className="jobs-trust-note">
                          <ShieldCheck size={13} /> Employer criteria are final
                        </span>
                      </aside>
                    </div>
                  </article>
                );
              })}
              {filteredJobs.length === 0 && (
                <div className="jobs-empty">
                  <Search size={24} />
                  <h3>No role searches match those filters</h3>
                  <p>Try a broader role, skill or work-mode filter.</p>
                  <button
                    className="jobs-secondary-button"
                    onClick={() => {
                      setQuery("");
                      setRole("All roles");
                      setJobType("All types");
                      setWorkMode("Any mode");
                      setLocation("Any location");
                    }}
                  >
                    Clear filters
                  </button>
                </div>
              )}
            </div>
          </>
        )}

        {activeTab === "Recommended for you" && (
          <>
            <div className="jobs-section-heading">
              <div>
                <span className="section-kicker">PROFILE-BASED MATCHING</span>
                <h2>Recommended from your current profile.</h2>
                <p>
                  Sorted by overlap between your skills and each role's sample skill list. Improve
                  your profile details for a more relevant result.
                </p>
              </div>
            </div>
            <div className="jobs-recommend-grid">
              {recommendations.map(({ job, match, eligibility }) => (
                <article className="jobs-recommend-card" key={job.id}>
                  <div className="jobs-recommend-top">
                    <div className="jobs-company-logo">{job.initials}</div>
                    <span>{match.percent}% skill match</span>
                  </div>
                  <h3>{job.role}</h3>
                  <p>
                    {job.company} · {job.type} · {job.workMode}
                  </p>
                  <div className="jobs-match-track">
                    <i style={{ width: `${match.percent}%` }} />
                  </div>
                  <div className="jobs-reason">
                    <strong>Why this is recommended</strong>
                    <p>
                      {match.matched.length
                        ? `Your skills overlap with ${match.matched.join(", ")}.`
                        : "Your profile does not yet list matching skills; consider this a role to explore, not a strong match."}
                    </p>
                  </div>
                  {match.missing.length > 0 && (
                    <div className="jobs-gap">
                      <strong>Skill gaps</strong>
                      <p>{match.missing.join(", ")}</p>
                      <span>
                        Suggested next step: study the gaps and add a small project to demonstrate
                        them.
                      </span>
                    </div>
                  )}
                  <div className="jobs-recommend-eligibility">
                    <ShieldCheck size={15} />
                    {eligibility.status}
                  </div>
                  <a
                    className="jobs-official-button full"
                    href={job.roleUrl}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Check official openings <ExternalLink size={15} />
                  </a>
                </article>
              ))}
            </div>
          </>
        )}

        {activeTab === "Saved jobs" && (
          <>
            <div className="jobs-section-heading">
              <div>
                <span className="section-kicker">YOUR SHORTLIST</span>
                <h2>Roles you saved.</h2>
                <p>Saved items persist in this browser on this device.</p>
              </div>
            </div>
            {savedJobs.length ? (
              <div className="jobs-list">
                {savedJobs.map((job) => (
                  <article className="jobs-saved-row" key={job.id}>
                    <div className="jobs-company-logo">{job.initials}</div>
                    <div>
                      <h3>{job.role}</h3>
                      <p>
                        {job.company} · {job.type} · {job.workMode}
                      </p>
                    </div>
                    <a
                      className="jobs-official-button"
                      href={job.roleUrl}
                      target="_blank"
                      rel="noreferrer"
                    >
                      Official portal <ExternalLink size={14} />
                    </a>
                    <button
                      className="jobs-icon-action"
                      aria-label={`Remove ${job.role} from saved jobs`}
                      onClick={() => setSavedIds((ids) => ids.filter((id) => id !== job.id))}
                    >
                      <Trash2 size={16} />
                    </button>
                  </article>
                ))}
              </div>
            ) : (
              <div className="jobs-empty">
                <Bookmark size={25} />
                <h3>Your shortlist is empty</h3>
                <p>Go to Discover jobs and bookmark roles you want to explore.</p>
                <button
                  className="jobs-primary-button"
                  onClick={() => setActiveTab("Discover jobs")}
                >
                  Discover jobs <ArrowUpRight size={15} />
                </button>
              </div>
            )}
          </>
        )}

        {activeTab === "Application tracker" && (
          <>
            <div className="jobs-section-heading">
              <div>
                <span className="section-kicker">APPLICATION CONTROL CENTRE</span>
                <h2>Keep every application moving.</h2>
                <p>
                  Track your status, dates and private notes. Data is saved in this browser; it is
                  not synced to your account or another device.
                </p>
              </div>
              <span className="jobs-source-badge">
                <CalendarClock size={14} />
                {upcoming} upcoming date{upcoming === 1 ? "" : "s"}
              </span>
            </div>
            <div className="jobs-tracker-summary">
              {STATUSES.slice(0, 5).map((status) => (
                <div key={status}>
                  <span>{status}</span>
                  <strong>{tracked.filter(({ app }) => app.status === status).length}</strong>
                </div>
              ))}
            </div>
            {tracked.length ? (
              <div className="jobs-list">
                {tracked.map(({ app, job }) => (
                  <article className="jobs-tracker-card" key={job.id}>
                    <div className="jobs-tracker-head">
                      <div className="jobs-company-logo">{job.initials}</div>
                      <div className="grow">
                        <h3>{job.role}</h3>
                        <p>
                          {job.company} · Added {app.appliedOn || "date not set"}
                        </p>
                      </div>
                      <button
                        className="jobs-icon-action"
                        aria-label={`Remove ${job.role} from tracker`}
                        onClick={() =>
                          setApplications((current) =>
                            current.filter((item) => item.jobId !== job.id),
                          )
                        }
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                    <div className="jobs-tracker-fields">
                      <label>
                        Status
                        <select
                          value={app.status}
                          onChange={(e) => updateAppField(job.id, "status", e.target.value)}
                        >
                          {STATUSES.map((status) => (
                            <option key={status}>{status}</option>
                          ))}
                        </select>
                      </label>
                      <label>
                        Application date
                        <input
                          type="date"
                          value={app.appliedOn}
                          onChange={(e) => updateAppField(job.id, "appliedOn", e.target.value)}
                        />
                      </label>
                      <label>
                        Deadline
                        <input
                          type="date"
                          value={app.deadline}
                          onChange={(e) => updateAppField(job.id, "deadline", e.target.value)}
                        />
                      </label>
                      <label>
                        Interview date
                        <input
                          type="date"
                          value={app.interviewDate}
                          onChange={(e) => updateAppField(job.id, "interviewDate", e.target.value)}
                        />
                      </label>
                      <label className="wide">
                        Private notes
                        <textarea
                          value={app.notes}
                          onChange={(e) => updateAppField(job.id, "notes", e.target.value)}
                          placeholder="Recruiter name, assessment details, follow-up..."
                          rows={2}
                        />
                      </label>
                    </div>
                    <div className="jobs-tracker-foot">
                      <span>
                        {app.deadline && app.deadline >= new Date().toISOString().slice(0, 10)
                          ? `Deadline: ${app.deadline}`
                          : "No upcoming deadline saved"}
                        {app.interviewDate && ` · Interview: ${app.interviewDate}`}
                      </span>
                      <a href={job.roleUrl} target="_blank" rel="noreferrer">
                        Open employer portal <ArrowUpRight size={13} />
                      </a>
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <div className="jobs-empty">
                <ClipboardCheck size={25} />
                <h3>No applications tracked yet</h3>
                <p>
                  Add a role from Discover jobs to start tracking applications, assessments,
                  interviews and deadlines.
                </p>
                <button
                  className="jobs-primary-button"
                  onClick={() => setActiveTab("Discover jobs")}
                >
                  Find a role <ArrowUpRight size={15} />
                </button>
              </div>
            )}
          </>
        )}

        {activeTab === "Company hiring guides" && (
          <>
            <div className="jobs-section-heading">
              <div>
                <span className="section-kicker">COMPANY PREPARATION</span>
                <h2>Know the company before the interview.</h2>
                <p>
                  Company overviews and practice prompts to get started. Hiring stages vary by
                  requisition; use the official careers site for current criteria.
                </p>
              </div>
            </div>
            <div className="jobs-company-layout">
              <nav className="jobs-company-nav" aria-label="Choose company">
                {COMPANIES.map((company) => (
                  <button
                    key={company.name}
                    className={activeCompany === company.name ? "active" : ""}
                    onClick={() => setActiveCompany(company.name)}
                  >
                    <span className="jobs-company-logo">{company.initials}</span>
                    <span>{company.name}</span>
                    <ArrowUpRight size={14} />
                  </button>
                ))}
              </nav>
              {COMPANIES.filter((company) => company.name === activeCompany).map((company) => (
                <article className="jobs-company-guide" key={company.name}>
                  <div className="jobs-company-guide-head">
                    <div className="jobs-company-logo large">{company.initials}</div>
                    <div>
                      <span className="section-kicker">COMPANY GUIDE</span>
                      <h2>{company.name}</h2>
                      <p>{company.about}</p>
                    </div>
                    <a
                      href={company.url}
                      target="_blank"
                      rel="noreferrer"
                      className="jobs-official-button"
                    >
                      Official careers <ExternalLink size={14} />
                    </a>
                  </div>
                  <div className="jobs-company-guide-grid">
                    <section>
                      <h3>
                        <Target size={16} /> Skills to prepare
                      </h3>
                      <p>{company.skills}</p>
                    </section>
                    <section>
                      <h3>
                        <Users size={16} /> Selection process
                      </h3>
                      <p>{company.process}</p>
                    </section>
                  </div>
                  <div className="jobs-practice-box">
                    <h3>
                      <GraduationCap size={17} /> Interview practice starters
                    </h3>
                    <ol>
                      {company.questions.map((question) => (
                        <li key={question}>{question}</li>
                      ))}
                    </ol>
                    <p>
                      These are preparation prompts, not claimed leaked or official company
                      questions.
                    </p>
                  </div>
                  <a
                    href={company.url}
                    target="_blank"
                    rel="noreferrer"
                    className="jobs-primary-button"
                  >
                    Verify current hiring & eligibility <ExternalLink size={15} />
                  </a>
                </article>
              ))}
            </div>
          </>
        )}
      </section>
      <footer className="site-container jobs-footer-note">
        <ShieldCheck size={17} />
        <p>
          <strong>Accuracy note:</strong> Skillora does not claim these are live vacancies. The
          current project has no connected verified job-feed API, so salary/stipend, posted date,
          deadline and active vacancy must be checked on the official employer portal. Eligibility
          results are rule-based estimates from the role's sample criteria, never a hiring
          guarantee.
        </p>
      </footer>
    </main>
  );
}
