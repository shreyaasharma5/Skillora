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
} from "lucide-react";
import { Button } from "@/components/ui/button";
import ParticleDrift from "@/components/ui/particle-drift";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { careers, skills, sampleJobs } from "@/lib/skillora-data";
import { JourneyButton } from "./site-shell";
import heroImage from "@/assets/career-route.jpg";
export function Hero() {
  return (
    <>
      <section className="agency-hero">
        <div className="agency-hero-particle-bg" aria-hidden="true">
          <ParticleDrift className="agency-particle-frame" mode="dark" speed={0.75} density={0.8} opacity={0.72} />
        </div>
        <div className="agency-hero-particle-overlay" aria-hidden="true" />
        <div className="agency-hero-glow agency-hero-glow-one" aria-hidden="true" />
        <div className="agency-hero-glow agency-hero-glow-two" aria-hidden="true" />
        <div className="site-container agency-hero-layout">
          <div className="agency-hero-copy">
            <div className="agency-hero-kicker">
              <span className="agency-kicker-dot" />
              YOUR NEXT CHAPTER STARTS HERE
              <ArrowUpRight size={13} />
            </div>
            <h1>
              Build your future.
              <br />
              <span>On your terms.</span>
            </h1>
            <p className="agency-hero-description">
              Find your direction, build in-demand skills, and get ready for the
              opportunities you want. A clearer path from learning to landing your
              first role.
            </p>
            <div className="hero-actions agency-hero-actions">
              <Button size="lg" asChild>
                <Link to="/careers">
                  Explore Career Paths <ArrowRight />
                </Link>
              </Button>
              <JourneyButton label="Start Your Journey" variant="outline" className="h-10 px-5" />
            </div>
            <div className="hero-reassurance agency-hero-reassurance">
              <span><Check /> Free to explore</span>
              <span><Check /> Made for students</span>
              <span><Check /> Learn at your own pace</span>
            </div>
            <div className="agency-hero-bottomline">
              <span className="agency-bottomline-rule" />
              <span>FROM LEARNING SKILLS TO LANDING JOBS</span>
            </div>
          </div>

          <div className="agency-hero-visual" aria-label="Illustration of a student's career progress">
            <div className="agency-visual-grid" aria-hidden="true" />
            <div className="agency-visual-orbit agency-visual-orbit-one" aria-hidden="true" />
            <div className="agency-visual-orbit agency-visual-orbit-two" aria-hidden="true" />
            <div className="agency-visual-topline">
              <span><span className="agency-live-dot" /> YOUR CAREER DASHBOARD</span>
              <span className="agency-visual-code">SK / 01</span>
            </div>
            <div className="agency-visual-main-card">
              <div className="agency-visual-card-head">
                <div>
                  <span className="agency-card-eyebrow">YOUR NEXT MILESTONE</span>
                  <h2>Software Developer</h2>
                </div>
                <div className="agency-code-icon"><Code2 size={22} /></div>
              </div>
              <p className="agency-visual-card-copy">A focused path from fundamentals to real-world projects.</p>
              <div className="agency-progress-heading">
                <span>Learning roadmap</span><strong>72%</strong>
              </div>
              <div className="agency-progress-track"><span /></div>
              <div className="agency-skill-chips">
                <span>Java</span><span>DSA</span><span>SQL</span><span>Projects</span>
              </div>
              <div className="agency-next-step">
                <span className="agency-next-icon"><BookOpen size={16} /></span>
                <span><small>NEXT STEP</small><strong>Arrays & Strings</strong></span>
                <ArrowUpRight size={17} />
              </div>
            </div>
            <div className="agency-floating-note agency-floating-note-top">
              <span className="agency-note-icon"><Sparkles size={15} /></span>
              <span><strong>Clear direction</strong><small>One step at a time</small></span>
            </div>
            <div className="agency-floating-note agency-floating-note-bottom">
              <span className="agency-note-icon agency-note-icon-green"><Check size={16} /></span>
              <span><strong>Progress that adds up</strong><small>Learn · Practice · Build</small></span>
            </div>
            <div className="agency-visual-caption"><span /> SMALL STEPS. BIG MOMENTUM.</div>
          </div>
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
            <a className="trust-company-link logo-tcs" href="https://www.tcs.com/" target="_blank" rel="noopener noreferrer" aria-label="Visit official TCS website">tcs</a>
            <a className="trust-company-link" href="https://www.infosys.com/" target="_blank" rel="noopener noreferrer" aria-label="Visit official Infosys website">Infosys</a>
            <a className="trust-company-link logo-accenture" href="https://www.accenture.com/" target="_blank" rel="noopener noreferrer" aria-label="Visit official Accenture website">accenture</a>
            <a className="trust-company-link" href="https://www.cognizant.com/" target="_blank" rel="noopener noreferrer" aria-label="Visit official Cognizant website">cognizant</a>
            <a className="trust-company-link" href="https://www.wipro.com/" target="_blank" rel="noopener noreferrer" aria-label="Visit official Wipro website">WIPRO</a>
            <a className="trust-company-link logo-microsoft" href="https://www.microsoft.com/" target="_blank" rel="noopener noreferrer" aria-label="Visit official Microsoft website"><span className="microsoft-mark" aria-hidden="true"><i/><i/><i/><i/></span>Microsoft</a>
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
function guideSlug(value: string) { return value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""); }
export function CareersSection() {
  return (
    <section className="section"><div className="site-container">
      <SectionHeading kicker="FIND YOUR DIRECTION" title="One future. Many possibilities." description="You don't have to choose blindly. Explore a path that feels like you, then open its skill guides below." />
      <div className="career-grid">{careers.map((c) => <article className="career-card" key={c.name}>
        <div className="card-top"><div className={`icon-tile ${c.tone}`}><c.icon /></div><span className="small-tag">{c.tag}</span></div>
        <h3>{c.name}</h3><p className="card-description">{c.description}</p>
        <div className="chips">{c.skills.map((skillName) => { const hasGuide = skills.some((item) => item.name.toLowerCase() === skillName.toLowerCase()); return hasGuide ? <a className="chip chip-link" key={skillName} href={`/guide/skill/${guideSlug(skillName)}`}>{skillName}</a> : <span className="chip" key={skillName}>{skillName}</span>; })}</div>
        <div className="card-bottom"><span className="flex items-center gap-1"><Route size={11}/>{c.duration}</span><a className="card-link inline-flex items-center gap-1" href={`/guide/career/${guideSlug(c.name)}`}>Explore path <ArrowUpRight/></a></div>
      </article>)}</div>
    </div></section>
  );
}
export function SkillsSection() {
  return (
    <section className="section section-alt"><div className="site-container">
      <SectionHeading kicker="LEARN WITH PURPOSE" title="The right skills. In the right order." description="From your first line of code to interview-ready confidence. A roadmap for every skill." link="Explore the learning hub" to="/skills" />
      <div className="skills-grid">{skills.map((s) => <article key={s.name} className="skill-card">
        <div className={`icon-tile skill-letter ${s.tone}`}>{s.symbol}</div><h3>{s.name}</h3><p className="card-description">{s.description}</p>
        <div className="skill-meta"><SlidersHorizontal/>{s.level}</div><div className="skill-footer"><span className="chip">{s.career}</span><a className="skill-explore-link" href={`/guide/skill/${guideSlug(s.name)}`} aria-label={`Explore ${s.name}`} title={`Explore ${s.name}`}><ArrowUpRight/></a></div>
      </article>)}</div>
    </div></section>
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
