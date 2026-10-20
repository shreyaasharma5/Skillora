import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  BookOpen,
  Brain,
  Building2,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  CircleHelp,
  Clock3,
  Code2,
  ExternalLink,
  FileText,
  Flag,
  Gauge,
  GraduationCap,
  MessageCircle,
  Mic,
  Play,
  RotateCcw,
  Send,
  ShieldCheck,
  Sparkles,
  Target,
  Trophy,
  Users,
} from "lucide-react";
import { pageHead } from "@/lib/skillora-data";
import { FinalCTA } from "@/components/skillora/site-shell";

export const Route = createFileRoute("/placement-prep")({
  head: () =>
    pageHead(
      "Placement Preparation | Skillora",
      "Practice aptitude, technical concepts, company preparation, interviews and full-length placement mocks.",
      "/placement-prep",
    ),
  component: Page,
});

type Area = "Aptitude" | "Reasoning" | "Verbal" | "Technical";
type Question = {
  id: string;
  area: Area;
  topic: string;
  prompt: string;
  options: string[];
  answer: number;
  explanation: string;
  shortcut: string;
  difficulty: "Easy" | "Medium" | "Hard";
};
type Attempt = {
  id: string;
  date: string;
  label: string;
  correct: number;
  total: number;
  duration: number;
  area: string;
  wrongTopics: string[];
};
type SavedState = {
  attempts: Attempt[];
  topicStats: Record<string, { correct: number; total: number; seconds: number }>;
  interviewCount: number;
  communicationCount: number;
};

const QUESTIONS: Question[] = [
  {
    id: "q1",
    area: "Aptitude",
    topic: "Percentages",
    prompt: "A value increases from 800 to 920. What is the percentage increase?",
    options: ["12%", "15%", "18%", "20%"],
    answer: 1,
    explanation: "Increase = 920 − 800 = 120. Percentage increase = (120 / 800) × 100 = 15%.",
    shortcut:
      "For percentage change, divide the difference by the original value, not the new value.",
    difficulty: "Easy",
  },
  {
    id: "q2",
    area: "Aptitude",
    topic: "Time and Work",
    prompt:
      "A can finish a task in 12 days and B in 6 days. Working together, how many days will they need?",
    options: ["3 days", "4 days", "6 days", "9 days"],
    answer: 1,
    explanation:
      "A's rate is 1/12 and B's is 1/6. Together: 1/12 + 2/12 = 1/4 task per day, so 4 days.",
    shortcut: "Add work rates (1/days), then take the reciprocal.",
    difficulty: "Medium",
  },
  {
    id: "q3",
    area: "Aptitude",
    topic: "Probability",
    prompt:
      "A fair six-sided die is rolled once. What is the probability of getting an even number?",
    options: ["1/6", "1/3", "1/2", "2/3"],
    answer: 2,
    explanation:
      "Even outcomes are 2, 4 and 6: three favourable outcomes out of six. Probability = 3/6 = 1/2.",
    shortcut: "Probability = favourable outcomes / total equally likely outcomes.",
    difficulty: "Easy",
  },
  {
    id: "q4",
    area: "Reasoning",
    topic: "Number Series",
    prompt: "Find the next number: 3, 8, 15, 24, 35, __",
    options: ["42", "46", "48", "50"],
    answer: 2,
    explanation: "Differences are 5, 7, 9, 11. The next difference is 13, so 35 + 13 = 48.",
    shortcut:
      "Check the differences between adjacent terms before looking for a more complex pattern.",
    difficulty: "Medium",
  },
  {
    id: "q5",
    area: "Reasoning",
    topic: "Syllogisms",
    prompt:
      "Statements: All developers are problem-solvers. Some students are developers. Which conclusion follows?",
    options: [
      "All students are problem-solvers",
      "Some students are problem-solvers",
      "No students are problem-solvers",
      "All problem-solvers are students",
    ],
    answer: 1,
    explanation:
      "The students who are developers must also be problem-solvers. Therefore, some students are problem-solvers.",
    shortcut: "Only infer what must be true from the statements; do not reverse an implication.",
    difficulty: "Medium",
  },
  {
    id: "q6",
    area: "Reasoning",
    topic: "Arrangements",
    prompt: "M is taller than N. N is taller than P. Who is the shortest?",
    options: ["M", "N", "P", "Cannot say"],
    answer: 2,
    explanation: "The order is M > N > P, so P is the shortest.",
    shortcut: "Translate comparison statements into a simple ordered chain.",
    difficulty: "Easy",
  },
  {
    id: "q7",
    area: "Verbal",
    topic: "Grammar",
    prompt: "Choose the grammatically correct sentence.",
    options: [
      "Each of the candidates have arrived.",
      "Each of the candidates has arrived.",
      "Each candidates has arrived.",
      "Each of candidates have arrived.",
    ],
    answer: 1,
    explanation: "Each is singular and takes the singular verb 'has'.",
    shortcut: "Words such as each, every and everyone usually take singular verbs.",
    difficulty: "Easy",
  },
  {
    id: "q8",
    area: "Verbal",
    topic: "Vocabulary",
    prompt: "Choose the closest meaning of 'concise'.",
    options: ["Confusing", "Brief and clear", "Highly technical", "Uncertain"],
    answer: 1,
    explanation: "Concise means expressing something clearly in few words.",
    shortcut: "Use the surrounding context when an unfamiliar word appears in a sentence.",
    difficulty: "Easy",
  },
  {
    id: "q9",
    area: "Verbal",
    topic: "Comprehension",
    prompt:
      "A report says a pilot reduced processing time, but the sample was small. What is the most careful conclusion?",
    options: [
      "The change will work for everyone",
      "The pilot proves the system is perfect",
      "The result is promising but needs more testing",
      "The report has no value",
    ],
    answer: 2,
    explanation:
      "A small sample can suggest a positive result, but more evidence is needed before generalising.",
    shortcut: "Distinguish evidence from claims that go beyond the evidence.",
    difficulty: "Medium",
  },
  {
    id: "q10",
    area: "Technical",
    topic: "Java / OOP",
    prompt:
      "Which OOP principle lets a subclass provide its own implementation of a parent method?",
    options: ["Encapsulation", "Method overriding", "Constructor chaining", "Data hiding"],
    answer: 1,
    explanation:
      "Method overriding lets a subclass implement an inherited instance method with the same signature.",
    shortcut:
      "Overriding is runtime polymorphism; overloading uses the same method name with different parameter lists.",
    difficulty: "Medium",
  },
  {
    id: "q11",
    area: "Technical",
    topic: "SQL",
    prompt: "Which SQL clause filters grouped results after aggregate functions are calculated?",
    options: ["WHERE", "ORDER BY", "HAVING", "DISTINCT"],
    answer: 2,
    explanation: "HAVING filters groups after GROUP BY. WHERE filters rows before grouping.",
    shortcut: "Remember: WHERE → GROUP BY → HAVING → ORDER BY.",
    difficulty: "Medium",
  },
  {
    id: "q12",
    area: "Technical",
    topic: "DBMS",
    prompt: "Which property ensures a transaction is all-or-nothing?",
    options: ["Consistency", "Isolation", "Atomicity", "Durability"],
    answer: 2,
    explanation:
      "Atomicity means either every operation in a transaction succeeds or none of them do.",
    shortcut: "ACID: Atomicity, Consistency, Isolation, Durability.",
    difficulty: "Easy",
  },
  {
    id: "q13",
    area: "Technical",
    topic: "Operating Systems",
    prompt: "Which scheduling algorithm gives each ready process a fixed time slice?",
    options: ["FCFS", "Round Robin", "Shortest Job First", "Priority only"],
    answer: 1,
    explanation: "Round Robin cycles through ready processes and gives each a time quantum.",
    shortcut: "A time quantum is the key clue for Round Robin scheduling.",
    difficulty: "Medium",
  },
  {
    id: "q14",
    area: "Technical",
    topic: "Computer Networks",
    prompt: "Which protocol provides reliable, ordered delivery using a connection?",
    options: ["UDP", "IP", "TCP", "DNS"],
    answer: 2,
    explanation:
      "TCP establishes a connection and provides reliable, ordered byte-stream delivery.",
    shortcut:
      "TCP prioritises reliability; UDP has lower overhead without built-in delivery guarantees.",
    difficulty: "Easy",
  },
  {
    id: "q15",
    area: "Aptitude",
    topic: "Profit and Loss",
    prompt: "An item bought for ₹500 is sold for ₹600. What is the profit percentage?",
    options: ["10%", "15%", "20%", "25%"],
    answer: 2,
    explanation: "Profit = ₹100. Profit percentage = 100/500 × 100 = 20%.",
    shortcut: "Profit percentage is calculated on cost price unless the question says otherwise.",
    difficulty: "Easy",
  },
];

