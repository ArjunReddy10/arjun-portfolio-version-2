"use client";

/* eslint-disable @next/next/no-img-element -- Static relative assets preserve the existing GitHub Pages base path. */

import { Compass, FileText, Sparkles as SparklesIcon } from "lucide-react";
import { motion } from "motion/react";
import { lazy, Suspense, useEffect, useMemo, useRef, useState } from "react";
import type { StoryChapterId } from "../components/story-world";

const StoryWorld = lazy(() => import("../components/story-world"));

const storyChapters: { id: StoryChapterId; number: string; label: string; title: string; detail: string }[] = [
  { id: "origin", number: "00", label: "Spawn", title: "The builder behind the systems", detail: "Full-stack developer and VCU researcher turning ambitious ideas into reliable products." },
  { id: "builds", number: "01", label: "Builds", title: "Products people can actually use", detail: "Interactive interfaces, production websites, APIs, and data platforms built from brief to deployment." },
  { id: "research", number: "02", label: "Research", title: "AI inside real scientific work", detail: "Agent workflows, RAG, and structured biological analysis designed around the researcher—not the demo." },
  { id: "systems", number: "03", label: "Skill tree", title: "One connected engineering toolkit", detail: "React and Three.js up front; Python, FastAPI, PostgreSQL, automation, testing, and delivery underneath." },
  { id: "contact", number: "04", label: "Portal", title: "Let’s build the next useful thing", detail: "Richmond-based and open to teams working where web, AI, data, and operations meet." },
];

type Project = {
  id: string;
  number: string;
  title: string;
  eyebrow: string;
  year: string;
  role: string;
  statement: string;
  description: string;
  problem: string;
  build: string;
  signal: string;
  stack: string[];
  flow: string[];
  tone: string;
  visual: "scene" | "pipeline" | "agents" | "website";
  liveUrl?: string;
  repoUrl?: string;
  images?: { src: string; alt: string }[];
};

