"use client";

import { useEffect, useMemo, useState } from "react";

type Project = {
  id: string;
  number: string;
  title: string;
  eyebrow: string;
  statement: string;
  description: string;
  stack: string[];
  flow: string[];
  tone: string;
  visual: "scene" | "pipeline" | "agents" | "website";
  liveUrl?: string;
  images?: { src: string; alt: string }[];
};

const projects: Project[] = [
  {
    id: "gbos",
    number: "01",
    title: "GB.OS",
    eyebrow: "Immersive 3D web experience",
    statement: "An ambitious front end needs a calm architecture underneath.",
    description:
      "A responsive browser-based experience engineered with reusable components, complex animation workflows, and an interactive 3D scene.",
    stack: ["Next.js", "React", "TypeScript", "Three.js", "R3F", "GSAP"],
    flow: ["User input", "Component state", "3D scene", "Motion system"],
    tone: "lavender",
    visual: "scene",
    liveUrl: "https://arjunreddy10.github.io/gb-os-v2/",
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
    statement: "Messy inputs become validated, queryable, secured information.",
    description:
      "An end-to-end platform for API and CSV ingestion, validation, PostgreSQL persistence, analytics, secured FastAPI endpoints, automated testing, and deployment.",
    stack: ["Python", "FastAPI", "PostgreSQL", "Docker", "GitHub Actions", "CI/CD"],
    flow: ["API / CSV", "Validate", "Persist", "Analyze", "Secure API"],
    tone: "mint",
    visual: "pipeline",
  },
  {
    id: "onco",
    number: "03",
    title: "OncoProfiling",
    eyebrow: "VCU research · AI agents + web",
    statement: "AI becomes useful when it fits a real researcher workflow.",
    description:
      "Research-facing AI-agent and web capabilities for structured biological analysis, created through collaboration across software, data, and biomedical research domains.",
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
    statement: "A polished experience still has to work beautifully on a real phone.",
    description:
      "A responsive, mobile-first production website taken from interface design through implementation and deployment with reusable components and motion.",
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Framer Motion"],
    flow: ["Creative brief", "Responsive system", "Build", "Deploy", "Iterate"],
    tone: "peach",
    visual: "website",
    liveUrl: "https://arjunreddy10.github.io/seetha-kalyanam/",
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
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [activeStep, setActiveStep] = useState(0);
  const [memeMode, setMemeMode] = useState(true);

  const activeProcess = useMemo(() => processSteps[activeStep], [activeStep]);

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
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && setSelectedProject(null);
    document.body.classList.add("modal-open");
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.classList.remove("modal-open");
      window.removeEventListener("keydown", onKey);
    };
  }, [selectedProject]);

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
          <a href="#process">Process</a>
          <a href="#about">About</a>
        </div>
        <div className="nav-actions">
          <button className="meme-toggle" type="button" aria-pressed={memeMode} onClick={() => setMemeMode((value) => !value)}>
            <span>meme mode</span><i />
          </button>
          <a className="nav-cta" href="#contact">Say hello</a>
        </div>
      </nav>

      <section className="hero" id="top">
        <div className="hero-copy reveal is-visible">
          <div className="glass eyebrow"><span className="status-dot" /> Richmond, VA · available for the right team</div>
          <h1>I turn ambitious ideas into <em>reliable web products.</em></h1>
          <p>
            Full-stack developer working across interactive interfaces, AI agents,
            APIs, automation, and production systems.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="#work">See selected work <span>↘</span></a>
            <a className="button glass" href="./arjun-reddy-banda-resume.pdf" target="_blank">View résumé <span>↗</span></a>
          </div>
          <div className="proof-row" aria-label="Core capabilities">
            <span>React + TypeScript</span><i />
            <span>AI-assisted builds</span><i />
            <span>APIs + systems</span>
          </div>
        </div>

        <div className="portrait-stage" aria-label="Portrait area ready for Arjun's photograph">
          <div className="portrait-cable" aria-hidden="true" />
          <div className="glass portrait-frame">
            <img className="portrait-photo" src="./arjun-bridge.jpg" alt="Arjun Reddy Banda beneath the Manhattan Bridge in New York" />
            <div className="portrait-shine" />
          </div>
          <div className="glass hanging-tag">Full-stack<br />developer</div>
          <div className="glass meme-note">{memeMode ? <>yes, I checked<br />the production logs ✦</> : <>reliable by<br />design ✦</>}</div>
          <div className="glass tiny-window">
            <span>currently cooking</span>
            <strong>AI × WEB</strong>
            <div><i /><i /><i /><i /></div>
          </div>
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
                <h3>{project.title}</h3>
                <p className="project-statement">{project.statement}</p>
                <div className="stack-row">{project.stack.slice(0, 4).map((item) => <span key={item}>{item}</span>)}</div>
                <div className="open-project">Open case study <span>↗</span></div>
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

      <section className="section toolkit-section">
        <div className="section-heading reveal">
          <div><span className="section-number">03</span><p className="section-kicker">Working toolkit</p></div>
          <h2>Enough range to connect<br /><em>the full product.</em></h2>
          <p>I work across the interface, the API, the data, and the delivery path—then communicate what is happening along the way.</p>
        </div>

        <div className="toolkit-grid">
          <article className="glass toolkit-card toolkit-large reveal">
            <span className="toolkit-symbol">{`{ }`}</span>
            <p>Front end</p>
            <h3>Interfaces with structure and feeling.</h3>
            <div className="tool-list"><span>React</span><span>Next.js</span><span>TypeScript</span><span>Three.js</span><span>Responsive design</span></div>
          </article>
          <article className="glass toolkit-card reveal">
            <span className="toolkit-symbol">⇄</span>
            <p>Back end + data</p>
            <h3>APIs that make complexity usable.</h3>
            <div className="tool-list"><span>Python</span><span>FastAPI</span><span>PostgreSQL</span><span>SQL</span></div>
          </article>
          <article className="glass toolkit-card reveal">
            <span className="toolkit-symbol">✦</span>
            <p>AI + automation</p>
            <h3>AI inside a real workflow.</h3>
            <div className="tool-list"><span>AI agents</span><span>RAG</span><span>OpenAI</span><span>Lovable</span><span>Zapier</span></div>
          </article>
          <article className="glass toolkit-card toolkit-wide reveal">
            <span className="toolkit-symbol">↗</span>
            <p>Delivery</p>
            <h3>From local idea to observable production.</h3>
            <div className="delivery-track" aria-hidden="true"><span>Git</span><i /><span>Tests</span><i /><span>Docker</span><i /><span>CI/CD</span><i /><span>Deploy</span></div>
          </article>
        </div>
      </section>

      <section className="section about-section" id="about">
        <div className="glass about-panel reveal">
          <div className="about-photo">
            <img src="./arjun-bridge.jpg" alt="Arjun Reddy Banda beneath the Manhattan Bridge in New York" />
            <span className="glass about-sticker">Richmond<br />based ✦</span>
          </div>
          <div className="about-copy">
            <span className="section-number">04</span>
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
          <p className="section-kicker">Have an ambitious idea?</p>
          <h2>Let&apos;s make it <em>reliable.</em></h2>
          <p className="contact-intro">I&apos;m based in Richmond, Virginia, and interested in teams building useful products at the intersection of web, AI, data, and operations.</p>
          <div className="contact-actions">
            <a className="button button-primary" href="mailto:arjunreddybanda08@gmail.com">Email me <span>↗</span></a>
            <a className="button glass" href="tel:+18046160452">804-616-0452</a>
            <a className="button glass" href="./arjun-reddy-banda-resume.pdf" target="_blank">Résumé</a>
          </div>
          <div className="contact-orbit" aria-hidden="true"><i /><i /><i /><span>ARB</span></div>
        </div>
      </section>

      <footer>
        <a className="brand" href="#top">ARB<span>.</span></a>
        <p>Designed around curiosity. Engineered around follow-through.</p>
        <a href="#top">Back to top ↑</a>
      </footer>

      {selectedProject && (
        <div className="project-modal" role="dialog" aria-modal="true" aria-labelledby="modal-title" onMouseDown={(event) => event.target === event.currentTarget && setSelectedProject(null)}>
          <div className={`glass modal-panel project-${selectedProject.tone}`}>
            <button className="modal-close" type="button" onClick={() => setSelectedProject(null)} aria-label="Close case study">×</button>
            <div className="modal-visual"><ProjectVisual type={selectedProject.visual} /></div>
            <div className="modal-copy">
              <div className="project-meta"><span>{selectedProject.number}</span><p>{selectedProject.eyebrow}</p></div>
              <h2 id="modal-title">{selectedProject.title}</h2>
              <p className="modal-statement">{selectedProject.statement}</p>
              <p>{selectedProject.description}</p>
              <div className="modal-flow">
                {selectedProject.flow.map((item, index) => <div key={item}><span>{index + 1}</span><strong>{item}</strong>{index < selectedProject.flow.length - 1 && <i>→</i>}</div>)}
              </div>
              <div className="stack-row">{selectedProject.stack.map((item) => <span key={item}>{item}</span>)}</div>
              {selectedProject.liveUrl && <a className="button button-primary modal-live" href={selectedProject.liveUrl} target="_blank" rel="noreferrer">View live project <span>↗</span></a>}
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