const COMPANIES = [
  {
    name: "TCS",
    role: "NQT / graduate hiring",
    url: "https://www.tcs.com/careers",
    stages: [
      "Check current drive and eligibility",
      "Quantitative, reasoning and verbal practice",
      "Programming fundamentals and coding",
      "Interview preparation",
    ],
    note: "The exact test format and eligibility depend on the active hiring drive. Verify the current notice before preparing to a fixed pattern.",
  },
  {
    name: "Infosys",
    role: "Graduate / Systems Engineer roles",
    url: "https://career.infosys.com/",
    stages: [
      "Review the specific role and batch criteria",
      "Aptitude and analytical reasoning",
      "Programming / technical assessment where required",
      "Technical and HR interview practice",
    ],
    note: "Selection stages differ by role and campaign; this is a preparation checklist, not a confirmed current test pattern.",
  },
  {
    name: "Wipro",
    role: "Early-career / trainee roles",
    url: "https://careers.wipro.com/",
    stages: [
      "Find the active graduate requisition",
      "Aptitude and communication practice",
      "Programming and core CS revision",
      "Interview and project walkthrough",
    ],
    note: "Use the active requisition to confirm rounds, allowed languages and academic criteria.",
  },
  {
    name: "Cognizant",
    role: "Graduate / quality / software roles",
    url: "https://careers.cognizant.com/",
    stages: [
      "Confirm role-specific eligibility",
      "Reasoning and communication practice",
      "Technical / coding assessment if listed",
      "Technical, project and HR questions",
    ],
    note: "Assessment platforms and rounds may change between roles and hiring periods.",
  },
  {
    name: "Accenture",
    role: "Entry-level / associate roles",
    url: "https://www.accenture.com/in-en/careers",
    stages: [
      "Read the current job description",
      "Cognitive and communication practice if applicable",
      "Technical assessment based on the role",
      "Interview and scenario-based questions",
    ],
    note: "Do not treat this checklist as an official or guaranteed current selection sequence.",
  },
];

const TABS = [
  { id: "overview", label: "Overview", icon: Gauge },
  { id: "arena", label: "Aptitude & reasoning", icon: Brain },
  { id: "coding", label: "Coding & technical", icon: Code2 },
  { id: "companies", label: "Company tracks", icon: Building2 },
  { id: "interview", label: "Interview studio", icon: MessageCircle },
  { id: "communication", label: "Communication", icon: Mic },
  { id: "mocks", label: "Full-length mocks", icon: Clock3 },
  { id: "analytics", label: "Analytics", icon: BarChart3 },
] as const;
type TabId = (typeof TABS)[number]["id"];
const EMPTY_STATE: SavedState = {
  attempts: [],
  topicStats: {},
  interviewCount: 0,
  communicationCount: 0,
};
const STORAGE_KEY = "skillora-placement-practice-v1";