const projects: Project[] = [
  {
    id: "gbos",
    number: "01",
    title: "GB.OS",
    eyebrow: "Immersive 3D web experience",
    year: "2026",
    role: "Experience engineer",
    statement: "An ambitious front end needs a calm architecture underneath.",
    description:
      "A responsive browser-based experience engineered with reusable components, complex animation workflows, and an interactive 3D scene.",
    problem: "Turn a technically dense AI and research portfolio into a world people want to explore.",
    build: "A reusable Next.js interface with a real-time 3D scene, cinematic motion, research surfaces, and responsive fallbacks.",
    signal: "Shows product taste and engineering range without hiding the underlying information architecture.",
    stack: ["Next.js", "React", "TypeScript", "Three.js", "R3F", "GSAP"],
    flow: ["User input", "Component state", "3D scene", "Motion system"],
    tone: "lavender",
    visual: "scene",
    liveUrl: "https://arjunreddy10.github.io/gb-os-v2/",
    repoUrl: "https://github.com/ArjunReddy10/gb-os-v2",
    images: [
      { src: "./gbos-home.jpg", alt: "GB.OS intelligent systems landing page" },
      { src: "./gbos-research.jpg", alt: "GB.OS research publication database" },
      { src: "./gbos-boot.jpg", alt: "GB.OS animated system boot interface" },
    ],
  },
  {
    id: "federal",
    number: "02",
    title: "Federal Data Intelligence Pipeline",
    eyebrow: "Backend platform + delivery system",
    year: "2025",
    role: "Platform engineer",
    statement: "Messy inputs become validated, queryable, secured information.",
    description:
      "An end-to-end platform for API and CSV ingestion, validation, PostgreSQL persistence, analytics, secured FastAPI endpoints, automated testing, and deployment.",
    problem: "Public datasets arrive in inconsistent formats and are difficult to validate, query, and deliver safely.",
    build: "A typed ingestion and validation path backed by PostgreSQL, analytical endpoints, authentication, tests, containers, and CI/CD.",
    signal: "Demonstrates backend ownership from raw input through observable, secured delivery.",
    stack: ["Python", "FastAPI", "PostgreSQL", "Docker", "GitHub Actions", "CI/CD"],
    flow: ["API / CSV", "Validate", "Persist", "Analyze", "Secure API"],
    tone: "mint",
    visual: "pipeline",
    repoUrl: "https://github.com/ArjunReddy10/federal-data-intel-pipeline",
  },
  {
    id: "onco",
    number: "03",
    title: "OncoProfiling",
    eyebrow: "VCU research · AI agents + web",
    year: "2025–Now",
    role: "Graduate research assistant",
    statement: "AI becomes useful when it fits a real researcher workflow.",
    description:
      "Research-facing AI-agent and web capabilities for structured biological analysis, created through collaboration across software, data, and biomedical research domains.",
    problem: "Researchers need biological evidence and analytical context connected without losing traceability or workflow fit.",
    build: "Agent and retrieval workflows that structure questions, context, analysis, and outputs around the researcher’s task.",
    signal: "Applies AI to a real scientific workflow where clarity and collaboration matter as much as model capability.",
    stack: ["AI agents", "RAG", "OpenAI", "Web interfaces", "Research automation"],
    flow: ["Research question", "Structured context", "Agent workflow", "Researcher output"],
    tone: "blue",
    visual: "agents",
  },
  {
    id: "seetha",
    number: "04",
    title: "Seetha Kalyanam",
    eyebrow: "Production business website",
    year: "2026",
    role: "Designer + developer",
    statement: "A polished experience still has to work beautifully on a real phone.",
    description:
      "A responsive, mobile-first production website taken from interface design through implementation and deployment with reusable components and motion.",
    problem: "Translate a warm, handmade brand into a fast storefront story that still feels personal on mobile.",
    build: "A production Next.js experience with an expressive design system, reusable sections, responsive interactions, and motion.",
    signal: "Shows the complete path from creative brief to a polished live product for a real business.",
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Framer Motion"],
    flow: ["Creative brief", "Responsive system", "Build", "Deploy", "Iterate"],
    tone: "peach",
    visual: "website",
    liveUrl: "https://arjunreddy10.github.io/seetha-kalyanam/",
    repoUrl: "https://github.com/ArjunReddy10/seetha-kalyanam",
    images: [
      { src: "./seetha-home.jpg", alt: "Seetha Kalyanam production website landing page" },
      { src: "./seetha-products.jpg", alt: "Seetha Kalyanam handmade product collection" },
      { src: "./seetha-story.jpg", alt: "Seetha Kalyanam founder story section" },
    ],
  },
];

const processSteps = [
  {
    name: "Understand",
    detail: "Clarify the outcome, the user, the constraints, and what success can actually measure.",
    aside: "asking one more question has saved entire afternoons",
  },
  {
    name: "Prototype",
    detail: "Use AI-assisted workflows to make the risky idea tangible before over-investing in it.",
    aside: "fast does not have to mean fragile",
  },
  {
    name: "Engineer",
    detail: "Choose maintainable boundaries for components, data, APIs, environments, and integrations.",
    aside: "the boring foundation is secretly the cool part",
  },
  {
    name: "Pressure-test",
    detail: "Check the edges: accessibility, security, responsive behavior, failure states, and performance.",
    aside: "yes, I clicked the weird button twice",
  },
  {
    name: "Ship + learn",
    detail: "Release with instrumentation, documentation, and a clear path for feedback and iteration.",
    aside: "production is where the honest feedback lives",
  },
];

const skillGroups = [
  {
    id: "interfaces",
    number: "01",
    label: "Interfaces",
    title: "Structure with feeling",
    detail: "Accessible, responsive product surfaces with a clear system underneath the visual craft.",
    skills: ["React", "Next.js", "TypeScript", "Three.js", "R3F", "Motion", "Responsive design"],
    color: "lavender",
  },
  {
    id: "platforms",
    number: "02",
    label: "Platforms",
    title: "Complexity made usable",
    detail: "APIs, relational data, validation, and delivery paths designed as one understandable system.",
    skills: ["Python", "FastAPI", "PostgreSQL", "SQL", "REST APIs", "Docker"],
    color: "blue",
  },
  {
    id: "intelligence",
    number: "03",
    label: "AI + research",
    title: "Intelligence in context",
    detail: "Agent and retrieval workflows shaped around evidence, real users, and scientific collaboration.",
    skills: ["AI agents", "RAG", "OpenAI", "Research automation", "Web interfaces"],
    color: "mint",
  },
  {
    id: "delivery",
    number: "04",
    label: "Delivery",
    title: "A clear path to production",
    detail: "Tests, source control, continuous delivery, and feedback loops that make ambitious work dependable.",
    skills: ["Git", "Testing", "GitHub Actions", "CI/CD", "Deployment", "Automation"],
    color: "peach",
  },
];

