import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, BookOpen, CheckCircle2, Circle, ExternalLink, Lightbulb, PlayCircle, Target, Clock3 } from "lucide-react";
import { careers, skills, pageHead } from "@/lib/skillora-data";
import { careerResources, skillResources } from "@/lib/learning-guides";

declare global {
  interface Window {
    YT?: any;
    onYouTubeIframeAPIReady?: () => void;
  }
}

export const Route = createFileRoute("/guide/$type/$slug")({
  head: () => pageHead("Learning Guide", "Career roadmaps, curated learning videos, practice problems and project ideas.", "/guide"),
  component: LearningGuidePage,
});

function slugify(value: string) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

type VideoTuple = readonly [string, string, string];
type WatchState = { percent: number; completed: boolean };

function getYouTubeDetails(url: string) {
  try {
    const parsed = new URL(url);
    const videoId = parsed.searchParams.get("v")
      ?? parsed.pathname.match(/\/(?:embed|shorts)\/([^/?]+)/)?.[1]
      ?? null;
    const search = parsed.searchParams.get("search_query");
    return { videoId, search: search ? decodeURIComponent(search.replace(/\+/g, " ")) : null };
  } catch {
    return { videoId: null, search: null };
  }
}

function TrackedYouTubePlayer({
  video,
  lessonKey,
  initialState,
  onProgress,
}: {
  video: VideoTuple;
  lessonKey: string;
  initialState: WatchState;
  onProgress: (percent: number, completed: boolean) => void;
}) {
  const mountRef = useRef<HTMLDivElement>(null);
  const playerRef = useRef<any>(null);
  const details = getYouTubeDetails(video[2]);
  // YouTube's IFrame API cannot play a search-results URL as a video.
  // Show a real, usable YouTube search link instead of a broken black player.
  const [externalFallback, setExternalFallback] = useState(!details.videoId);
  const lastPercentRef = useRef(initialState.percent);
  const completedRef = useRef(initialState.completed);

  useEffect(() => {
    let disposed = false;
    let intervalId: number | undefined;
    let player: any;
    setExternalFallback(!details.videoId);

    const startPlayer = () => {
      if (disposed || !mountRef.current || !window.YT?.Player) return;
      const playerVars: Record<string, string | number> = {
        autoplay: 1,
        controls: 1,
        rel: 0,
        playsinline: 1,
        origin: window.location.origin,
      };
      const options: Record<string, any> = {
        height: "100%",
        width: "100%",
        playerVars,
        events: {
          onReady: (event: any) => {
            if (disposed) return;
            player = event.target;
            playerRef.current = player;
            intervalId = window.setInterval(() => {
              if (disposed || !playerRef.current) return;
              const duration = Number(playerRef.current.getDuration?.() ?? 0);
              const current = Number(playerRef.current.getCurrentTime?.() ?? 0);
              if (!duration || !Number.isFinite(duration)) return;
              const percent = Math.min(99, Math.floor((current / duration) * 100));
              if (percent > lastPercentRef.current && !completedRef.current) {
                lastPercentRef.current = percent;
                onProgress(percent, false);
              }
            }, 1000);
          },
          onStateChange: (event: any) => {
            if (disposed) return;
            // YouTube PlayerState.ENDED === 0. Completion is only awarded
            // after the player reports the video has reached its end.
            if (event.data === 0) {
              completedRef.current = true;
              lastPercentRef.current = 100;
              onProgress(100, true);
            }
          },
          onError: () => {
            // Some videos disallow embedding or have been removed. Keep the
            // lesson usable by linking directly to the original YouTube page.
            if (!disposed) setExternalFallback(true);
          },
        },
      };
      // Only a concrete video ID can be tracked by the YouTube IFrame API.
      // Search URLs are handled by the accessible fallback below.
      if (!details["videoId"]) {
        setExternalFallback(true);
        return;
      }
      options["videoId"] = details["videoId"];
      player = new window.YT.Player(mountRef.current, options);
      playerRef.current = player;
    };

    const existingScript = document.querySelector<HTMLScriptElement>('script[src="https://www.youtube.com/iframe_api"]');
    if (window.YT?.Player) {
      startPlayer();
    } else {
      const previousReady = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = () => {
        previousReady?.();
        startPlayer();
      };
      if (!existingScript) {
        const script = document.createElement("script");
        script.src = "https://www.youtube.com/iframe_api";
        script.async = true;
        document.head.appendChild(script);
      } else {
        existingScript.addEventListener("load", startPlayer, { once: true });
      }
    }

    return () => {
      disposed = true;
      if (intervalId !== undefined) window.clearInterval(intervalId);
      try { playerRef.current?.destroy?.(); } catch { /* player may not be ready */ }
      playerRef.current = null;
    };
  }, [video, lessonKey, onProgress]);

  const markExternalLessonComplete = () => {
    completedRef.current = true;
    lastPercentRef.current = 100;
    onProgress(100, true);
  };

  return (
    <div className="tracked-player-shell">
      {externalFallback ? (
        <div className="external-lesson-fallback">
          <div className="external-lesson-art"><PlayCircle size={34}/></div>
          <h4>Open this lesson on YouTube</h4>
          <p>This lesson uses YouTube search results or its video does not allow embedding. Open the lesson in YouTube to watch it.</p>
          <a className="external-lesson-button" href={video[2]} target="_blank" rel="noopener noreferrer">
            <PlayCircle size={16}/> Open YouTube lesson <ExternalLink size={14}/>
          </a>
          <button type="button" className="external-lesson-complete" onClick={markExternalLessonComplete}>
            Mark completed after watching
          </button>
          <small>Playback percentage is available automatically only for videos that play inside this page. For this lesson, mark it complete after watching on YouTube.</small>
        </div>
      ) : (
        <>
          <div ref={mountRef} className="tracked-youtube-player" />
          <p className="tracked-player-note"><Clock3 size={13}/> Progress updates while the video plays. This lesson is marked complete when YouTube reports playback has ended.</p>
          <a className="tracked-open-youtube" href={video[2]} target="_blank" rel="noopener noreferrer">Open video on YouTube <ExternalLink size={13}/></a>
        </>
      )}
    </div>
  );
}