function Page() {
  const [activeTab, setActiveTab] = useState<TabId>("overview");
  const [saved, setSaved] = useState<SavedState>(EMPTY_STATE);
  const [hydrated, setHydrated] = useState(false);
  const [area, setArea] = useState<Area>("Aptitude");
  const [mode, setMode] = useState<"learn" | "practice" | "timed">("learn");
  const [questionIndex, setQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [revealed, setRevealed] = useState(false);
  const [quizStartedAt, setQuizStartedAt] = useState<number | null>(null);
  const [secondsLeft, setSecondsLeft] = useState(300);
  const [quizFinished, setQuizFinished] = useState(false);
  const [difficulty, setDifficulty] = useState("All levels");
  const [companyIndex, setCompanyIndex] = useState(0);
  const [checkedStages, setCheckedStages] = useState<Record<string, boolean>>({});
  const [interviewType, setInterviewType] = useState("Technical");
  const [projectName, setProjectName] = useState("");
  const [projectStack, setProjectStack] = useState("React, TypeScript, Supabase");
  const [interviewQuestion, setInterviewQuestion] = useState(
    "Explain a technical challenge you solved and how you approached it.",
  );
  const [interviewAnswer, setInterviewAnswer] = useState("");
  const [interviewFeedback, setInterviewFeedback] = useState("");
  const [communicationType, setCommunicationType] = useState("Self-introduction");
  const [communicationAnswer, setCommunicationAnswer] = useState("");
  const [communicationFeedback, setCommunicationFeedback] = useState("");
  const [codingLanguage, setCodingLanguage] = useState("Java");
  const [codingTopic, setCodingTopic] = useState("Arrays & strings");
  const [codingDraft, setCodingDraft] = useState("");
  const [codingChecklist, setCodingChecklist] = useState<Record<string, boolean>>({});

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) setSaved({ ...EMPTY_STATE, ...(JSON.parse(raw) as SavedState) });
    } catch {
      /* Start with a clean local practice profile if storage is unavailable. */
    }
    setHydrated(true);
  }, []);
  useEffect(() => {
    if (hydrated) {
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(saved));
      } catch {
        /* Storage may be disabled. */
      }
    }
  }, [saved, hydrated]);
  useEffect(() => {
    if (!quizStartedAt || quizFinished || mode !== "timed") return;
    if (secondsLeft <= 0) {
      finishQuiz(true);
      return;
    }
    const timer = window.setTimeout(() => setSecondsLeft((s) => Math.max(0, s - 1)), 1000);
    return () => window.clearTimeout(timer);
    // The countdown intentionally ticks once per second and reads the latest answers.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [quizStartedAt, quizFinished, mode, secondsLeft]);

  const quizQuestions = useMemo(() => {
    const pool = QUESTIONS.filter(
      (q) =>
        (activeTab === "coding" ? q.area === "Technical" : q.area === area) &&
        (difficulty === "All levels" || q.difficulty === difficulty),
    );
    return pool.length ? pool : QUESTIONS.filter((q) => q.area === area);
  }, [area, difficulty, activeTab]);
  const currentQuestion = quizQuestions[questionIndex % quizQuestions.length];
  const allAttempts = saved.attempts;
  const overallAccuracy = allAttempts.length
    ? Math.round(
        (allAttempts.reduce((sum, a) => sum + a.correct, 0) /
          allAttempts.reduce((sum, a) => sum + a.total, 0)) *
          100,
      )
    : 0;
  const answeredCount = Object.keys(answers).filter((id) =>
    quizQuestions.some((q) => q.id === id),
  ).length;
  const lastAttempt = allAttempts[0];
  const weakTopics = Object.entries(saved.topicStats)
    .filter(([, s]) => s.total > 0)
    .map(([topic, s]) => ({
      topic,
      accuracy: Math.round((s.correct / s.total) * 100),
      averageSeconds: Math.round(s.seconds / s.total),
    }))
    .sort((a, b) => a.accuracy - b.accuracy)
    .slice(0, 4);
  const firstWeakTopic = weakTopics[0];
  const selectedCompany = COMPANIES[companyIndex] ?? COMPANIES[0]!;

  function startQuiz(nextMode: "learn" | "practice" | "timed", nextArea = area, mock = false) {
    setArea(nextArea);
    setMode(nextMode);
    setActiveTab(mock ? "mocks" : nextArea === "Technical" ? "coding" : "arena");
    setQuestionIndex(0);
    setAnswers({});
    setRevealed(false);
    setQuizFinished(false);
    setSecondsLeft(mock ? 900 : 300);
    setQuizStartedAt(nextMode === "timed" || mock ? Date.now() : null);
    setDifficulty("All levels");
  }
  function finishQuiz(auto = false) {
    if (quizFinished) return;
    setQuizFinished(true);
    const pool = activeTab === "mocks" ? QUESTIONS.slice(0, 10) : quizQuestions;
    const correct = pool.filter((q) => answers[q.id] === q.answer).length;
    const wrongTopics = pool.filter((q) => answers[q.id] !== q.answer).map((q) => q.topic);
    const elapsed = quizStartedAt
      ? Math.max(1, Math.round((Date.now() - quizStartedAt) / 1000))
      : 0;
    const attempt: Attempt = {
      id: `${Date.now()}`,
      date: new Date().toISOString(),
      label: activeTab === "mocks" ? "Full-length mock" : `${area} ${mode}`,
      correct,
      total: pool.length,
      duration: elapsed,
      area: activeTab === "mocks" ? "Mixed mock" : area,
      wrongTopics,
    };
    setSaved((prev) => {
      const stats = { ...prev.topicStats };
      pool.forEach((q) => {
        const old = stats[q.topic] || { correct: 0, total: 0, seconds: 0 };
        stats[q.topic] = {
          correct: old.correct + (answers[q.id] === q.answer ? 1 : 0),
          total: old.total + 1,
          seconds: old.seconds + Math.max(1, Math.round(elapsed / pool.length)),
        };
      });
      return { ...prev, attempts: [attempt, ...prev.attempts].slice(0, 50), topicStats: stats };
    });
    if (auto)
      setInterviewFeedback(
        "Time is up. Your answers have been submitted and saved to local practice analytics.",
      );
  }
  function selectAnswer(index: number) {
    if (revealed || quizFinished || !currentQuestion) return;
    setAnswers((prev) => ({ ...prev, [currentQuestion.id]: index }));
  }
  function nextQuestion() {
    setQuestionIndex((i) => Math.min(i + 1, activeQuestionList.length - 1));
    setRevealed(false);
  }
  function resetQuiz() {
    setQuizStartedAt(null);
    setQuizFinished(false);
    setAnswers({});
    setQuestionIndex(0);
    setRevealed(false);
  }

  function createInterviewFeedback() {
    const text = interviewAnswer.trim();
    if (!text) {
      setInterviewFeedback(
        "Write an answer first. Try using Situation → Action → Result for experience questions.",
      );
      return;
    }
    const lower = text.toLowerCase();
    const points = [
      text.length >= 100,
      /because|so that|therefore|which meant|result(ed)? in/.test(lower),
      /i (built|implemented|designed|debugged|learned|measured|tested|used|solved)/.test(lower),
      /for example|specifically|such as/.test(lower),
    ].filter(Boolean).length;
    const tips = [];
    if (text.length < 100)
      tips.push("Add more detail: context, your individual contribution and the outcome.");
    if (!/because|so that|therefore|which meant|result(ed)? in/.test(lower))
      tips.push("Explain the reasoning behind your decision and its impact.");
    if (!/i (built|implemented|designed|debugged|learned|measured|tested|used|solved)/.test(lower))
      tips.push("Make your personal contribution explicit with action verbs.");
    if (!/for example|specifically|such as/.test(lower))
      tips.push("Include one concrete example, trade-off or measurable result.");
    if (
      interviewType === "Project" &&
      projectName.trim() &&
      !lower.includes(projectName.toLowerCase())
    )
      tips.push(`Connect the answer to your project, ${projectName}, if it is relevant.`);
    if (
      interviewType === "Technical" &&
      !/complexity|edge case|test|trade.off|alternative/.test(lower)
    )
      tips.push(
        "For a technical answer, mention edge cases, testing or an alternative you considered.",
      );
    setInterviewFeedback(
      `Practice feedback (rule-based, not an AI interviewer score): ${points}/4 answer-structure signals detected. ${tips.length ? tips.join(" ") : "Good structure signals. Now practise a concise delivery and be ready to explain each technical decision with a follow-up example."}`,
    );
    setSaved((prev) => ({ ...prev, interviewCount: prev.interviewCount + 1 }));
  }
  function createCommunicationFeedback() {
    const text = communicationAnswer.trim();
    if (!text) {
      setCommunicationFeedback("Write a response first so the checklist can review it.");
      return;
    }
    const sentences = text.split(/[.!?]+/).filter((s) => s.trim()).length;
    const words = text.split(/\s+/).filter(Boolean).length;
    const repeated = /\b(very very|basically basically|i am having|myself [A-Z])/i.test(text);
    const tips = [];
    if (words < 35) tips.push("Add enough detail to make your point understandable.");
    if (words > 180) tips.push("Try shortening it and keep one main idea per sentence.");
    if (sentences < 2 && words > 25)
      tips.push("Break the answer into shorter sentences for clarity.");
    if (repeated) tips.push("Review repeated wording and use direct, natural phrasing.");
    if (!/because|for example|so|therefore|result/i.test(text))
      tips.push("Where appropriate, connect your point to a reason or example.");
    setCommunicationFeedback(
      `${words} words · approximately ${sentences} sentences. ${tips.length ? tips.join(" ") : "The response has a useful length. Read it aloud and check that each sentence communicates one clear idea."} This is a simple writing checklist, not an accent or fluency judgement.`,
    );
    setSaved((prev) => ({ ...prev, communicationCount: prev.communicationCount + 1 }));
  }

  const activeQuestionList = activeTab === "mocks" ? QUESTIONS.slice(0, 10) : quizQuestions;
  const displayedQuestion =
    activeTab === "mocks"
      ? activeQuestionList[Math.min(questionIndex, activeQuestionList.length - 1)]
      : currentQuestion;
  const mockCorrect = activeQuestionList.filter((q) => answers[q.id] === q.answer).length;
  const minutes = Math.floor(secondsLeft / 60)
    .toString()
    .padStart(2, "0");
  const seconds = (secondsLeft % 60).toString().padStart(2, "0");

  return (
    <>
      <main className="placement-page">
        <section className="site-container placement-hero">
          <div className="placement-hero-copy">
            <div className="section-kicker">
              <Sparkles size={14} /> SKILLORA / PLACEMENT PREP
            </div>
            <h1>
              Prepare with purpose.
              <br />
              <span>Improve with proof.</span>
            </h1>
            <p>
              Practice the skills recruiters assess, rehearse interviews, take timed mocks and turn
              every mistake into your next learning step.
            </p>
            <div className="placement-hero-actions">
              <button className="placement-primary" onClick={() => setActiveTab("arena")}>
                Start practicing <ArrowRight size={16} />
              </button>
              <button className="placement-secondary" onClick={() => setActiveTab("mocks")}>
                Take a mock test <Clock3 size={16} />
              </button>
            </div>
            <div className="placement-trust-row">
              <span>
                <Check size={14} /> Progress saved on this browser
              </span>
              <span>
                <ShieldCheck size={14} /> Honest practice feedback
              </span>
            </div>
          </div>
          <div className="placement-hero-card">
            <div className="placement-hero-card-top">
              <span>
                <Target size={16} /> YOUR PREP SNAPSHOT
              </span>
              <span className="placement-live-dot">LOCAL</span>
            </div>
            <div className="placement-readiness-number">
              {overallAccuracy}
              <small>%</small>
            </div>
            <p>
              Practice accuracy{" "}
              {allAttempts.length
                ? "across completed attempts"
                : "will appear after your first attempt"}
            </p>
            <div className="placement-progress-track">
              <i style={{ width: `${overallAccuracy}%` }} />
            </div>
            <div className="placement-mini-stats">
              <div>
                <strong>{allAttempts.length}</strong>
                <span>Attempts</span>
              </div>
              <div>
                <strong>{saved.interviewCount}</strong>
                <span>Interview drills</span>
              </div>
              <div>
                <strong>{saved.communicationCount}</strong>
                <span>Writing drills</span>
              </div>
            </div>
          </div>
        </section>

        <section className="site-container placement-dashboard">
          <div className="placement-section-heading">
            <div>
              <span className="section-kicker">YOUR PREPARATION WORKSPACE</span>
              <h2>One place. Seven ways to get job-ready.</h2>
              <p>
                Choose a practice area. Your attempts and topic history stay saved in this browser.
              </p>
            </div>
            <div className="placement-attempt-chip">
              <Trophy size={16} />
              {allAttempts.length} completed attempts
            </div>
          </div>
          <nav className="placement-tabs" aria-label="Placement preparation sections">
            {TABS.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  className={activeTab === tab.id ? "active" : ""}
                  onClick={() => {
                    setActiveTab(tab.id);
                    setInterviewFeedback("");
                    setCommunicationFeedback("");
                  }}
                >
                  <Icon size={16} />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </nav>

          {activeTab === "overview" && (
            <div className="placement-overview">
              <div className="placement-overview-grid">
                <button
                  className="placement-feature-card"
                  onClick={() => {
                    setActiveTab("arena");
                    setMode("learn");
                  }}
                >
                  <span className="placement-feature-icon blue">
                    <Brain size={21} />
                  </span>
                  <span className="placement-feature-title">Aptitude & reasoning arena</span>
                  <span className="placement-feature-desc">
                    Learn concepts, practise topic-wise questions and attempt timed sets with
                    solutions.
                  </span>
                  <span className="placement-feature-bottom">
                    Learn → Practice → Test <ArrowUpRight size={15} />
                  </span>
                </button>
                <button className="placement-feature-card" onClick={() => setActiveTab("coding")}>
                  <span className="placement-feature-icon purple">
                    <Code2 size={21} />
                  </span>
                  <span className="placement-feature-title">Coding & technical lab</span>
                  <span className="placement-feature-desc">
                    Java, Python, C++, SQL, DSA and core CS concept checks.
                  </span>
                  <span className="placement-feature-bottom">
                    Choose a topic <ArrowUpRight size={15} />
                  </span>
                </button>
                <button
                  className="placement-feature-card"
                  onClick={() => setActiveTab("companies")}
                >
                  <span className="placement-feature-icon amber">
                    <Building2 size={21} />
                  </span>
                  <span className="placement-feature-title">Company preparation</span>
                  <span className="placement-feature-desc">
                    Round-wise preparation checklists for major recruiters with official links.
                  </span>
                  <span className="placement-feature-bottom">
                    Explore tracks <ArrowUpRight size={15} />
                  </span>
                </button>
                <button
                  className="placement-feature-card"
                  onClick={() => setActiveTab("interview")}
                >
                  <span className="placement-feature-icon green">
                    <MessageCircle size={21} />
                  </span>
                  <span className="placement-feature-title">Interview studio</span>
                  <span className="placement-feature-desc">
                    Practise technical, HR and project questions and get structured feedback.
                  </span>
                  <span className="placement-feature-bottom">
                    Rehearse an answer <ArrowUpRight size={15} />
                  </span>
                </button>
                <button
                  className="placement-feature-card"
                  onClick={() => setActiveTab("communication")}
                >
                  <span className="placement-feature-icon pink">
                    <Mic size={21} />
                  </span>
                  <span className="placement-feature-title">Communication practice</span>
                  <span className="placement-feature-desc">
                    Improve introductions, grammar, professional writing and clarity.
                  </span>
                  <span className="placement-feature-bottom">
                    Build clarity <ArrowUpRight size={15} />
                  </span>
                </button>
                <button className="placement-feature-card" onClick={() => setActiveTab("mocks")}>
                  <span className="placement-feature-icon cyan">
                    <Clock3 size={21} />
                  </span>
                  <span className="placement-feature-title">Full-length mock tests</span>
                  <span className="placement-feature-desc">
                    Mixed timed assessment with answer navigation and a results report.
                  </span>
                  <span className="placement-feature-bottom">
                    Start a mock <ArrowUpRight size={15} />
                  </span>
                </button>
              </div>
              <div className="placement-next-step">
                <div className="placement-next-icon">
                  <Target size={22} />
                </div>
                <div>
                  <span className="section-kicker">YOUR NEXT BEST STEP</span>
                  <h3>
                    {firstWeakTopic
                      ? `Revisit ${firstWeakTopic.topic}`
                      : "Start with a short diagnostic"}
                  </h3>
                  <p>
                    {firstWeakTopic
                      ? `Current accuracy is ${firstWeakTopic.accuracy}% across saved attempts. Review the concept, then retry similar questions.`
                      : "Take a practice set to create your first performance baseline. Skillora will use your saved attempts to surface weaker topics."}
                  </p>
                </div>
                <button
                  className="placement-secondary"
                  onClick={() =>
                    startQuiz(
                      "practice",
                      firstWeakTopic
                        ? QUESTIONS.find((q) => q.topic === firstWeakTopic.topic)?.area ||
                            "Aptitude"
                        : "Aptitude",
                    )
                  }
                >
                  Start now <ArrowRight size={15} />
                </button>
              </div>
              <div className="placement-disclaimer">
                <ShieldCheck size={16} />
                <p>
                  Company stages and eligibility change by hiring drive. Official employer postings
                  are the source of truth. Practice scores are learning signals, not a hiring
                  prediction.
                </p>
              </div>
            </div>
          )}

          {(activeTab === "arena" || activeTab === "coding" || activeTab === "mocks") && (
            <section className="placement-practice-panel">
              <div className="placement-panel-header">
                <div>
                  <span className="section-kicker">
                    {activeTab === "mocks"
                      ? "MIXED ASSESSMENT"
                      : activeTab === "coding"
                        ? "TECHNICAL CONCEPT CHECK"
                        : "TOPIC-WISE PRACTICE"}
                  </span>
                  <h2>
                    {activeTab === "mocks"
                      ? "Full-length placement mock"
                      : activeTab === "coding"
                        ? "Coding & technical assessment lab"
                        : "Learn it. Practise it. Test it."}
                  </h2>
                  <p>
                    {activeTab === "mocks"
                      ? "Ten mixed questions across aptitude, reasoning, verbal and core technical concepts. This is a practice mock, not an employer's official test."
                      : activeTab === "coding"
                        ? "Start with concept checks and structured coding prompts. Code execution is not connected in this build, so the editor is a saved draft—not a compiler."
                        : "Read the concept, answer a question, then review the explanation and shortcut."}
                  </p>
                </div>
                {quizStartedAt && !quizFinished && (
                  <div className={`placement-timer ${secondsLeft < 60 ? "urgent" : ""}`}>
                    <Clock3 size={17} />
                    {minutes}:{seconds}
                  </div>
                )}
              </div>
              {activeTab === "coding" && (
                <div className="placement-coding-controls">
                  <label>
                    Language
                    <select
                      value={codingLanguage}
                      onChange={(e) => setCodingLanguage(e.target.value)}
                    >
                      {["Java", "Python", "C++", "SQL"].map((x) => (
                        <option key={x}>{x}</option>
                      ))}
                    </select>
                  </label>
                  <label>
                    Topic
                    <select value={codingTopic} onChange={(e) => setCodingTopic(e.target.value)}>
                      {[
                        "Arrays & strings",
                        "Hash maps",
                        "Sorting & searching",
                        "SQL queries",
                        "OOP",
                        "DBMS",
                        "Operating systems",
                        "Computer networks",
                      ].map((x) => (
                        <option key={x}>{x}</option>
                      ))}
                    </select>
                  </label>
                  <label>
                    Concept quiz
                    <select
                      value={area}
                      onChange={(e) => {
                        setArea(e.target.value as Area);
                        resetQuiz();
                      }}
                    >
                      {["Technical", "Aptitude", "Reasoning", "Verbal"].map((x) => (
                        <option key={x}>{x}</option>
                      ))}
                    </select>
                  </label>
                </div>
              )}
              {activeTab === "arena" && (
                <div className="placement-practice-controls">
                  <div className="placement-segmented">
                    {(["learn", "practice", "timed"] as const).map((x) => (
                      <button
                        key={x}
                        className={mode === x ? "active" : ""}
                        onClick={() => startQuiz(x, area)}
                      >
                        {x === "learn" ? "Learn" : x === "practice" ? "Practice" : "Timed test"}
                      </button>
                    ))}
                  </div>
                  <label>
                    Practice area
                    <select
                      value={area}
                      onChange={(e) => {
                        setArea(e.target.value as Area);
                        resetQuiz();
                      }}
                    >
                      {["Aptitude", "Reasoning", "Verbal", "Technical"].map((x) => (
                        <option key={x}>{x}</option>
                      ))}
                    </select>
                  </label>
                  <label>
                    Difficulty
                    <select
                      value={difficulty}
                      onChange={(e) => {
                        setDifficulty(e.target.value);
                        resetQuiz();
                      }}
                    >
                      {["All levels", "Easy", "Medium", "Hard"].map((x) => (
                        <option key={x}>{x}</option>
                      ))}
                    </select>
                  </label>
                </div>
              )}
              {activeTab === "mocks" && (
                <div className="placement-mock-intro">
                  <span>
                    <FileText size={16} /> 10 questions
                  </span>
                  <span>
                    <Clock3 size={16} /> 15-minute timer
                  </span>
                  <span>
                    <Flag size={16} /> Navigate and review
                  </span>
                  <button
                    className="placement-primary small"
                    onClick={() => {
                      setActiveTab("mocks");
                      setArea("Aptitude");
                      setMode("timed");
                      setQuestionIndex(0);
                      setAnswers({});
                      setQuizFinished(false);
                      setSecondsLeft(900);
                      setQuizStartedAt(Date.now());
                    }}
                  >
                    Start / restart mock <Play size={14} />
                  </button>
                </div>
              )}
              {activeTab === "coding" && (
                <div className="placement-coding-prompt">
                  <div>
                    <span className="placement-question-tag">
                      PRACTICE PROMPT · {codingLanguage}
                    </span>
                    <h3>
                      {codingTopic === "SQL queries"
                        ? "Find the second-highest salary"
                        : codingTopic === "OOP"
                          ? "Model a payment method using polymorphism"
                          : codingTopic === "DBMS"
                            ? "Explain how a transaction maintains consistency"
                            : `Solve a ${codingTopic.toLowerCase()} problem`}
                    </h3>
                    <p>
                      {codingTopic === "SQL queries"
                        ? "Given an Employee table with salary values, write a query that returns the second-highest distinct salary. Think about duplicates and missing results."
                        : codingTopic === "OOP"
                          ? "Define a common payment interface and two implementations. Explain why the caller should depend on the interface."
                          : codingTopic === "DBMS"
                            ? "Describe a transaction that updates two related records. Explain what should happen if the second update fails."
                            : "Write your approach, account for edge cases, and state the expected time and space complexity. Use the quiz below to revise the underlying concepts."}
                    </p>
                    <div className="placement-test-cases">
                      <strong>Review checklist</strong>
                      {[
                        "Understand input constraints and edge cases",
                        "Choose an appropriate data structure / query",
                        "Explain time and space complexity or query behaviour",
                        "Test normal, boundary and empty-input cases",
                      ].map((item) => (
                        <label key={item}>
                          <input
                            type="checkbox"
                            checked={!!codingChecklist[item]}
                            onChange={(e) =>
                              setCodingChecklist((prev) => ({ ...prev, [item]: e.target.checked }))
                            }
                          />
                          {item}
                        </label>
                      ))}
                    </div>
                  </div>
                  <div className="placement-code-editor">
                    <div className="placement-editor-bar">
                      <span>{codingLanguage} · draft editor</span>
                      <button onClick={() => setCodingDraft("")}>
                        <RotateCcw size={13} /> Clear
                      </button>
                    </div>
                    <textarea
                      value={codingDraft}
                      onChange={(e) => setCodingDraft(e.target.value)}
                      placeholder={
                        codingLanguage === "Java"
                          ? "// Write your approach here\nclass Solution {\n    // ...\n}"
                          : codingLanguage === "Python"
                            ? "# Write your approach here\ndef solve():\n    pass"
                            : codingLanguage === "SQL"
                              ? "-- Write your query here\nSELECT ...;"
                              : "// Write your approach here"
                      }
                      spellCheck={false}
                    />
                    <button
                      className="placement-secondary full"
                      onClick={() => {
                        try {
                          window.localStorage.setItem("skillora-coding-draft", codingDraft);
                        } catch {}
                      }}
                    >
                      <CheckCircle2 size={15} /> Save draft on this browser
                    </button>
                    <p>
                      Automated compilation, runtime diagnostics and hidden test-case evaluation
                      require a connected code-execution service; this editor does not claim to run
                      code.
                    </p>
                  </div>
                </div>
              )}
              {quizFinished ? (
                <div className="placement-result-card">
                  <div className="placement-result-icon">
                    <Trophy size={25} />
                  </div>
                  <span className="section-kicker">ATTEMPT COMPLETE</span>
                  <h3>
                    {mockCorrect}/{activeQuestionList.length} correct ·{" "}
                    {Math.round((mockCorrect / activeQuestionList.length) * 100)}%
                  </h3>
                  <p>
                    Your result has been saved to this browser. Review the topics below and practise
                    the ones you missed.
                  </p>
                  <div className="placement-result-topics">
                    {activeQuestionList
                      .filter((q) => answers[q.id] !== q.answer)
                      .map((q) => (
                        <span key={q.id}>{q.topic}</span>
                      ))}
                  </div>
                  <div className="placement-result-actions">
                    <button
                      className="placement-primary"
                      onClick={() =>
                        startQuiz(
                          activeTab === "mocks" ? "timed" : "practice",
                          area,
                          activeTab === "mocks",
                        )
                      }
                    >
                      Try again <RotateCcw size={15} />
                    </button>
                    <button
                      className="placement-secondary"
                      onClick={() => setActiveTab("analytics")}
                    >
                      View analytics <BarChart3 size={15} />
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  {displayedQuestion && (
                    <div className="placement-question-card">
                      <div className="placement-question-meta">
                        <span>
                          {displayedQuestion.area} · {displayedQuestion.topic}
                        </span>
                        <span
                          className={`placement-difficulty ${displayedQuestion.difficulty.toLowerCase()}`}
                        >
                          {displayedQuestion.difficulty}
                        </span>
                        <span>
                          Question {questionIndex + 1} of {activeQuestionList.length}
                        </span>
                      </div>
                      <div className="placement-question-progress">
                        <i
                          style={{
                            width: `${((questionIndex + 1) / activeQuestionList.length) * 100}%`,
                          }}
                        />
                      </div>
                      <h3>{displayedQuestion.prompt}</h3>
                      <div className="placement-options">
                        {displayedQuestion.options.map((option, i) => (
                          <button
                            key={option}
                            className={`${answers[displayedQuestion.id] === i ? "selected" : ""} ${revealed && i === displayedQuestion.answer ? "correct" : ""} ${revealed && answers[displayedQuestion.id] === i && i !== displayedQuestion.answer ? "incorrect" : ""}`}
                            onClick={() => selectAnswer(i)}
                            disabled={revealed || quizFinished}
                          >
                            <span>{String.fromCharCode(65 + i)}</span>
                            {option}
                            {revealed && i === displayedQuestion.answer && (
                              <CheckCircle2 size={17} />
                            )}
                          </button>
                        ))}
                      </div>
                      {revealed && (
                        <div className="placement-explanation">
                          <strong>
                            <CheckCircle2 size={16} /> Explanation & shortcut
                          </strong>
                          <p>{displayedQuestion.explanation}</p>
                          <small>{displayedQuestion.shortcut}</small>
                        </div>
                      )}
                      <div className="placement-question-actions">
                        <span>
                          {answers[displayedQuestion.id] !== undefined
                            ? "Answer selected"
                            : "Choose one answer to continue"}
                        </span>
                        <div>
                          {(mode === "learn" || mode === "practice") &&
                            activeTab !== "mocks" &&
                            !revealed && (
                              <button
                                className="placement-secondary"
                                disabled={answers[displayedQuestion.id] === undefined}
                                onClick={() => setRevealed(true)}
                              >
                                Check answer
                              </button>
                            )}
                          {(revealed || mode !== "learn" || activeTab === "mocks") &&
                            questionIndex < activeQuestionList.length - 1 && (
                              <button className="placement-primary small" onClick={nextQuestion}>
                                Next <ChevronRight size={15} />
                              </button>
                            )}
                          {(revealed || mode !== "learn" || activeTab === "mocks") &&
                            questionIndex === activeQuestionList.length - 1 && (
                              <button
                                className="placement-primary small"
                                onClick={() => finishQuiz(false)}
                              >
                                Submit attempt <Send size={14} />
                              </button>
                            )}
                        </div>
                      </div>
                    </div>
                  )}
                  {activeTab === "mocks" && (
                    <div className="placement-question-nav">
                      <strong>Question navigation</strong>
                      <div>
                        {activeQuestionList.map((q, i) => (
                          <button
                            key={q.id}
                            className={`${i === questionIndex ? "current" : ""} ${answers[q.id] !== undefined ? "answered" : ""}`}
                            onClick={() => setQuestionIndex(i)}
                            aria-label={`Go to question ${i + 1}`}
                          >
                            {i + 1}
                          </button>
                        ))}
                      </div>
                      <p>
                        {
                          Object.keys(answers).filter((id) =>
                            activeQuestionList.some((q) => q.id === id),
                          ).length
                        }{" "}
                        answered ·{" "}
                        {activeQuestionList.length -
                          Object.keys(answers).filter((id) =>
                            activeQuestionList.some((q) => q.id === id),
                          ).length}{" "}
                        unanswered
                      </p>
                    </div>
                  )}
                  {activeTab === "arena" && mode === "timed" && !quizStartedAt && (
                    <button
                      className="placement-primary"
                      onClick={() => {
                        setQuizStartedAt(Date.now());
                        setSecondsLeft(300);
                      }}
                    >
                      Start 5-minute timer <Play size={15} />
                    </button>
                  )}
                </>
              )}
            </section>
          )}

          {activeTab === "companies" && (
            <section className="placement-company-panel">
              <div className="placement-panel-header">
                <div>
                  <span className="section-kicker">COMPANY-SPECIFIC PREPARATION</span>
                  <h2>Prepare for the process, verify the pattern.</h2>
                  <p>
                    Use these as adaptable practice tracks. Current openings, eligibility and
                    assessment rounds must be checked on each employer's official site.
                  </p>
                </div>
              </div>
              <div className="placement-company-layout">
                <div className="placement-company-list">
                  {COMPANIES.map((company, i) => (
                    <button
                      key={company.name}
                      className={companyIndex === i ? "active" : ""}
                      onClick={() => setCompanyIndex(i)}
                    >
                      <span className="placement-company-monogram">
                        {company.name.slice(0, 3).toUpperCase()}
                      </span>
                      <span>
                        <strong>{company.name}</strong>
                        <small>{company.role}</small>
                      </span>
                      <ChevronRight size={16} />
                    </button>
                  ))}
                </div>
                <article className="placement-company-detail">
                  <div className="placement-company-title">
                    <div>
                      <span className="section-kicker">PREPARATION TRACK</span>
                      <h3>{selectedCompany.name}</h3>
                      <p>{selectedCompany.role}</p>
                    </div>
                    <a
                      href={selectedCompany.url}
                      target="_blank"
                      rel="noreferrer"
                      className="placement-secondary"
                    >
                      Official careers <ExternalLink size={14} />
                    </a>
                  </div>
                  <div className="placement-company-warning">
                    <ShieldCheck size={17} />
                    <p>{selectedCompany.note}</p>
                  </div>
                  <h4>Round-wise preparation checklist</h4>
                  <div className="placement-company-stages">
                    {selectedCompany.stages.map((stage, i) => {
                      const key = `${selectedCompany.name}-${i}`;
                      return (
                        <label key={key} className={checkedStages[key] ? "done" : ""}>
                          <input
                            type="checkbox"
                            checked={!!checkedStages[key]}
                            onChange={(e) =>
                              setCheckedStages((prev) => ({ ...prev, [key]: e.target.checked }))
                            }
                          />
                          <span className="placement-stage-number">
                            {checkedStages[key] ? <Check size={15} /> : `0${i + 1}`}
                          </span>
                          <span>{stage}</span>
                        </label>
                      );
                    })}
                  </div>
                  <h4>Suggested practice</h4>
                  <div className="placement-suggested-practice">
                    <button onClick={() => startQuiz("practice", "Aptitude")}>
                      Aptitude set <ArrowUpRight size={14} />
                    </button>
                    <button onClick={() => startQuiz("practice", "Technical")}>
                      Technical MCQs <ArrowUpRight size={14} />
                    </button>
                    <button onClick={() => setActiveTab("interview")}>
                      Interview rehearsal <ArrowUpRight size={14} />
                    </button>
                  </div>
                </article>
              </div>
            </section>
          )}

          {activeTab === "interview" && (
            <section className="placement-studio-panel">
              <div className="placement-panel-header">
                <div>
                  <span className="section-kicker">INTERVIEW STUDIO</span>
                  <h2>Practise your answer before the real room.</h2>
                  <p>
                    Use a structured prompt, write your answer and get a transparent checklist of
                    possible improvements. Feedback is rule-based in this build, not a live AI
                    judgement.
                  </p>
                </div>
                <div className="placement-studio-icon">
                  <MessageCircle size={24} />
                </div>
              </div>
              <div className="placement-interview-grid">
                <div className="placement-interview-form">
                  <label>
                    Practice type
                    <select
                      value={interviewType}
                      onChange={(e) => {
                        setInterviewType(e.target.value);
                        setInterviewFeedback("");
                      }}
                    >
                      {["Technical", "HR", "Project"].map((x) => (
                        <option key={x}>{x}</option>
                      ))}
                    </select>
                  </label>
                  {interviewType === "Project" && (
                    <div className="placement-two-fields">
                      <label>
                        Project name
                        <input
                          value={projectName}
                          onChange={(e) => setProjectName(e.target.value)}
                          placeholder="e.g. Skillora"
                        />
                      </label>
                      <label>
                        Tech stack
                        <input
                          value={projectStack}
                          onChange={(e) => setProjectStack(e.target.value)}
                          placeholder="React, Node, SQL"
                        />
                      </label>
                    </div>
                  )}
                  <label>
                    Interview question
                    <select
                      value={interviewQuestion}
                      onChange={(e) => setInterviewQuestion(e.target.value)}
                    >
                      {(interviewType === "HR"
                        ? [
                            "Tell me about yourself.",
                            "What is one strength you bring to a team?",
                            "Describe a time you handled a disagreement.",
                            "Why should we hire you?",
                            "What are your short-term career goals?",
                          ]
                        : interviewType === "Project"
                          ? [
                              "Explain your project architecture and why you chose this stack.",
                              "What was the hardest bug you solved in your project?",
                              "How would you improve your project if you had another month?",
                              "How do you handle validation, errors and security in your project?",
                            ]
                          : [
                              "Explain a technical challenge you solved and how you approached it.",
                              "Explain the difference between method overloading and overriding.",
                              "How would you debug an API that returns a 500 error?",
                              "What is the time complexity of binary search and why?",
                            ]
                      ).map((x) => (
                        <option key={x}>{x}</option>
                      ))}
                    </select>
                  </label>
                  <div className="placement-interview-prompt">
                    <span>
                      <CircleHelp size={15} /> Prompt
                    </span>
                    <p>{interviewQuestion}</p>
                    {interviewType === "Project" && projectStack && (
                      <small>Use your context: {projectStack}</small>
                    )}
                  </div>
                  <label>
                    Your answer
                    <textarea
                      value={interviewAnswer}
                      onChange={(e) => {
                        setInterviewAnswer(e.target.value);
                        setInterviewFeedback("");
                      }}
                      placeholder="Structure your response: context, your action, reasoning, result and what you learned."
                      rows={7}
                    />
                  </label>
                  <div className="placement-answer-hint">
                    Tip: use STAR for experience questions. For technical answers, explain your
                    reasoning, edge cases and trade-offs.
                  </div>
                  <button className="placement-primary" onClick={createInterviewFeedback}>
                    Review my answer <Sparkles size={15} />
                  </button>
                  {interviewFeedback && (
                    <div className="placement-feedback">
                      <strong>
                        <CheckCircle2 size={16} /> Practice feedback
                      </strong>
                      <p>{interviewFeedback}</p>
                      <button
                        className="placement-secondary"
                        onClick={() => {
                          setInterviewAnswer("");
                          setInterviewFeedback("");
                        }}
                      >
                        Retry answer <RotateCcw size={14} />
                      </button>
                    </div>
                  )}
                </div>
                <aside className="placement-interview-side">
                  <h3>Answer framework</h3>
                  {(interviewType === "HR"
                    ? [
                        ["S", "Situation", "Give enough context to understand the example."],
                        ["A", "Action", "Describe what you personally did."],
                        ["R", "Result", "Share the outcome and what you learned."],
                      ]
                    : [
                        ["C", "Context", "State the problem, requirements or constraints."],
                        ["D", "Decision", "Explain the approach and why you chose it."],
                        ["R", "Result", "Describe tests, trade-offs and the outcome."],
                      ]
                  ).map(([letter, title, desc]) => (
                    <div className="placement-framework-step" key={letter}>
                      <span>{letter}</span>
                      <div>
                        <strong>{title}</strong>
                        <p>{desc}</p>
                      </div>
                    </div>
                  ))}
                  <div className="placement-studio-note">
                    <ShieldCheck size={15} /> Feedback is a practice aid, not a prediction of an
                    interviewer's decision.
                  </div>
                </aside>
              </div>
            </section>
          )}

          {activeTab === "communication" && (
            <section className="placement-communication-panel">
              <div className="placement-panel-header">
                <div>
                  <span className="section-kicker">COMMUNICATION & ENGLISH</span>
                  <h2>Clear, confident and professional.</h2>
                  <p>
                    Practise the words you will use in introductions, HR rounds and workplace
                    writing.
                  </p>
                </div>
              </div>
              <div className="placement-communication-grid">
                <div className="placement-communication-form">
                  <label>
                    Practice exercise
                    <select
                      value={communicationType}
                      onChange={(e) => {
                        setCommunicationType(e.target.value);
                        setCommunicationFeedback("");
                      }}
                    >
                      {[
                        "Self-introduction",
                        "Professional email",
                        "HR situation",
                        "Grammar and sentence clarity",
                        "Reading comprehension response",
                      ].map((x) => (
                        <option key={x}>{x}</option>
                      ))}
                    </select>
                  </label>
                  <div className="placement-writing-prompt">
                    <span>
                      <BookOpen size={15} /> Your prompt
                    </span>
                    <p>
                      {communicationType === "Self-introduction"
                        ? "Introduce yourself in 60–90 seconds. Include your education, relevant skills, one project or achievement, and the role you are aiming for."
                        : communicationType === "Professional email"
                          ? "Write a short professional email asking a recruiter to clarify the next step after completing an assessment."
                          : communicationType === "HR situation"
                            ? "Describe how you would respond if your team disagreed on the approach to a project and the deadline was close."
                            : communicationType === "Grammar and sentence clarity"
                              ? "Rewrite a long or unclear sentence into two clear, professional sentences. Then explain the change."
                              : "Explain the main claim of a short article you recently read and give one piece of evidence that supports it."}
                    </p>
                  </div>
                  <label>
                    Your response
                    <textarea
                      rows={8}
                      value={communicationAnswer}
                      onChange={(e) => {
                        setCommunicationAnswer(e.target.value);
                        setCommunicationFeedback("");
                      }}
                      placeholder="Write your response here. Keep it natural, specific and easy to follow."
                    />
                  </label>
                  <button className="placement-primary" onClick={createCommunicationFeedback}>
                    Review clarity <Sparkles size={15} />
                  </button>
                  {communicationFeedback && (
                    <div className="placement-feedback">
                      <strong>
                        <CheckCircle2 size={16} /> Improvement notes
                      </strong>
                      <p>{communicationFeedback}</p>
                      <button
                        className="placement-secondary"
                        onClick={() => {
                          setCommunicationAnswer("");
                          setCommunicationFeedback("");
                        }}
                      >
                        Retry <RotateCcw size={14} />
                      </button>
                    </div>
                  )}
                </div>
                <aside className="placement-communication-side">
                  <h3>Clarity checklist</h3>
                  {[
                    "Lead with the main point",
                    "Use short, complete sentences",
                    "Support claims with one example",
                    "Avoid unnecessary filler words",
                    "Close with a clear outcome or next step",
                  ].map((item) => (
                    <div key={item} className="placement-check-row">
                      <CheckCircle2 size={16} />
                      {item}
                    </div>
                  ))}
                  <p>
                    Optional voice recording and speech-to-text can be added through a dedicated
                    speech service. This build does not record audio or score accents.
                  </p>
                </aside>
              </div>
            </section>
          )}

          {activeTab === "analytics" && (
            <section className="placement-analytics-panel">
              <div className="placement-panel-header">
                <div>
                  <span className="section-kicker">PERFORMANCE ANALYTICS</span>
                  <h2>Use mistakes as your study plan.</h2>
                  <p>
                    Insights are calculated from completed attempts saved in this browser. They are
                    practice indicators, not hiring predictions.
                  </p>
                </div>
                <div className="placement-analytics-accuracy">
                  <strong>{overallAccuracy}%</strong>
                  <span>overall accuracy</span>
                </div>
              </div>
              <div className="placement-analytics-stats">
                <div>
                  <span>Total attempts</span>
                  <strong>{allAttempts.length}</strong>
                </div>
                <div>
                  <span>Questions answered</span>
                  <strong>{allAttempts.reduce((sum, a) => sum + a.total, 0)}</strong>
                </div>
                <div>
                  <span>Interview rehearsals</span>
                  <strong>{saved.interviewCount}</strong>
                </div>
                <div>
                  <span>Communication reviews</span>
                  <strong>{saved.communicationCount}</strong>
                </div>
              </div>
              <div className="placement-analytics-grid">
                <div className="placement-analytics-card">
                  <h3>
                    <Target size={17} /> Topic accuracy
                  </h3>
                  {weakTopics.length ? (
                    weakTopics.map((item) => (
                      <div className="placement-topic-row" key={item.topic}>
                        <div>
                          <span>{item.topic}</span>
                          <strong>{item.accuracy}%</strong>
                        </div>
                        <div className="placement-progress-track">
                          <i style={{ width: `${item.accuracy}%` }} />
                        </div>
                        <small>~{item.averageSeconds}s per question</small>
                      </div>
                    ))
                  ) : (
                    <div className="placement-empty-state">
                      <BarChart3 size={24} />
                      <p>
                        Complete a practice set to see accuracy, average time and weaker topics
                        here.
                      </p>
                      <button className="placement-secondary" onClick={() => setActiveTab("arena")}>
                        Start practice <ArrowRight size={14} />
                      </button>
                    </div>
                  )}
                </div>
                <div className="placement-analytics-card">
                  <h3>
                    <Sparkles size={17} /> Suggested next steps
                  </h3>
                  {(weakTopics.length
                    ? weakTopics
                        .slice(0, 3)
                        .map((x) => `Review ${x.topic} and retry a fresh question set.`)
                    : [
                        "Complete a 5-minute aptitude set to establish a baseline.",
                        "Try a core CS quiz in Java / SQL / DBMS.",
                        "Rehearse one project explanation in Interview Studio.",
                      ]
                  ).map((item, i) => (
                    <div className="placement-recommendation-row" key={item}>
                      <span>0{i + 1}</span>
                      <p>{item}</p>
                      <ArrowRight size={14} />
                    </div>
                  ))}
                  <button
                    className="placement-secondary full"
                    onClick={() => {
                      const target = weakTopics[0];
                      const q = target && QUESTIONS.find((x) => x.topic === target.topic);
                      startQuiz("practice", q?.area || "Aptitude");
                    }}
                  >
                    Practise a weak area <ArrowRight size={14} />
                  </button>
                </div>
              </div>
              <div className="placement-history">
                <h3>Recent attempts</h3>
                {allAttempts.length ? (
                  allAttempts.slice(0, 8).map((a) => (
                    <div className="placement-history-row" key={a.id}>
                      <div>
                        <strong>{a.label}</strong>
                        <span>
                          {new Date(a.date).toLocaleString()} · {a.area} ·{" "}
                          {Math.round(a.duration / 60)} min
                        </span>
                      </div>
                      <strong>
                        {a.correct}/{a.total} · {Math.round((a.correct / a.total) * 100)}%
                      </strong>
                    </div>
                  ))
                ) : (
                  <p>No attempts yet. Your completed practice and mock results will appear here.</p>
                )}
              </div>
            </section>
          )}
        </section>
      </main>
      <FinalCTA />
    </>
  );
}