const milestones = [
  {
    year: "2024",
    label: "Foundation",
    title: "Bachelor’s in Computer Science",
    place: "Kakatiya University",
    detail: "Built the computer-science foundation that now supports work across interfaces, APIs, data, and AI.",
  },
  {
    year: "2025",
    label: "Deepening",
    title: "M.S. in Computer Science",
    place: "Virginia Commonwealth University",
    detail: "Moved deeper into advanced systems, research collaboration, and practical AI-assisted product work.",
  },
  {
    year: "2025–Now",
    label: "Research",
    title: "VCU Research Assistant",
    place: "AI agents × biological analysis",
    detail: "Building research-facing agent and web workflows across software, data, and biomedical domains.",
  },
  {
    year: "Now",
    label: "Shipping",
    title: "Full-stack product builder",
    place: "Richmond, Virginia",
    detail: "Turning ambitious briefs into interactive experiences, production websites, APIs, and data platforms.",
  },
];

function trapFocus(event: KeyboardEvent, container: HTMLElement | null) {
  if (event.key !== "Tab" || !container) return;
  const focusable = Array.from(
    container.querySelectorAll<HTMLElement>('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'),
  ).filter((element) => !element.hasAttribute("hidden"));
  if (!focusable.length) return;
  const first = focusable[0];
  const last = focusable[focusable.length - 1];
  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault();
    first.focus();
  }
}

function ProjectVisual({ type }: { type: Project["visual"] }) {
  if (type === "scene") {
    return (
      <div className="project-visual scene-visual" aria-hidden="true">
        <img className="project-shot" src="./gbos-home.jpg" alt="" />
        <div className="shot-glow" />
        <div className="scene-chip chip-one">live system</div>
        <div className="scene-chip chip-two">interactive portfolio</div>
      </div>
    );
  }

  if (type === "pipeline") {
    return (
      <div className="project-visual pipeline-visual" aria-hidden="true">
        <div className="pipe-node"><small>01</small><strong>INPUT</strong></div>
        <div className="pipe-line"><i /><i /><i /></div>
        <div className="pipe-node pipe-node-main"><small>02</small><strong>FASTAPI</strong></div>
        <div className="pipe-line"><i /><i /><i /></div>
        <div className="pipe-node"><small>03</small><strong>POSTGRES</strong></div>
        <div className="data-pulse pulse-one" />
        <div className="data-pulse pulse-two" />
      </div>
    );
  }

  if (type === "agents") {
    return (
      <div className="project-visual agents-visual" aria-hidden="true">
        <div className="agent-core">AI</div>
        <div className="agent-node agent-one">context</div>
        <div className="agent-node agent-two">analysis</div>
        <div className="agent-node agent-three">researcher</div>
        <div className="agent-link link-one" />
        <div className="agent-link link-two" />
        <div className="agent-link link-three" />
      </div>
    );
  }

  return (
    <div className="project-visual website-visual" aria-hidden="true">
      <img className="project-shot seetha-shot" src="./seetha-home.jpg" alt="" />
      <div className="shot-glow warm" />
      <div className="glass website-label">Production website <span>↗</span></div>
    </div>
  );
}