function LearningGuidePage() {
  const { type, slug } = Route.useParams();
  const isCareer = type === "career";
  const base = isCareer
    ? careers.find(x => slugify(x.name) === slug)
    : type === "skill" ? skills.find(x => slugify(x.name) === slug) : undefined;
  const resources = isCareer
    ? (careerResources as Record<string, any>)[slug]
    : type === "skill" ? (skillResources as Record<string, any>)[slug] : undefined;
  const steps: readonly string[] = base ? (isCareer ? (base as typeof careers[number]).steps : (base as typeof skills[number]).topics) : [];
  const videos = (resources?.videos ?? []) as VideoTuple[];
  const lessons = useMemo(() => {
    const count = Math.max(steps.length, videos.length);
    return Array.from({ length: count }, (_, index) => {
      const step = steps[index] ?? videos[index]?.[0] ?? `Learning step ${index + 1}`;
      const video = videos[index] ?? [
        `Learn: ${step}`,
        "YouTube learning search",
        `https://www.youtube.com/results?search_query=${encodeURIComponent(`${base?.name ?? slug} ${step} tutorial`)}`,
      ] as const;
      return { step, video, index, key: `${slug}:${index}:${video[2]}` };
    });
  }, [steps, videos, base?.name, slug]);

  const [activeIndex, setActiveIndex] = useState(0);
  const [watchProgress, setWatchProgress] = useState<Record<string, WatchState>>({});
  const [ready, setReady] = useState(false);
  const storageKey = `skillora-video-progress:${type}:${slug}`;

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(storageKey);
      setWatchProgress(saved ? JSON.parse(saved) as Record<string, WatchState> : {});
    } catch {
      setWatchProgress({});
    }
    setReady(true);
  }, [storageKey]);

  useEffect(() => {
    if (!ready) return;
    try { window.localStorage.setItem(storageKey, JSON.stringify(watchProgress)); } catch { /* storage can be unavailable */ }
  }, [watchProgress, ready, storageKey]);

  const activeLesson = lessons[activeIndex];
  const activeKey = activeLesson?.key ?? `${slug}:0`;
  const activeState = watchProgress[activeKey] ?? { percent: 0, completed: false };
  const reportProgress = useCallback((percent: number, completed: boolean) => {
    setWatchProgress(current => {
      const previous = current[activeKey] ?? { percent: 0, completed: false };
      const next = {
        ...current,
        [activeKey]: {
          percent: Math.max(previous.percent, percent),
          completed: previous.completed || completed,
        },
      };
      return next;
    });
  }, [activeKey]);

  const relatedNames = base ? (isCareer ? (base as typeof careers[number]).skills : (base as typeof skills[number]).career.split(" · ").map(x => x.trim())) : [];
  const related = relatedNames.map(name => {
    const list = isCareer ? skills : careers;
    const found = list.find(x => x.name.toLowerCase() === name.toLowerCase() || (name === "Software" && x.name === "Software Development") || (name === "AI / ML" && x.name === "AI / ML Engineering"));
    return found ? { name: found.name, slug: slugify(found.name) } : null;
  }).filter((x): x is {name:string;slug:string} => Boolean(x));

  if (!base || !resources) return <section className="section"><div className="site-container guide-not-found"><h1>We couldn't find that guide.</h1><p>Choose a career path or skill from the learning hub to continue.</p><a className="guide-back-link" href={isCareer ? "/careers" : "/skills"}>Back to learning hub <ArrowRight size={15}/></a></div></section>;

  const completedCount = lessons.filter(lesson => watchProgress[lesson.key]?.completed).length;
  const overallProgress = Math.round(completedCount / Math.max(lessons.length, 1) * 100);

  const selectLesson = (index: number) => {
    setActiveIndex(index);
    window.setTimeout(() => document.getElementById("active-lesson-player")?.scrollIntoView({ behavior: "smooth", block: "center" }), 80);
  };

  return <div className="learning-guide-page"><div className="site-container">
    <a className="guide-back-link" href={isCareer ? "/careers" : "/skills"}><ArrowLeft size={15}/> Back to {isCareer ? "career paths" : "skills"}</a>
    <section className="guide-hero">
      <div className="section-kicker"><BookOpen size={14}/> SKILLORA LEARNING GUIDE</div>
      <div className="guide-hero-row">
        <div><span className="guide-type-pill">{isCareer ? "CAREER ROADMAP" : "SKILL ROADMAP"}</span><h1>{base.name}</h1><p className="guide-tagline">{resources.tagline ?? base.description}</p></div>
        <div className="guide-progress-card">
          <div className="guide-progress-top"><span>Learning progress</span><strong>{overallProgress}%</strong></div>
          <div className="guide-progress-track"><span style={{width:`${overallProgress}%`}}/></div>
          <small>{completedCount} of {lessons.length} lessons completed</small>
          <small>Progress saved on this device</small>
        </div>
      </div>
      <p className="guide-overview">{resources.overview}</p>
    </section>

    <section className="guide-section" id="learning-roadmap">
      <div className="guide-section-heading"><div><span className="section-kicker"><Target size={14}/> YOUR LEARNING ROADMAP</span><h2>Learn one step at a time</h2><p>Select a step to open its lesson here. Watch in the embedded player and your progress will update automatically.</p></div></div>
      <div className="combined-learning-layout">
        <div className="combined-lesson-list">
          {lessons.map((lesson) => {
            const state = watchProgress[lesson.key] ?? { percent: 0, completed: false };
            const active = lesson.index === activeIndex;
            return <button type="button" key={lesson.key} className={`combined-lesson-row ${active ? "is-active" : ""} ${state.completed ? "is-complete" : ""}`} onClick={() => selectLesson(lesson.index)}>
              <span className="combined-lesson-status">{state.completed ? <CheckCircle2 size={21}/> : <Circle size={21}/>}</span>
              <span className="combined-lesson-copy"><small>STEP {lesson.index + 1} · {lesson.video[1]}</small><strong>{lesson.step}</strong><span className="combined-lesson-video-title"><PlayCircle size={13}/>{lesson.video[0]}</span>
                <span className="lesson-progress-track"><span style={{width:`${state.completed ? 100 : state.percent}%`}}/></span>
              </span>
              <span className={`combined-lesson-result ${state.completed ? "completed" : ""}`}>{state.completed ? "Completed" : `${state.percent}% watched`}</span>
            </button>;
          })}
        </div>
        <div className="combined-player-panel" id="active-lesson-player">
          <div className="combined-player-heading"><div><span className="section-kicker"><PlayCircle size={14}/> NOW LEARNING</span><h3>{activeLesson?.step}</h3><p>{activeLesson?.video[0]}</p></div><span className={`combined-lesson-result ${activeState.completed ? "completed" : ""}`}>{activeState.completed ? "Completed" : `${activeState.percent}% watched`}</span></div>
          {activeLesson && <TrackedYouTubePlayer key={activeLesson.key} video={activeLesson.video} lessonKey={activeLesson.key} initialState={activeState} onProgress={reportProgress}/>}
          <p className="combined-player-help">Tip: finish the video to complete this step. If a lesson is a YouTube search result, choose a video in the embedded player if YouTube supports search embeds for it.</p>
        </div>
      </div>
    </section>

    <section className="guide-section">
      <div className="guide-section-heading"><div><span className="section-kicker"><Target size={14}/> PRACTICE & APPLY</span><h2>{isCareer ? "Practice questions for this career" : base.name === "Aptitude" ? "Practice sets" : "Practice problems"}</h2><p>{base.name === "Aptitude" ? "Timed aptitude and reasoning practice." : "Open a problem, solve it yourself, then review your approach and complexity."}</p></div><a className="guide-text-link" href="https://leetcode.com/" target="_blank" rel="noopener noreferrer">LeetCode <ExternalLink size={14}/></a></div>
      <div className="guide-problem-list">{resources.problems.map((problem:any,index:number) => <a key={problem[0]} className="guide-problem-row" href={problem[2]} target="_blank" rel="noopener noreferrer"><span className="guide-problem-number">{String(index+1).padStart(2,"0")}</span><span className="guide-problem-title">{problem[0]}</span><span className={`guide-difficulty ${String(problem[1]).toLowerCase().replace(/\s+/g,"-")}`}>{problem[1]}</span><ExternalLink size={14}/></a>)}</div>
    </section>

    <section className="guide-section">
      <div className="guide-section-heading"><div><span className="section-kicker"><Lightbulb size={14}/> BUILD SOMETHING REAL</span><h2>Portfolio project ideas</h2><p>Turn learning into evidence of practical ability.</p></div></div>
      <div className="guide-project-grid">{resources.projects.map((project:string,index:number) => <article className="guide-project-card" key={project}><span>PROJECT 0{index+1}</span><h3>{project}</h3><p>Include a README, examples or screenshots, testing notes, and what you would improve next.</p></article>)}</div>
    </section>

    <section className="guide-section guide-related-section"><div><span className="section-kicker">KEEP YOUR MOMENTUM</span><h2>Explore related {isCareer ? "skills" : "career paths"}</h2><p>Continue your learning with a dedicated guide for each option.</p></div><div className="guide-related-links">{related.map(item => <a key={item.slug} href={`/guide/${isCareer ? "skill" : "career"}/${item.slug}`} className="guide-related-link">{item.name}<ArrowRight size={15}/></a>)}</div></section>
  </div></div>;
}
