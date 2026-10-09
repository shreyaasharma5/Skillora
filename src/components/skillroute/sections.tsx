import { useState } from "react";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUpRight,
  Sparkles,
  Check,
  Code2,
  ChartNoAxesCombined,
  Compass,
  BookOpen,
  ClipboardCheck,
  Briefcase,
  GraduationCap,
  BrainCircuit,
  Target,
  Calendar,
  MapPin,
  Info,
  Bookmark,
  Send,
  Route,
  ShieldCheck,
  Clock,
  SlidersHorizontal,
  FileText,
  Award,
  MessagesSquare,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { careers, skills, sampleJobs } from "@/lib/skillroute-data";
import { JourneyButton } from "./site-shell";
import heroImage from "@/assets/career-route.jpg";
export function Hero() {
  return (
    <>
      <section className="hero">
        <img
          src={heroImage}
          className="hero-image"
          width={1536}
          height={1024}
          alt="A luminous blue route ascending toward new possibilities"
        />
        <div className="site-container hero-inner">
          <div className="hero-copy">
            <div className="eyebrow-pill">
              <Sparkles size={12} />
              <span>Your potential. A clearer path.</span>
              <ArrowRight size={11} />
            </div>
            <h1>
              Stop Guessing.
              <br />
              Start Building
              <br />
              <span>Your Career.</span>
            </h1>
            <p>
              Discover the right skills, explore real hiring opportunities, and get placement-ready
              — all in one place. Your next chapter starts with a little direction.
            </p>
            <div className="hero-actions">
              <Button size="lg" asChild>
                <Link to="/careers">
                  Explore Career Paths <ArrowRight />
                </Link>
              </Button>
              <JourneyButton label="Start Your Journey" variant="outline" className="h-10 px-5" />
            </div>
            <div className="hero-reassurance">
              <span>
                <Check />
                Free to explore
              </span>
              <span>
                <Check />
                No credit card required
              </span>
              <span>
                <Check />
                Made for students
              </span>
            </div>
            <div className="hero-tagline">From Learning Skills to Landing Jobs.</div>
          </div>
          <div className="hero-preview">
            <div className="flex items-center justify-between">
              <span className="preview-label">YOUR CAREER, IN FOCUS</span>
              <Sparkles size={13} className="text-violet" />
            </div>
            <div className="mini-career">
              <div className="icon-tile">
                <Code2 />
              </div>
              <div>
                <div className="text-xs font-semibold">Software Developer</div>
                <div className="text-[10px] text-muted-foreground mt-1">A path worth exploring</div>
              </div>
            </div>
            <div className="match-row">
              <span className="text-muted-foreground">Roadmap progress</span>
              <span className="text-primary">72%</span>
            </div>
            <div className="track mt-2">
              <div className="track-fill progress-72" />
            </div>
            <div className="chips">
              <span className="chip">Java</span>
              <span className="chip">DSA</span>
              <span className="chip">SQL</span>
            </div>
            <div className="mt-4 pt-3 border-t border-border flex justify-between text-[9px]">
              <span className="text-muted-foreground">Next up: Arrays & Strings</span>
              <ArrowUpRight size={12} className="text-primary" />
            </div>
          </div>
          <div className="hero-notification">
            <div className="icon-tile tone-green w-9 h-9">
              <Check />
            </div>
            <div>
              <div className="text-[11px] font-semibold">One step closer to job-ready.</div>
              <div className="text-[9px] text-muted-foreground mt-1">
                Learn. Practice. Build confidence.
              </div>
            </div>
          </div>
          <span className="hero-note">Illustrative product preview</span>
        </div>
      </section>
      <div className="trust-band">
        <div className="site-container trust-inner">
          <p className="trust-title">
            Build skills for the companies
            <br />
            you aspire to join.
          </p>
          <div className="trust-logos" aria-label="Aspirational companies, not partners">
            <span className="logo-tcs">tcs</span>
            <span>Infosys</span>
            <span className="logo-accenture">accenture</span>
            <span>cognizant</span>
            <span>WIPRO</span>
            <span className="flex gap-2 items-center">
              <span className="grid grid-cols-2 gap-0.5" aria-hidden="true">
                {[1, 2, 3, 4].map((i) => (
                  <i key={i} className="block w-2 h-2 bg-muted-foreground" />
                ))}
              </span>
              Microsoft
            </span>
          </div>
        </div>
        <p className="text-center text-[8px] text-subtle mt-3">
          Aspirational employers · No affiliation or hiring partnership implied
        </p>
      </div>
    </>
  );
}
export function SectionHeading({
  kicker,
  title,
  description,
  link,
  to,
}: {
  kicker: string;
  title: string;
  description: string;
  link?: string;
  to?: "/careers" | "/skills" | "/jobs" | "/placement-prep";
}) {
  return (
    <div className="section-heading">
      <div className="min-w-0">
        <div className="section-kicker">
          <Compass />
          {kicker}
        </div>
        <h2>{title}</h2>
        <p className="section-subtitle">{description}</p>
      </div>
      {link && to && (
        <Button variant="ghost" asChild className="text-muted-foreground text-xs px-0">
          <Link to={to}>
            {link}
            <ArrowRight />
          </Link>
        </Button>
      )}
    </div>
  );
}
export function CareersSection() {
  const [selected, setSelected] = useState<(typeof careers)[number] | null>(null);
  return (
    <section className="section">
      <div className="site-container">
        <SectionHeading
          kicker="FIND YOUR DIRECTION"
          title="One future. Many possibilities."
          description="You don't have to choose blindly. Explore a path that feels like you."
          link="Explore all career paths"
          to="/careers"
        />
        <div className="career-grid">
          {careers.map((c) => (
            <article className="career-card" key={c.name}>
              <div className="card-top">
                <div className={`icon-tile ${c.tone}`}>
                  <c.icon />
                </div>
                <span className="small-tag">{c.tag}</span>
              </div>
              <h3>{c.name}</h3>
              <p className="card-description">{c.description}</p>
              <div className="chips">
                {c.skills.map((s) => (
                  <span className="chip" key={s}>
                    {s}
                  </span>
                ))}
              </div>
              <div className="card-bottom">
                <span className="flex items-center gap-1">
                  <Route size={11} />
                  {c.duration}
                </span>
                <Button
                  variant="link"
                  className="card-link h-auto p-0"
                  onClick={() => setSelected(c)}
                >
                  Explore path <ArrowUpRight />
                </Button>
              </div>
            </article>
          ))}
        </div>
        <Dialog
          open={!!selected}
          onOpenChange={(open) => {
            if (!open) setSelected(null);
          }}
        >
          <DialogContent>
            <DialogTitle>{selected?.name}</DialogTitle>
            <DialogDescription>
              A suggested learning path — {selected?.duration}. Your pace and goals may vary.
            </DialogDescription>
            <div className="roadmap-list">
              {selected?.steps.map((step, i) => (
                <div key={step} className="roadmap-step">
                  <span>{i + 1}</span>
                  <p>{step}</p>
                </div>
              ))}
            </div>
            <Button asChild>
              <Link to="/skills" onClick={() => setSelected(null)}>
                Explore the skills <ArrowRight />
              </Link>
            </Button>
          </DialogContent>
        </Dialog>
      </div>
    </section>
  );
}
export function SkillsSection() {
  const [selected, setSelected] = useState<(typeof skills)[number] | null>(null);
  return (
    <section className="section section-alt">
      <div className="site-container">
        <SectionHeading
          kicker="LEARN WITH PURPOSE"
          title="The right skills. In the right order."
          description="From your first line of code to interview-ready confidence. A roadmap for every skill."
          link="Explore the learning hub"
          to="/skills"
        />
        <div className="skills-grid">
          {skills.map((s) => (
            <article key={s.name} className="skill-card">
              <div className={`icon-tile skill-letter ${s.tone}`}>{s.symbol}</div>
              <h3>{s.name}</h3>
              <p className="card-description">{s.description}</p>
              <div className="skill-meta">
                <SlidersHorizontal />
                {s.level}
              </div>
              <div className="skill-footer">
                <span className="chip">{s.career}</span>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-6 w-6 text-muted-foreground"
                  aria-label={`Explore ${s.name}`}
                  onClick={() => setSelected(s)}
                >
                  <ArrowUpRight />
                </Button>
              </div>
            </article>
          ))}
        </div>
        <Dialog
          open={!!selected}
          onOpenChange={(o) => {
            if (!o) setSelected(null);
          }}
        >
          <DialogContent>
            <DialogTitle>{selected?.name} learning roadmap</DialogTitle>
            <DialogDescription>
              {selected?.level}. Build fundamentals before moving to projects and practice.
            </DialogDescription>
            <div className="roadmap-list">
              {selected?.topics.map((topic, i) => (
                <div className="roadmap-step" key={topic}>
                  <span>{i + 1}</span>
                  <p>{topic}</p>
                </div>
              ))}
            </div>
            <p className="text-xs text-muted-foreground">
              Curated lessons, assessments and certificates are planned for the full platform.
            </p>
            <Button asChild>
              <Link to="/careers" onClick={() => setSelected(null)}>
                See related career paths <ArrowRight />
              </Link>
            </Button>
          </DialogContent>
        </Dialog>
      </div>
    </section>
  );
}
export function SampleNotice({ text = "Illustrative data · Not live" }: { text?: string }) {
  return (
    <span className="sample-notice">
      <Info />
      {text}
    </span>
  );
}
export function MarketSection() {
  const [filter, setFilter] = useState("All roles");
  const jobs = sampleJobs.filter(
    (j) =>
      filter === "All roles" ||
      (filter === "Internships" ? j.type === "Internship" : j.type === "Full-time"),
  );
  return (
    <section className="section">
      <div className="site-container">
        <SectionHeading
          kicker="OPPORTUNITY, NOT GUESSWORK"
          title="Learn what the job market is looking for."
          description="Connect your learning to hiring demand. Know which skills open which doors."
          link="Explore job opportunities"
          to="/jobs"
        />
        <div className="preview-box">
          <div className="preview-toolbar">
            <div className="flex gap-3 items-center">
              <div className="window-dots">
                <i />
                <i />
                <i />
              </div>
              <span>Job Market Intelligence</span>
            </div>
            <SampleNotice />
          </div>
          <div className="market-layout">
            <div className="market-jobs">
              <div className="market-title">
                <span className="font-semibold">Fresher-friendly opportunities</span>
                <Briefcase size={14} className="text-muted-foreground" />
              </div>
              <div className="tab-row">
                {["All roles", "Full-time", "Internships"].map((f) => (
                  <Button
                    key={f}
                    size="sm"
                    variant={f === filter ? "secondary" : "ghost"}
                    className="h-7 text-[10px]"
                    aria-pressed={f === filter}
                    onClick={() => setFilter(f)}
                  >
                    {f}
                  </Button>
                ))}
              </div>
              {jobs.map((j) => (
                <div className="job-row" key={j.company}>
                  <div className="company-monogram">{j.initials}</div>
                  <div className="min-w-0">
                    <h4>{j.role}</h4>
                    <p>
                      {j.company} · {j.location} · {j.skills.slice(0, 2).join(", ")}
                    </p>
                  </div>
                  <span className="small-tag green">{j.type}</span>
                </div>
              ))}
              <p className="text-[9px] text-subtle mt-3">
                Fictional companies and roles. No applications available.
              </p>
            </div>
            <div className="market-radar">
              <div className="market-title">
                <span className="font-semibold">Hiring Trend Radar</span>
                <ChartNoAxesCombined size={15} className="text-primary" />
              </div>
              <div className="flex justify-between text-[10px] text-muted-foreground">
                <span>Example skill demand</span>
                <span>Sample period</span>
              </div>
              <div
                className="chart-bars"
                role="img"
                aria-label="Illustrative hiring trend chart, not actual market data"
              >
                {[1, 2, 3, 4, 5, 6, 7].map((n) => (
                  <div key={n}>
                    <i className={`bar-${n}`} />
                  </div>
                ))}
              </div>
              <div className="chart-labels">
                {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((d) => (
                  <span key={d}>{d}</span>
                ))}
              </div>
              <div className="radar-skills">
                <div className="text-[10px]">Skills to keep on your radar</div>
                <div className="chips">
                  <span className="chip">Java</span>
                  <span className="chip">Python</span>
                  <span className="chip">SQL</span>
                  <span className="chip">React</span>
                  <span className="chip">AWS</span>
                </div>
                <p className="text-[9px] text-subtle mt-3">
                  Verified feeds and last-updated timestamps coming with integration.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
export function ReadinessSection() {
  return (
    <section className="section section-alt">
      <div className="site-container readiness-layout">
        <div className="readiness-copy">
          <div className="section-kicker">
            <Target size={13} /> TURN PREPARATION INTO PROGRESS
          </div>
          <h2>
            Don't just prepare.
            <br />
            Know you're getting ready.
          </h2>
          <p className="section-subtitle">
            A complete picture of your placement preparation. See how far you've come — and exactly
            what to focus on next.
          </p>
          <ul className="feature-list">
            <li>
              <Check />
              DSA, aptitude & SQL in one place
            </li>
            <li>
              <Check />
              Mock tests with meaningful performance insights
            </li>
            <li>
              <Check />
              Skill gaps that turn into actionable next steps
            </li>
            <li>
              <Check />
              Core CS, projects & interview preparation
            </li>
          </ul>
          <Button asChild variant="outline" className="mt-7 text-xs">
            <Link to="/placement-prep">
              Explore placement prep <ArrowRight />
            </Link>
          </Button>
        </div>
        <div className="preview-box">
          <div className="preview-toolbar">
            <span className="flex gap-2 items-center">
              <ChartNoAxesCombined size={14} />
              Your Placement Readiness
            </span>
            <SampleNotice text="Sample learner" />
          </div>
          <div className="readiness-body">
            <div className="readiness-summary">
              <div className="score-ring">
                <span>
                  72<span className="text-xs text-muted-foreground">%</span>
                </span>
              </div>
              <div>
                <h3 className="text-sm font-semibold">Getting closer. Every day.</h3>
                <p className="text-[10px] text-muted-foreground mt-2">
                  Target role: Software Developer
                </p>
                <span className="small-tag green inline-block mt-2">Illustrative progress</span>
              </div>
            </div>
            <div className="metrics-grid">
              {[
                {
                  name: "DSA Practice",
                  value: "65%",
                  width: "progress-65",
                  detail: "130 / 200 questions",
                },
                {
                  name: "Aptitude Accuracy",
                  value: "80%",
                  width: "progress-80",
                  detail: "Quantitative & logical reasoning",
                },
                {
                  name: "SQL Practice",
                  value: "60%",
                  width: "progress-60",
                  detail: "30 / 50 challenges",
                },
                {
                  name: "Mock Test Score",
                  value: "72%",
                  width: "progress-72",
                  detail: "Latest sample assessment",
                },
              ].map((m) => (
                <div key={m.name}>
                  <div className="metric-head">
                    <span>{m.name}</span>
                    <span className="text-primary">{m.value}</span>
                  </div>
                  <div className="track">
                    <div className={`track-fill ${m.width}`} />
                  </div>
                  <p className="metric-detail">{m.detail}</p>
                </div>
              ))}
            </div>
            <div className="gap-notice">
              <div className="flex items-center gap-2 text-amber mb-1">
                <Sparkles size={12} />
                Your next focus area
              </div>
              Strengthen dynamic programming and SQL joins to close your skill gaps.
            </div>
            <p className="text-[9px] text-subtle mt-3">
              Preview only. Progress tracking and assessments are not connected.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
export function HowItWorks() {
  const steps = [
    {
      icon: Compass,
      title: "Discover Your Career",
      text: "Find a direction that matches your interests.",
    },
    {
      icon: BookOpen,
      title: "Learn the Skills",
      text: "Follow a structured, practical learning roadmap.",
    },
    {
      icon: ClipboardCheck,
      title: "Practice & Assess",
      text: "Test your knowledge. Build real confidence.",
    },
    {
      icon: Briefcase,
      title: "Find Eligible Jobs",
      text: "Match your profile with the right opportunities.",
    },
    {
      icon: GraduationCap,
      title: "Get Placement Ready",
      text: "Walk into your next interview prepared.",
    },
  ];
  return (
    <section className="section how-section">
      <div className="site-container">
        <div className="section-kicker">
          <Route size={13} /> A PATH THAT MAKES SENSE
        </div>
        <h2>From “where do I start?” to “I'm ready.”</h2>
        <p className="section-subtitle">Five connected steps. One purposeful journey.</p>
        <div className="steps-grid">
          {steps.map((s, i) => (
            <div className="step" key={s.title}>
              <div
                className={`icon-tile step-icon ${i === 2 ? "tone-violet" : i === 4 ? "tone-green" : ""}`}
              >
                <s.icon />
              </div>
              <span className="step-number">0{i + 1}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
export function AssistantSection() {
  const [open, setOpen] = useState(false);
  return (
    <section className="section section-alt">
      <div className="site-container assistant-layout">
        <div className="preview-box">
          <div className="preview-toolbar">
            <span className="flex items-center gap-2">
              <Sparkles size={14} className="text-violet" />
              Skillora AI
            </span>
            <SampleNotice text="Illustrative conversation" />
          </div>
          <div className="chat-body">
            <div className="chat-user">
              I enjoy solving problems and know basic Java. How do I become a software developer?
            </div>
            <div className="chat-response">
              <div className="icon-tile tone-violet w-7 h-7">
                <Sparkles size={14} />
              </div>
              <div className="min-w-0">
                <p>
                  You've already taken the first step. <strong>Software Development</strong> could
                  be a great path to explore.
                </p>
                <div className="chat-recommendation">
                  <div className="text-[11px] font-semibold">Your suggested next steps</div>
                  <div className="space-y-2 mt-3 text-[10px] text-muted-foreground">
                    <div className="flex gap-2">
                      <Check size={12} className="text-success" />
                      Strengthen Java & OOP fundamentals
                    </div>
                    <div className="flex gap-2">
                      <ArrowRight size={12} className="text-primary" />
                      Start DSA with arrays and strings
                    </div>
                    <div className="flex gap-2">
                      <ArrowRight size={12} className="text-primary" />
                      Build your first portfolio project
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="chat-input">
              <span>Your next step, made clearer.</span>
              <Send size={13} />
            </div>
            <p className="text-[9px] text-subtle mt-3">
              AI service not connected. This is a written example.
            </p>
          </div>
        </div>
        <div>
          <div className="section-kicker">
            <BrainCircuit size={13} /> GUIDANCE THAT GETS YOU
          </div>
          <h2>
            A little less uncertainty.
            <br />A lot more direction.
          </h2>
          <p className="section-subtitle">
            Meet the career assistant designed to turn your interests, skills, and goals into a plan
            that's actually yours.
          </p>
          <div className="assistant-features">
            <div className="assistant-feature">
              <Compass />
              <div>
                <h3>Personalized career discovery</h3>
                <p>Explore roles aligned with your strengths, not just what's trending.</p>
              </div>
            </div>
            <div className="assistant-feature">
              <Target />
              <div>
                <h3>Skill gaps, made actionable</h3>
                <p>Understand what's missing — and the specific topics to learn next.</p>
              </div>
            </div>
            <div className="assistant-feature">
              <Calendar />
              <div>
                <h3>A planner that fits your life</h3>
                <p>Daily or weekly learning plans built around your time and target role.</p>
              </div>
            </div>
          </div>
          <Button variant="outline" className="text-xs" onClick={() => setOpen(true)}>
            <Sparkles />
            Meet your career assistant <ArrowRight />
          </Button>
          <Dialog open={open} onOpenChange={setOpen}>
            <DialogContent>
              <DialogTitle>Your future career assistant</DialogTitle>
              <DialogDescription>
                Personalized recommendations, skill gap analysis, learning plans and mock interviews
                are planned. AI is not connected in this preview. Explore our suggested roadmaps to
                find your starting point.
              </DialogDescription>
              <Button asChild onClick={() => setOpen(false)}>
                <Link to="/careers">
                  Discover career roadmaps <ArrowRight />
                </Link>
              </Button>
            </DialogContent>
          </Dialog>
        </div>
      </div>
    </section>
  );
}
export function HiringSection() {
  const [saved, setSaved] = useState<string[]>([]);
  return (
    <section className="section">
      <div className="site-container">
        <SectionHeading
          kicker="YOUR NEXT OPPORTUNITY"
          title="The right role. The right requirements."
          description="Company hiring, eligibility, and deadlines — brought together, without the endless tabs."
          link="Explore the hiring feed"
          to="/jobs"
        />
        <div className="mb-5">
          <SampleNotice text="Illustrative jobs · Fictional companies · No active vacancies" />
        </div>
        <div className="hiring-grid">
          {sampleJobs.map((j) => (
            <article className="hiring-card" key={j.company}>
              <div className="hiring-company">
                <div className="company-monogram">{j.initials}</div>
                <div className="min-w-0">
                  <h3>{j.company}</h3>
                  <p className="flex gap-1 items-center">
                    <MapPin size={10} />
                    {j.location} · {j.type}
                  </p>
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  className="ml-auto shrink-0"
                  aria-label={`${saved.includes(j.company) ? "Unsave" : "Save"} sample ${j.role}`}
                  aria-pressed={saved.includes(j.company)}
                  onClick={() =>
                    setSaved((s) =>
                      s.includes(j.company) ? s.filter((c) => c !== j.company) : [...s, j.company],
                    )
                  }
                >
                  <Bookmark
                    className={
                      saved.includes(j.company)
                        ? "text-primary fill-primary"
                        : "text-muted-foreground"
                    }
                  />
                </Button>
              </div>
              <h4>{j.role}</h4>
              <div className="hiring-details">
                <div>
                  <GraduationCap />
                  Graduation batch: {j.batch}
                </div>
                <div>
                  <ShieldCheck />
                  {j.eligibility}
                </div>
                <div>
                  <Clock />
                  Deadline: No active vacancy
                </div>
              </div>
              <div className="chips">
                {j.skills.map((s) => (
                  <span className="chip" key={s}>
                    {s}
                  </span>
                ))}
              </div>
              <div className="card-bottom">
                <span>
                  {saved.includes(j.company)
                    ? "Saved for this preview session"
                    : "Illustrative opportunity"}
                </span>
                <Button variant="ghost" disabled className="h-auto p-0 text-[10px]">
                  Official link unavailable <ArrowUpRight />
                </Button>
              </div>
            </article>
          ))}
        </div>
        <div className="flex justify-center mt-6">
          <p className="text-[10px] text-muted-foreground">
            Official applications and personalized alerts will be available with verified hiring
            feeds.
          </p>
        </div>
      </div>
    </section>
  );
}
export function FutureTools() {
  return (
    <section className="section section-alt">
      <div className="site-container">
        <SectionHeading
          kicker="MORE THAN A LEARNING PLATFORM"
          title="Built for the whole journey."
          description="Planned tools that connect your preparation, proof of skills, and next opportunity."
        />
        <div className="skills-grid">
          {[
            {
              icon: Compass,
              title: "Career Path Simulator",
              text: "Compare career paths and the skills each one takes.",
            },
            {
              icon: MessagesSquare,
              title: "Interview & Resume Studio",
              text: "Practice technical and HR interviews, refine your resume, and build portfolio projects.",
            },
            {
              icon: Briefcase,
              title: "Job Application Tracker",
              text: "Saved → Applied → Assessment → Interview → Offer. Keep your journey organized.",
            },
            {
              icon: Award,
              title: "Verified Skill Passport",
              text: "Showcase assessed skills, projects and verifiable certificates, with LinkedIn sharing.",
            },
          ].map((f) => (
            <article className="skill-card" key={f.title}>
              <div className="icon-tile">
                <f.icon />
              </div>
              <h3>{f.title}</h3>
              <p className="card-description">{f.text}</p>
              <div className="small-tag inline-block mt-4">Coming with the full platform</div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