export default function Home() {
  const modalRef = useRef<HTMLDivElement>(null);
  const modalCloseRef = useRef<HTMLButtonElement>(null);
  const exploreRef = useRef<HTMLDivElement>(null);
  const exploreCloseRef = useRef<HTMLButtonElement>(null);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [activeStep, setActiveStep] = useState(0);
  const [activeSkill, setActiveSkill] = useState(0);
  const [activeMilestone, setActiveMilestone] = useState(2);
  const [activeChapter, setActiveChapter] = useState<StoryChapterId>("origin");
  const [exploreMode, setExploreMode] = useState(false);
  const [showWorld, setShowWorld] = useState(false);
  const memeMode = true;

  const activeProcess = useMemo(() => processSteps[activeStep], [activeStep]);
  const activeStory = useMemo(
    () => storyChapters.find((chapter) => chapter.id === activeChapter) ?? storyChapters[0],
    [activeChapter],
  );
  const activeSkillGroup = skillGroups[activeSkill];
  const currentMilestone = milestones[activeMilestone];

  useEffect(() => {
    const fallback = window.matchMedia("(prefers-reduced-motion: reduce), (max-width: 720px)");
    if (fallback.matches) return;
    const probe = document.createElement("canvas");
    const hasWebGL = Boolean(probe.getContext("webgl2") || probe.getContext("webgl"));
    const lowPowerDevice = navigator.hardwareConcurrency > 0 && navigator.hardwareConcurrency <= 2;
    if (!hasWebGL || lowPowerDevice) return;
    const revealWorld = () => setShowWorld(true);
    if ("requestIdleCallback" in window) {
      const idle = window.requestIdleCallback(revealWorld, { timeout: 1400 });
      return () => window.cancelIdleCallback(idle);
    }
    const timeout = window.setTimeout(revealWorld, 700);
    return () => window.clearTimeout(timeout);
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let scrollFrame = 0;
    let pointerFrame = 0;

    const updateScroll = () => {
      scrollFrame = 0;
      const max = Math.max(document.body.scrollHeight - window.innerHeight, 1);
      root.style.setProperty("--scroll-y", `${window.scrollY}px`);
      root.style.setProperty("--scroll-progress", `${window.scrollY / max}`);
    };
    const onScroll = () => {
      if (!scrollFrame) scrollFrame = window.requestAnimationFrame(updateScroll);
    };
    const onPointer = (event: PointerEvent) => {
      if (reduceMotion || pointerFrame) return;
      pointerFrame = window.requestAnimationFrame(() => {
        pointerFrame = 0;
        root.style.setProperty("--pointer-x", `${event.clientX}px`);
        root.style.setProperty("--pointer-y", `${event.clientY}px`);
      });
    };
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.isIntersecting && entry.target.classList.add("is-visible")),
      { threshold: 0.12 }
    );
    document.querySelectorAll(".reveal").forEach((element) => observer.observe(element));

    updateScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("pointermove", onPointer, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pointermove", onPointer);
      observer.disconnect();
      if (scrollFrame) window.cancelAnimationFrame(scrollFrame);
      if (pointerFrame) window.cancelAnimationFrame(pointerFrame);
    };
  }, []);

  useEffect(() => {
    if (!selectedProject) return;
    const previouslyFocused = document.activeElement as HTMLElement | null;
    const focusFrame = window.requestAnimationFrame(() => modalCloseRef.current?.focus());
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelectedProject(null);
      trapFocus(event, modalRef.current);
    };
    document.body.classList.add("modal-open");
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.classList.remove("modal-open");
      window.removeEventListener("keydown", onKey);
      window.cancelAnimationFrame(focusFrame);
      previouslyFocused?.focus();
    };
  }, [selectedProject]);

  useEffect(() => {
    if (!exploreMode) return;
    const previouslyFocused = document.activeElement as HTMLElement | null;
    const focusFrame = window.requestAnimationFrame(() => exploreCloseRef.current?.focus());
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setExploreMode(false);
      trapFocus(event, exploreRef.current);
    };
    document.body.classList.add("explore-open");
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.classList.remove("explore-open");
      window.removeEventListener("keydown", onKey);
      window.cancelAnimationFrame(focusFrame);
      previouslyFocused?.focus();
    };
  }, [exploreMode]);

  return (
    <main className={`site-shell ${memeMode ? "meme-mode" : ""}`}>
      <div className="scroll-progress" aria-hidden="true" />
      <div className="cursor-light" aria-hidden="true" />
      <div className="aurora aurora-one" />
      <div className="aurora aurora-two" />
      <div className="aurora aurora-three" />

      <nav className="glass nav" aria-label="Primary navigation">
        <a className="brand" href="#top" aria-label="Arjun Reddy Banda, home">ARB<span>.</span></a>
        <div className="nav-links">
          <a href="#work">Work</a>
          <a href="#skills">Skills</a>
          <a href="#journey">Journey</a>
          <a href="#about">About</a>
        </div>
        <div className="nav-actions">
          <button className="nav-explore" type="button" onClick={() => setExploreMode(true)}>
            <Compass size={14} aria-hidden="true" /> Explore world
          </button>
          <a className="nav-cta" href="#contact">Say hello</a>
        </div>
      </nav>

      <motion.section
        className="hero hero-v3"
        id="top"
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="hero-copy hero-copy-v3">
          <div className="view-label"><span>Quick view</span><i /> recruiter-first · 60 second scan</div>
          <div className="glass eyebrow"><span className="status-dot" /> Richmond, VA · available for the right team</div>
          <h1>I build systems<br />you can <em>feel.</em></h1>
          <p className="hero-lede">
            I turn ambitious ideas into reliable web products—across interactive interfaces,
            AI agents, APIs, automation, and production systems.
          </p>
          <div className="hero-actions">
            <button className="button button-primary explore-cta" type="button" onClick={() => setExploreMode(true)}>
              <Compass size={17} aria-hidden="true" /> Enter explore mode <span>↗</span>
            </button>
            <a className="button glass" href="./arjun-reddy-banda-resume.pdf" target="_blank" rel="noreferrer">
              <FileText size={17} aria-hidden="true" /> Résumé
            </a>
          </div>
          <div className="proof-row" aria-label="Core capabilities">
            <span>Full-stack</span><i />
            <span>AI + research</span><i />
            <span>3D web</span>
          </div>
        </div>

        <div className="glass world-preview" aria-label="Interactive preview of Arjun's story world">
          <div className="world-preview-bar">
            <div><span className="world-live" /> STORY WORLD / ONLINE</div>
            <small>Drag-free · select a chapter</small>
          </div>
          <div className="world-canvas-shell">
            {showWorld ? (
              <Suspense fallback={<div className="world-fallback"><SparklesIcon aria-hidden="true" /><span>Calibrating world…</span></div>}>
                <StoryWorld activeChapter={activeChapter} onSelect={setActiveChapter} compact />
              </Suspense>
            ) : (
              <div className="world-fallback world-static" aria-hidden="true"><span /><i /><i /><i /><i /></div>
            )}
          </div>
          <div className="chapter-rail" aria-label="Story chapters">
            {storyChapters.map((chapter) => (
              <button
                key={chapter.id}
                type="button"
                className={chapter.id === activeChapter ? "active" : ""}
                onClick={() => setActiveChapter(chapter.id)}
                aria-pressed={chapter.id === activeChapter}
              >
                <span>{chapter.number}</span>{chapter.label}
              </button>
            ))}
          </div>
          <div className="world-caption" aria-live="polite">
            <span>{activeStory.number}</span>
            <div><strong>{activeStory.title}</strong><p>{activeStory.detail}</p></div>
          </div>
        </div>
      </motion.section>

      <section className="glass recruiter-brief reveal is-visible" aria-label="Recruiter snapshot">
        <div><span>Focus</span><strong>Full-stack products</strong><small>Web · AI · data · automation</small></div>
        <div><span>Proof</span><strong>4 selected builds</strong><small>From research tools to live brands</small></div>
        <div><span>Education</span><strong>M.S. Computer Science</strong><small>Virginia Commonwealth University</small></div>
        <div className="brief-links">
          <a href="https://github.com/ArjunReddy10" target="_blank" rel="noreferrer">GitHub ↗</a>
          <a href="mailto:arjunreddybanda08@gmail.com">Email ↗</a>
        </div>
      </section>

      <div className="ticker" aria-hidden="true">
        <div>INTERFACES ✦ SYSTEMS ✦ AI AGENTS ✦ APIs ✦ AUTOMATION ✦ SHIP IT, THEN LEARN ✦ INTERFACES ✦ SYSTEMS ✦ AI AGENTS ✦ APIs ✦</div>
      </div>

      <section className="section work-section" id="work">
        <div className="section-heading reveal">
          <div><span className="section-number">01</span><p className="section-kicker">Selected work</p></div>
          <h2>Different surfaces.<br /><em>One engineering mindset.</em></h2>
          <p>Each project starts with a different problem. The thread is turning complexity into something people can actually use.</p>
        </div>

        <div className="project-list">
          {projects.map((project, index) => (
            <button
              className={`glass project-card project-${project.tone} reveal`}
              type="button"
              key={project.id}
              onClick={() => setSelectedProject(project)}
              aria-label={`Open ${project.title} case study`}
            >
              <div className="project-copy">
                <div className="project-meta"><span>{project.number}</span><p>{project.eyebrow}</p></div>
                <div className="project-proof"><span>{project.year}</span><i />{project.role}</div>
                <h3>{project.title}</h3>
                <p className="project-statement">{project.statement}</p>
                <div className="stack-row">{project.stack.slice(0, 4).map((item) => <span key={item}>{item}</span>)}</div>
                <div className="open-project">Read the story <span>↗</span></div>
              </div>
              <ProjectVisual type={project.visual} />
              {memeMode && index === 1 && <span className="glass card-caption">data entered the chat</span>}
              {memeMode && index === 2 && <span className="glass card-caption caption-right">AI, but make it useful</span>}
            </button>
          ))}
        </div>
      </section>

      <section className="section process-section" id="process">
        <div className="section-heading compact reveal">
          <div><span className="section-number">02</span><p className="section-kicker">How I build</p></div>
          <h2>Fast ideas deserve<br /><em>a trustworthy path to production.</em></h2>
        </div>

        <div className="process-console glass reveal">
          <div className="process-tabs" role="tablist" aria-label="Development process">
            {processSteps.map((step, index) => (
              <button
                key={step.name}
                type="button"
                role="tab"
                aria-selected={activeStep === index}
                className={activeStep === index ? "active" : ""}
                onClick={() => setActiveStep(index)}
              >
                <span>{String(index + 1).padStart(2, "0")}</span>{step.name}
              </button>
            ))}
          </div>
          <div className="process-display" role="tabpanel">
            <div className="process-visual" aria-hidden="true">
              {processSteps.map((step, index) => <i key={step.name} className={index <= activeStep ? "complete" : ""} />)}
              <span style={{ left: `${activeStep * 25}%` }}>{activeStep + 1}</span>
            </div>
            <p className="process-label">Step {String(activeStep + 1).padStart(2, "0")}</p>
            <h3>{activeProcess.name}</h3>
            <p>{activeProcess.detail}</p>
            <div className="glass process-aside">{memeMode ? activeProcess.aside : "clear decisions, visible progress"}</div>
          </div>
        </div>
      </section>

      <section className="section toolkit-section" id="skills">
        <div className="section-heading reveal">
          <div><span className="section-number">03</span><p className="section-kicker">Interactive skill tree</p></div>
          <h2>Not a wall of logos.<br /><em>A connected toolkit.</em></h2>
          <p>Select a branch to see how interface craft, platform work, applied AI, and delivery connect across the products I build.</p>
        </div>

        <div className="glass skill-tree reveal">
          <div className="skill-map" role="tablist" aria-label="Skill tree branches">
            <div className="skill-root" aria-hidden="true"><span>ARB</span><small>build system</small></div>
            {skillGroups.map((group, index) => (
              <button
                key={group.id}
                type="button"
                role="tab"
                aria-selected={activeSkill === index}
                className={`skill-node skill-${group.color} ${activeSkill === index ? "active" : ""}`}
                onClick={() => setActiveSkill(index)}
              >
                <span>{group.number}</span><strong>{group.label}</strong><small>{group.skills.length} nodes</small>
              </button>
            ))}
            <div className="skill-connectors" aria-hidden="true"><i /><i /><i /><i /></div>
          </div>
          <motion.article
            className={`skill-detail skill-detail-${activeSkillGroup.color}`}
            role="tabpanel"
            key={activeSkillGroup.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: .35 }}
          >
            <p><span>{activeSkillGroup.number}</span> {activeSkillGroup.label}</p>
            <h3>{activeSkillGroup.title}</h3>
            <p>{activeSkillGroup.detail}</p>
            <div className="skill-chips">{activeSkillGroup.skills.map((skill) => <span key={skill}>{skill}</span>)}</div>
            <div className="skill-route"><span>Explore</span><i />Understand<i />Engineer<i />Ship</div>
          </motion.article>
        </div>
      </section>

      <section className="section timeline-section" id="journey">
        <div className="section-heading reveal">
          <div><span className="section-number">04</span><p className="section-kicker">Journey timeline</p></div>
          <h2>Built in chapters.<br /><em>Always compounding.</em></h2>
          <p>Education, research, and production work are not separate tracks—they keep feeding the same way of building.</p>
        </div>
        <div className="glass journey-console reveal">
          <div className="journey-track" role="tablist" aria-label="Career and education timeline">
            {milestones.map((milestone, index) => (
              <button
                key={`${milestone.year}-${milestone.label}`}
                type="button"
                role="tab"
                aria-selected={activeMilestone === index}
                className={activeMilestone === index ? "active" : ""}
                onClick={() => setActiveMilestone(index)}
              >
                <i /><span>{milestone.year}</span><strong>{milestone.label}</strong>
              </button>
            ))}
          </div>
          <motion.article
            className="journey-story"
            role="tabpanel"
            data-year={currentMilestone.year}
            key={`${currentMilestone.year}-${currentMilestone.label}`}
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: .4 }}
          >
            <span>{currentMilestone.year}</span>
            <p>{currentMilestone.label}</p>
            <h3>{currentMilestone.title}</h3>
            <strong>{currentMilestone.place}</strong>
            <p>{currentMilestone.detail}</p>
          </motion.article>
        </div>
      </section>

      <section className="section about-section" id="about">
        <div className="glass about-panel reveal">
          <div className="about-photo">
            <img src="./arjun-bridge.jpg" alt="Arjun Reddy Banda beneath the Manhattan Bridge in New York" />
            <span className="glass about-sticker">Richmond<br />based ✦</span>
          </div>
          <div className="about-copy">
            <span className="section-number">05</span>
            <p className="section-kicker">A little context</p>
            <h2>I like the point where design, engineering, and experimentation meet.</h2>
            <p>
              I&apos;m a full-stack web developer and VCU research assistant building responsive applications,
              REST APIs, AI-assisted systems, automation workflows, and data platforms. I care about making
              ambitious work understandable—to users, collaborators, and the people responsible for it after launch.
            </p>
            <div className="education-row">
              <div><span>2025</span><strong>M.S. Computer Science</strong><small>Virginia Commonwealth University</small></div>
              <div><span>2024</span><strong>Bachelor&apos;s in Computer Science</strong><small>Kakatiya University</small></div>
            </div>
          </div>
        </div>
      </section>

      <section className="section contact-section" id="contact">
        <div className="glass contact-panel reveal">
          <p className="section-kicker">Final portal · Hire me</p>
          <h2>Let&apos;s build something<br /><em>useful and memorable.</em></h2>
          <p className="contact-intro">I&apos;m based in Richmond, Virginia, and interested in teams building thoughtful products where web, AI, data, and operations meet.</p>
          <div className="contact-actions">
            <a className="button button-primary" href="mailto:arjunreddybanda08@gmail.com?subject=Let%27s%20build%20something%20together">Start a conversation <span>↗</span></a>
            <a className="button glass" href="tel:+18046160452">804-616-0452</a>
            <a className="button glass" href="./arjun-reddy-banda-resume.pdf" target="_blank" rel="noreferrer">Résumé</a>
            <a className="button glass" href="https://github.com/ArjunReddy10" target="_blank" rel="noreferrer">GitHub</a>
          </div>
          <div className="contact-orbit" aria-hidden="true"><i /><i /><i /><span>ARB</span></div>
        </div>
      </section>

      <footer>
        <a className="brand" href="#top">ARB<span>.</span></a>
        <p>Designed around curiosity. Engineered around follow-through.</p>
        <a href="#top">Back to top ↑</a>
      </footer>

      {exploreMode && (
        <motion.div
          ref={exploreRef}
          className="explore-world"
          role="dialog"
          aria-modal="true"
          aria-label="Explore Arjun's interactive story world"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <header className="explore-header glass">
            <a className="brand" href="#top" onClick={() => setExploreMode(false)}>ARB<span>.</span></a>
            <div><span className="world-live" /> Explore mode <small>Chapter {activeStory.number}</small></div>
            <button ref={exploreCloseRef} type="button" onClick={() => setExploreMode(false)} aria-label="Close explore mode">Return to quick view <kbd>Esc</kbd></button>
          </header>

          <div className="explore-canvas" aria-hidden={!showWorld}>
            {showWorld ? (
              <Suspense fallback={<div className="world-fallback"><SparklesIcon aria-hidden="true" /><span>Opening the world…</span></div>}>
                <StoryWorld activeChapter={activeChapter} onSelect={setActiveChapter} />
              </Suspense>
            ) : (
              <div className="world-fallback world-static"><span /><i /><i /><i /><i /></div>
            )}
          </div>

          <motion.aside
            className="explore-story glass"
            key={activeStory.id}
            initial={{ opacity: 0, x: -18 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.45 }}
          >
            <p><span>{activeStory.number}</span> {activeStory.label}</p>
            <h2>{activeStory.title}</h2>
            <p>{activeStory.detail}</p>
            <a href={activeStory.id === "contact" ? "#contact" : activeStory.id === "origin" ? "#about" : activeStory.id === "systems" ? "#process" : "#work"} onClick={() => setExploreMode(false)}>
              Open this chapter in quick view <span>↘</span>
            </a>
          </motion.aside>

          <nav className="explore-nav glass" aria-label="Explore story chapters">
            {storyChapters.map((chapter) => (
              <button key={chapter.id} type="button" className={chapter.id === activeChapter ? "active" : ""} onClick={() => setActiveChapter(chapter.id)}>
                <span>{chapter.number}</span><strong>{chapter.label}</strong>
              </button>
            ))}
          </nav>
          <p className="explore-hint">Select a world or use the chapter dock</p>
        </motion.div>
      )}

      {selectedProject && (
        <div ref={modalRef} className="project-modal">
          <button className="modal-backdrop" type="button" tabIndex={-1} aria-label="Close case study" onClick={() => setSelectedProject(null)} />
          <div className={`glass modal-panel project-${selectedProject.tone}`} role="dialog" aria-modal="true" aria-labelledby="modal-title">
            <button ref={modalCloseRef} className="modal-close" type="button" onClick={() => setSelectedProject(null)} aria-label="Close case study">×</button>
            <div className="modal-visual"><ProjectVisual type={selectedProject.visual} /></div>
            <div className="modal-copy">
              <div className="project-meta"><span>{selectedProject.number}</span><p>{selectedProject.eyebrow}</p></div>
              <div className="project-proof"><span>{selectedProject.year}</span><i />{selectedProject.role}</div>
              <h2 id="modal-title">{selectedProject.title}</h2>
              <p className="modal-statement">{selectedProject.statement}</p>
              <p>{selectedProject.description}</p>
              <div className="case-grid">
                <div><span>Problem</span><p>{selectedProject.problem}</p></div>
                <div><span>What I built</span><p>{selectedProject.build}</p></div>
                <div><span>Why it matters</span><p>{selectedProject.signal}</p></div>
              </div>
              <div className="modal-flow">
                {selectedProject.flow.map((item, index) => <div key={item}><span>{index + 1}</span><strong>{item}</strong>{index < selectedProject.flow.length - 1 && <i>→</i>}</div>)}
              </div>
              <div className="stack-row">{selectedProject.stack.map((item) => <span key={item}>{item}</span>)}</div>
              <div className="modal-actions">
                {selectedProject.liveUrl && <a className="button button-primary modal-live" href={selectedProject.liveUrl} target="_blank" rel="noreferrer">View live project <span>↗</span></a>}
                {selectedProject.repoUrl && <a className="button glass modal-live" href={selectedProject.repoUrl} target="_blank" rel="noreferrer">View repository <span>↗</span></a>}
              </div>
              {selectedProject.images && (
                <div className="modal-gallery">
                  {selectedProject.images.slice(1).map((image) => <img key={image.src} src={image.src} alt={image.alt} />)}
                </div>
              )}
              {!selectedProject.images && <p className="asset-note">A project screenshot can be added here when a safe public visual is available.</p>}
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
