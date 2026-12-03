import { useEffect, useState } from "react";
import { Link, NavLink, Route, Routes, useLocation } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  siC, siFlask, siGithub, siHuggingface, siJupyter, siMongodb, siMysql,
  siNumpy, siOpencv, siPandas, siPython, siReact, siScikitlearn,
} from "simple-icons";
import {
  ArrowDown, ArrowDownRight, ArrowLeft, ArrowRight, ArrowUpRight, Award,
  BookOpen, Code2, Download, ExternalLink, Github,
  GraduationCap, Layers3, Menu, Moon, Network, Printer, Radar, Sparkles,
  Sun, X, Database, BriefcaseBusiness, FileText, HeartPulse, Linkedin,
  Mail, Search, ShieldCheck, Workflow,
} from "lucide-react";
import {
  certificates, education, links, milestones, navigation, projects,
  researchAreas, skillGroups,
} from "./content";

const ease = [0.22, 1, 0.36, 1] as const;
const pageTitles: Record<string, string> = {
  "/": "Saikishore P — AI/ML Engineer",
  "/about": "About — Saikishore P",
  "/skills": "Technical Skills — Saikishore P",
  "/experience": "Experience — Saikishore P",
  "/projects": "Projects — Saikishore P",
  "/research": "Research — Saikishore P",
  "/certifications": "Certifications — Saikishore P",
  "/achievements": "Achievements — Saikishore P",
  "/education": "Education — Saikishore P",
  "/resume": "Resume — Saikishore P",
  "/contact": "Contact — Saikishore P",
};

function Reveal({ children, className = "", delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduced ? false : { opacity: 0, y: 22 }}
      whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.65, delay, ease }}
    >
      {children}
    </motion.div>
  );
}

function App() {
  const location = useLocation();
  const reducedMotion = useReducedMotion();
  const [theme, setTheme] = useState<"dark" | "light">(() => {
    try {
      return localStorage.getItem("portfolio-theme") === "light" ? "light" : "dark";
    } catch {
      return "dark";
    }
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try { localStorage.setItem("portfolio-theme", theme); } catch { /* Storage can be disabled. */ }
  }, [theme]);

  useEffect(() => {
    const project = projects.find((item) => location.pathname === `/projects/${item.id}`);
    document.title = pageTitles[location.pathname] ?? (project ? `${project.title} — Saikishore P` : "Page not found — Saikishore P");
    window.scrollTo({ top: 0, behavior: "instant" });
    const meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute("content", descriptionFor(location.pathname));
  }, [location.pathname]);

  useEffect(() => {
    const timer = window.setTimeout(() => setLoading(false), 620);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    const move = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      document.documentElement.style.setProperty("--pointer-x", `${event.clientX}px`);
      document.documentElement.style.setProperty("--pointer-y", `${event.clientY}px`);
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, []);

  return (
    <div className="site-shell">
      <a className="skip-link" href="#main-content">Skip to content</a>
      <div className="ambient ambient-one" aria-hidden="true" />
      <div className="ambient ambient-two" aria-hidden="true" />
      <Header theme={theme} onTheme={() => setTheme(theme === "dark" ? "light" : "dark")} />
      <main id="main-content">
        <AnimatePresence mode="wait">
          <motion.div key={location.pathname} initial={reducedMotion ? false : { opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }} exit={reducedMotion ? undefined : { opacity: 0, y: -4 }} transition={{ duration: reducedMotion ? 0 : 0.24 }}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/skills" element={<Skills />} />
              <Route path="/experience" element={<Experience />} />
              <Route path="/projects" element={<Projects />} />
              <Route path="/projects/:id" element={<ProjectDetail />} />
              <Route path="/research" element={<Research />} />
              <Route path="/certifications" element={<Certifications />} />
              <Route path="/achievements" element={<Achievements />} />
              <Route path="/education" element={<Education />} />
              <Route path="/resume" element={<Resume />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/more" element={<More />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </motion.div>
        </AnimatePresence>
      </main>
      <Footer />
      <BackToTop />
      <AnimatePresence>
        {loading && <motion.div className="loading-screen" initial={{ opacity: 1 }} exit={reducedMotion ? undefined : { opacity: 0, pointerEvents: "none" }} transition={{ duration: reducedMotion ? 0 : 0.45 }}>
          <motion.div className="loading-mark" initial={reducedMotion ? false : { scale: 0.86 }} animate={{ scale: 1 }} transition={{ duration: reducedMotion ? 0 : 0.65, ease }}>
            <span>SP</span><i />
          </motion.div>
          <div className="loading-caption">A little intelligence, a lot of intent.</div>
        </motion.div>}
      </AnimatePresence>
    </div>
  );
}

function descriptionFor(path: string) {
  const descriptions: Record<string, string> = {
    "/": "Saikishore P — aspiring AI/ML engineer, Python developer, and generative AI enthusiast.",
    "/about": "Meet Saikishore P, an Information Science and Engineering student interested in practical AI.",
    "/skills": "Explore Saikishore P's programming, AI, machine learning, framework, and developer-tool skills.",
    "/experience": "AI internship experience at CodeC Technologies, including Python, NLP, and machine learning contributions.",
    "/projects": "Explore AI-powered healthcare prediction and computer vision project explorations.",
    "/research": "Research interests in healthcare AI, NLP, large language models, and computer vision.",
    "/contact": "Connect with Saikishore P on GitHub and LinkedIn.",
  };
  return descriptions[path] ?? "Portfolio, work, learning, and interests of Saikishore P.";
}

function Header({ theme, onTheme }: { theme: "dark" | "light"; onTheme: () => void }) {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  useEffect(() => setOpen(false), [location.pathname]);
  return (
    <header className="topbar">
      <div className="nav-glass">
        <Link to="/" className="brand" aria-label="Saikishore P — home">
          <span className="brand-mark">S<span>.</span></span>
          <span className="brand-name">saikishore<span>p</span></span>
        </Link>
        <nav className={`main-nav ${open ? "nav-open" : ""}`} aria-label="Main navigation">
          {navigation.map((item) => <NavLink key={item.path} to={item.path} end={item.path === "/"} className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}>{item.label}</NavLink>)}
          <div className="mobile-extra-links">
            <NavLink to="/certifications">Certifications</NavLink>
            <NavLink to="/achievements">Achievements</NavLink>
            <NavLink to="/education">Education</NavLink>
            <NavLink to="/resume">Resume</NavLink>
            <NavLink to="/contact">Contact</NavLink>
          </div>
        </nav>
        <div className="nav-actions">
          <Link className="nav-contact" to="/contact">Let’s talk <ArrowUpRight size={14} /></Link>
          <button className="theme-toggle" onClick={onTheme} aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`} title="Toggle color theme">
            {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
          </button>
          <button className="menu-toggle" onClick={() => setOpen(!open)} aria-expanded={open} aria-label={open ? "Close menu" : "Open menu"}>
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>
    </header>
  );
}

function Eyebrow({ children, icon }: { children: React.ReactNode; icon?: React.ReactNode }) {
  return <div className="eyebrow">{icon ?? <span className="eyebrow-dot" />}{children}</div>;
}

function PageIntro({ label, title, lead, index }: { label: string; title: React.ReactNode; lead: string; index?: string }) {
  return (
    <section className="page-intro wrap">
      <Reveal>
        <Eyebrow>{label}</Eyebrow>
        <div className="intro-heading-row">
          <h1>{title}</h1>
          {index && <span className="page-index">{index}</span>}
        </div>
        <p className="page-lead">{lead}</p>
      </Reveal>
    </section>
  );
}

function SectionHeading({ eyebrow, title, action }: { eyebrow: string; title: string; action?: React.ReactNode }) {
  return <div className="section-heading"><div><Eyebrow>{eyebrow}</Eyebrow><h2>{title}</h2></div>{action}</div>;
}

function Home() {
  const reduced = useReducedMotion();
  return (
    <>
      <section className="hero wrap">
        <div className="hero-copy">
          <Reveal>
            <div className="availability"><span className="pulse-dot" /> OPEN TO LEARNING & COLLABORATION</div>
            <h1 className="hero-title">Intelligence,<br /><span>with intention.</span></h1>
            <p className="hero-intro">I’m <strong>Saikishore P</strong> — an aspiring AI/ML engineer and Python developer exploring how thoughtful technology can solve practical problems.</p>
            <div className="hero-tags"><span>AI / ML</span><b>·</b><span>Python</span><b>·</b><span>Generative AI</span></div>
            <div className="hero-actions">
              <Link to="/projects" className="button button-primary">Explore my work <ArrowDownRight size={16} /></Link>
              <Link to="/resume" className="button button-quiet"><FileText size={16} /> View resume</Link>
            </div>
            <div className="hero-socials">
              <a href={links.github} target="_blank" rel="noreferrer"><Github size={16} /> GitHub <ArrowUpRight size={12} /></a>
              <a href={links.linkedin} target="_blank" rel="noreferrer"><Linkedin size={16} /> LinkedIn <ArrowUpRight size={12} /></a>
            </div>
          </Reveal>
        </div>
        <div className="hero-visual">
          <motion.div className="hero-orbit" animate={reduced ? undefined : { y: [0, -8, 0], rotate: [0, 1.1, 0] }} transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}>
            <div className="visual-glass"><img src="/assets/ai-orbit.svg" alt="Abstract AI neural network with connected nodes and orbital paths" fetchPriority="high" /></div>
            <div className="float-chip chip-top"><span className="chip-icon"><Network size={15} /></span><span><b>Neural networks</b><small>Patterns into possibility</small></span></div>
            <div className="float-chip chip-bottom"><span className="chip-icon violet"><Sparkles size={15} /></span><span><b>Generative AI</b><small>Curiosity, in motion</small></span></div>
            <span className="visual-coordinate">FIG. 01 — IDEAS IN ORBIT</span>
          </motion.div>
        </div>
        <div className="hero-bottomline"><span>INFORMATION SCIENCE & ENGINEERING</span><span className="scroll-cue">SCROLL TO EXPLORE <ArrowDown size={13} /></span><span>01 — 10</span></div>
      </section>

      <section className="home-statement wrap">
        <Reveal className="statement-panel glass-panel">
          <div className="statement-label"><span>01 / THE APPROACH</span><ArrowDownRight size={17} /></div>
          <p>Curious by nature.<br /><span>Practical by design.</span></p>
          <div className="statement-bottom"><span>From raw data to useful ideas.</span><Link to="/about" className="text-link">A little about me <ArrowRight size={15} /></Link></div>
        </Reveal>
        <Reveal className="home-side-note" delay={0.1}>
          <span className="side-note-number">01—03</span>
          <h3>Learning out loud,<br />building with purpose.</h3>
          <p>My work sits at the intersection of data, intelligent systems, and experiences that feel human.</p>
          <Link to="/skills" className="icon-link" aria-label="Explore technical skills"><ArrowUpRight size={19} /></Link>
        </Reveal>
      </section>

      <section className="featured-section wrap">
        <SectionHeading eyebrow="SELECTED EXPLORATIONS" title="Ideas, made tangible." action={<Link to="/projects" className="text-link">All projects <ArrowRight size={15} /></Link>} />
        <div className="featured-grid">
          {projects.map((project, index) => <ProjectCard key={project.id} project={project} index={index} />)}
        </div>
      </section>

      <section className="home-cta wrap">
        <Reveal className="cta-panel">
          <div className="cta-orb" aria-hidden="true" />
          <Eyebrow>THE NEXT GOOD CONVERSATION</Eyebrow>
          <h2>Have an interesting<br /><span>problem to solve?</span></h2>
          <Link to="/contact" className="button button-primary">Get in touch <ArrowUpRight size={16} /></Link>
        </Reveal>
      </section>
    </>
  );
}

function About() {
  return (
    <>
      <PageIntro label="A LITTLE CONTEXT" title={<>Curiosity is my<br /><span>starting point.</span></>} lead="I’m an Information Science and Engineering student drawn to the way intelligent systems can turn a good question into something useful." index="01" />
      <section className="wrap about-layout">
        <Reveal className="about-story glass-panel">
          <Eyebrow icon={<BookOpen size={14} />}>THE THROUGH-LINE</Eyebrow>
          <h2>Learning the craft of building <span>useful intelligence.</span></h2>
          <p>I’m interested in Artificial Intelligence, Machine Learning, Python, Natural Language Processing, Generative AI, and Large Language Models. What keeps me curious is the path from an idea to a practical application—and the careful choices along the way.</p>
          <p>Through project work and an AI internship, I’ve explored Python-based AI and NLP applications, data preparation, feature engineering, and model evaluation. I enjoy getting hands-on, asking better questions, and learning how individual components fit into a thoughtful system.</p>
          <p>My goal is to grow into an AI/ML engineer who can build grounded, understandable solutions to real-world problems—while staying attentive to their limits and the people they affect.</p>
          <div className="about-quote">“Technology matters most when it helps someone do something better.”</div>
        </Reveal>
        <Reveal className="about-image-panel" delay={0.1}>
          <img src="/assets/education.svg" alt="Original illustration of an open book and a path of continuous learning" loading="lazy" />
          <div className="image-caption"><span>LEARNING IN PROGRESS</span><span>∞</span></div>
        </Reveal>
      </section>
      <section className="wrap interests-section">
        <SectionHeading eyebrow="AREAS I KEEP EXPLORING" title="A wide curiosity, a practical focus." />
        <div className="interest-grid">
          {[
            ["01", "Intelligent systems", "Machine learning and deep learning that connect data to a clear task.", Network],
            ["02", "Language & meaning", "NLP, large language models, and retrieval-augmented generation.", BookOpen],
            ["03", "Generative AI", "Exploring prompt design and new ways to interact with models.", Sparkles],
            ["04", "Responsible applications", "Building with context, clear limitations, and real people in mind.", ShieldCheck],
          ].map(([num, title, detail, Icon]) => <Reveal key={String(num)} className="interest-card glass-card"><span className="card-index">{String(num)}</span><Icon size={20} /><h3>{String(title)}</h3><p>{String(detail)}</p></Reveal>)}
        </div>
      </section>
      <section className="wrap journey-section">
        <SectionHeading eyebrow="THE LEARNING JOURNEY" title="Progress, not a finish line." />
        <div className="journey-list">
          {milestones.map((step, index) => <Reveal key={step.label} className="journey-step" delay={index * 0.06}><span className="journey-index">0{index + 1}</span><div className="journey-dot" /><div><h3>{step.label}</h3><p>{step.detail}</p></div><ArrowUpRight size={17} /></Reveal>)}
        </div>
      </section>
    </>
  );
}

const groupIcons: Record<string, typeof Code2> = { code: Code2, sparkles: Sparkles, layers: Layers3, database: Database };
const technologyIcons = {
  Python: siPython,
  C: siC,
  NumPy: siNumpy,
  Pandas: siPandas,
  "Scikit-learn": siScikitlearn,
  OpenCV: siOpencv,
  "Hugging Face Transformers": siHuggingface,
  Flask: siFlask,
  React: siReact,
  MySQL: siMysql,
  MongoDB: siMongodb,
  GitHub: siGithub,
  "Jupyter Notebook": siJupyter,
};
const skillMonograms: Record<string, string> = {
  Python: "Py", C: "C", "Machine Learning": "ML", "Deep Learning": "DL",
  "Generative AI": "Gen", "Large Language Models": "LLM",
  "Natural Language Processing": "NLP", "Retrieval-Augmented Generation": "RAG",
  "Prompt Engineering": "Pr", "Computer Vision": "CV", NumPy: "Np",
  Pandas: "Pd", "Scikit-learn": "Sk", OpenCV: "CV",
  "Hugging Face Transformers": "HF", Flask: "Fl", React: "Re",
  MySQL: "SQL", MongoDB: "Mg", GitHub: "GH", "VS Code": "VS",
  "Jupyter Notebook": "Jp", "REST APIs": "API",
};
function Skills() {
  const [selected, setSelected] = useState("All");
  const groups = selected === "All" ? skillGroups : skillGroups.filter((group) => group.name === selected);
  return (
    <>
      <PageIntro label="TOOLS & THINKING" title={<>A toolkit that keeps<br /><span>getting sharper.</span></>} lead="A snapshot of the languages, concepts, frameworks, and tools I’m learning and working with. No made-up scores—just the areas I’m building familiarity in." index="02" />
      <section className="wrap skills-visual-band glass-panel"><div><Eyebrow icon={<Code2 size={14} />}>THINK · BUILD · ITERATE</Eyebrow><h2>Practical tools.<br /><span>Curious mindset.</span></h2><p>Learning by making, testing an idea, and getting a little better each time.</p></div><img src="/assets/programming.svg" alt="Original illustration of a code editor and an iterative programming workflow" loading="lazy" /></section>
      <section className="wrap skills-section">
        <div className="filter-row" role="group" aria-label="Filter skill categories">
          {["All", ...skillGroups.map((group) => group.name)].map((item) => <button key={item} className={`filter-pill ${selected === item ? "selected" : ""}`} onClick={() => setSelected(item)}>{item}</button>)}
        </div>
        <motion.div layout className="skills-grid">
          {groups.map((group, index) => {
            const Icon = groupIcons[group.icon] ?? Code2;
            return <Reveal key={group.name} delay={index * 0.06} className={`skill-card glass-card ${group.skills.length > 6 ? "skill-card-wide" : ""}`}>
              <div className="skill-card-top"><span className="skill-icon"><Icon size={18} /></span><span className="card-index">0{index + 1} / 04</span></div>
              <h2>{group.name}</h2><p>{group.intro}</p>
              <div className="skill-chip-list">{group.skills.map((skill) => {
                const logo = technologyIcons[skill as keyof typeof technologyIcons];
                return <span className="skill-chip" key={skill}>{logo ? <svg className="skill-brand-icon" viewBox="0 0 24 24" aria-hidden="true"><path d={logo.path} /></svg> : <span className="skill-monogram" aria-hidden="true">{skillMonograms[skill]}</span>}{skill}</span>;
              })}</div>
              <span className="skill-card-glow" aria-hidden="true" />
            </Reveal>;
          })}
        </motion.div>
        <div className="skills-note glass-panel"><span className="note-symbol"><Radar size={19} /></span><p><strong>Always in motion.</strong> I’m continuing to deepen my foundations through practice, projects, and curiosity. The list is a working snapshot—not a claim of expert-level proficiency.</p><ArrowUpRight size={17} /></div>
      </section>
    </>
  );
}

function Experience() {
  return (
    <>
      <PageIntro label="WHERE I’VE BEEN LEARNING" title={<>Real work. Real data.<br /><span>Room to grow.</span></>} lead="An early-career experience grounded in practical AI and NLP contributions, collaboration, and learning how machine-learning work moves from preparation to evaluation." index="03" />
      <section className="wrap experience-section">
        <Reveal className="experience-card glass-panel">
          <div className="experience-marker"><span /><small>INTERNSHIP</small></div>
          <div className="experience-main">
            <div className="experience-head"><div><Eyebrow>ARTIFICIAL INTELLIGENCE INTERN</Eyebrow><h2>CodeC Technologies</h2></div><span className="experience-status"><i /> Experience</span></div>
            <p className="experience-summary">Contributed to AI and NLP application development using Python, supporting data preparation, feature engineering, and model evaluation across multiple internship projects.</p>
            <div className="experience-contributions">
              <div><span className="contribution-icon"><Workflow size={16} /></span><p><b>Built and contributed</b> to more than three internship projects involving AI and NLP applications.</p></div>
              <div><span className="contribution-icon"><Database size={16} /></span><p><b>Processed and prepared 5,000+ records</b> as part of data preparation work.</p></div>
              <div><span className="contribution-icon"><Layers3 size={16} /></span><p><b>Worked across the workflow</b> including preprocessing, feature engineering, and model evaluation.</p></div>
              <div><span className="contribution-icon"><Sparkles size={16} /></span><p><b>Supported development and deployment</b> of machine-learning and generative-AI solutions.</p></div>
            </div>
            <div className="experience-footer"><span>PYTHON</span><span>NLP</span><span>MACHINE LEARNING</span><span>DATA PREPARATION</span></div>
          </div>
          <aside className="experience-aside">
            <div className="metric-tile"><span className="metric-value">5,000<span>+</span></span><span className="metric-label">data records prepared</span></div>
            <div className="metric-tile"><span className="metric-value">3<span>+</span></span><span className="metric-label">projects contributed to</span></div>
            <span className="metric-disclaimer">Resume-reported contributions</span>
          </aside>
        </Reveal>
        <Reveal className="experience-context glass-card"><span className="context-icon"><BriefcaseBusiness size={19} /></span><div><h3>What I took from it</h3><p>Working with real data reinforced how much quality depends on careful preparation, collaborative iteration, and honest evaluation—not just the model choice.</p></div><Link to="/skills" className="text-link">Explore skills <ArrowRight size={15} /></Link></Reveal>
      </section>
    </>
  );
}

type Project = (typeof projects)[number];
function ProjectCard({ project, index = 0 }: { project: Project; index?: number }) {
  return <Reveal className={`project-card project-card-${index + 1}`} delay={index * 0.08}>
    <Link to={`/projects/${project.id}`} className="project-card-link">
      <div className="project-art"><img src={project.image} alt={project.imageLabel} loading="lazy" /><span className="art-label">ILLUSTRATIVE ARTWORK</span><span className="project-number">{project.number}</span></div>
      <div className="project-info"><div className="project-category">{project.category}<ArrowUpRight size={15} /></div><h3>{project.title}</h3><p>{project.summary}</p><div className="project-stack">{project.stack.map((item) => <span key={item}>{item}</span>)}</div></div>
    </Link>
  </Reveal>;
}

function Projects() {
  const [filter, setFilter] = useState("All");
  const filters = ["All", ...new Set(projects.map((project) => project.category))];
  const filtered = projects.filter((project) => filter === "All" || project.category === filter);
  return (
    <>
      <PageIntro label="SELECTED PROJECTS" title={<>Small ideas. Big<br /><span>questions.</span></>} lead="Project explorations across healthcare AI and computer vision—presented with clarity about what is conceptual, illustrative, and not yet publicly linked." index="04" />
      <section className="wrap projects-section">
        <div className="projects-toolbar"><p><span>0{filtered.length}</span> explorations</p><div className="filter-row" role="group" aria-label="Filter projects">{filters.map((item) => <button key={item} className={`filter-pill ${filter === item ? "selected" : ""}`} onClick={() => setFilter(item)}>{item}</button>)}</div></div>
        <motion.div layout className="projects-grid">{filtered.map((project, index) => <ProjectCard key={project.id} project={project} index={index} />)}</motion.div>
        <div className="projects-disclaimer"><ShieldCheck size={17} /><p>Project art is original illustrative artwork, not a screenshot or representation of a completed interface. No repository URLs or performance claims were supplied.</p></div>
      </section>
    </>
  );
}

function ProjectDetail() {
  const { pathname } = useLocation();
  const id = pathname.split("/").pop();
  const project = projects.find((item) => item.id === id);
  if (!project) return <NotFound />;
  return (
    <>
      <section className="wrap case-hero">
        <Link to="/projects" className="back-link"><ArrowLeft size={15} /> All projects</Link>
        <Reveal><Eyebrow>{project.category} / CASE STUDY</Eyebrow><div className="case-title-row"><h1>{project.title}</h1><span>{project.number}</span></div><p className="page-lead">{project.summary}</p><div className="project-stack">{project.stack.map((item) => <span key={item}>{item}</span>)}</div></Reveal>
        <Reveal className="case-art"><img src={project.image} alt={project.imageLabel} /><span className="art-label">{project.imageLabel}</span></Reveal>
      </section>
      <section className="wrap case-content">
        <aside className="case-aside"><Eyebrow>AT A GLANCE</Eyebrow><h3>{project.alias}</h3><p>Learning project / educational exploration</p><span className="case-aside-line" /><span className="case-aside-label">Links</span><span className="unavailable-label">No public repository supplied</span></aside>
        <div className="case-sections">{project.sections.map((section, index) => <Reveal key={section.title}><article className="case-section"><span className="case-section-index">0{index + 1}</span><div><h2>{section.title}</h2><p>{section.body}</p></div></article></Reveal>)}<div className="case-gallery glass-panel"><Eyebrow>VISUAL NOTES</Eyebrow><h3>Concept illustration, not a screenshot.</h3><p>Original artwork to frame the idea. Replace with real project captures when approved assets are available.</p></div></div>
      </section>
      {project.id === "healthai" && <div className="wrap medical-notice"><HeartPulse size={18} /><p><strong>Educational prototype only.</strong> This work is not a medical device and is not intended for diagnosis, treatment, or clinical decision-making.</p></div>}
      <div className="wrap case-next"><span>KEEP EXPLORING</span><Link to="/projects">All project explorations <ArrowRight size={16} /></Link></div>
    </>
  );
}

function Research() {
  return (
    <>
      <PageIntro label="QUESTIONS WORTH EXPLORING" title={<>Research begins<br /><span>with a better question.</span></>} lead="My interests are growing at the intersection of healthcare, language, and intelligent systems. No published papers or DOI details have been supplied, so none are claimed here." index="05" />
      <section className="wrap research-section">
        <Reveal className="research-feature glass-panel"><div className="research-copy"><Eyebrow icon={<Search size={14} />}>RESEARCH INTERESTS</Eyebrow><h2>Where I’m looking<br />more closely.</h2><p>Curious about how AI can support people in information-rich settings—and how to make its use more transparent, useful, and responsible.</p><div className="research-area-list">{researchAreas.map((area, index) => <div key={area}><span>0{index + 1}</span>{area}<ArrowUpRight size={14} /></div>)}</div></div><div className="research-art"><img src="/assets/research.svg" alt="Abstract research visualization connecting data, healthcare, and AI" loading="lazy" /></div></Reveal>
        <div className="publication-heading"><div><Eyebrow>PUBLICATIONS</Eyebrow><h2>Careful work, clearly labeled.</h2></div><span className="publication-status"><i /> No confirmed publications supplied</span></div>
        <Reveal className="publication-empty glass-card"><span className="empty-icon"><FileText size={20} /></span><div><h3>No published papers listed yet.</h3><p>There are no confirmed publication details, abstracts, PDFs, or DOI links to display at this time. Unpublished work will be identified as such if added later.</p></div><span className="empty-counter">00 / 00</span></Reveal>
        <div className="healthcare-research glass-card"><div><Eyebrow icon={<HeartPulse size={14} />}>HEALTHCARE AI</Eyebrow><h3>Interest with responsibility at the center.</h3><p>I’m interested in prediction and language technologies in healthcare contexts, with attention to the limits of educational prototypes and the need for expert validation.</p></div><span className="research-pulse"><span /><span /><span /></span></div>
      </section>
    </>
  );
}

function Certifications() {
  return (
    <>
      <PageIntro label="LEARNING, MADE VISIBLE" title={<>A record of<br /><span>curiosity in action.</span></>} lead="Courses and certifications shared as completed credentials. Original certificate images and verification links have not been supplied." index="06" />
      <section className="wrap cert-section">
        <div className="cert-grid">{certificates.map((cert, index) => <Reveal key={cert.title} className="cert-card glass-card" delay={index * 0.06}>
          <div className="cert-art"><img src={cert.art} alt={`Illustrative artwork for ${cert.title}; not a certificate image`} loading="lazy" /><span className="art-label">ILLUSTRATION — CERTIFICATE IMAGE NOT PROVIDED</span></div>
          <div className="cert-info"><span className="cert-year">{cert.year}</span><h2>{cert.title}</h2><div className="cert-issuer"><Award size={15} /> {cert.issuer}</div><div className="cert-foot"><span>COMPLETION REPORTED</span><span className="verification-unavailable">Verification link not supplied</span></div></div>
        </Reveal>)}</div>
        <div className="cert-note"><ShieldCheck size={17} /><p>These cards summarize the credentials provided. Artwork is decorative, not a generated or substituted certificate. Add original certificate files and official verification URLs to complete each card.</p></div>
      </section>
    </>
  );
}

function Achievements() {
  const items = [
    { title: "QuantumX-26 Hardware Hackathon", host: "IEEE, NHCE", detail: "Hackathon participation shared for professional profile.", art: "/assets/achievements.svg", icon: Sparkles },
    { title: "UBDT Hackathon", host: "Hackathon participation", detail: "A hands-on opportunity to collaborate and work through engineering problems.", art: "/assets/vision.svg", icon: Code2 },
    { title: "Team collaboration", host: "How I work", detail: "Sharing ideas, learning from teammates, and contributing toward a common build.", art: "/assets/generative.svg", icon: Layers3 },
    { title: "Engineering problem-solving", host: "A continuing practice", detail: "Breaking down open-ended challenges and iterating toward practical solutions.", art: "/assets/programming.svg", icon: Workflow },
  ];
  return (
    <>
      <PageIntro label="MILESTONES & MOMENTUM" title={<>The best wins are<br /><span>still in progress.</span></>} lead="Hackathon participation, team collaboration, and the steady practice of learning through engineering." index="07" />
      <section className="wrap achievements-section"><div className="achievement-grid">{items.map((item, index) => {
        const Icon = item.icon;
        return <Reveal key={item.title} className="achievement-card glass-card" delay={index * 0.05}><div className="achievement-art"><img src={item.art} alt={`Illustrative artwork for ${item.title}; not an event photograph`} loading="lazy" /><span className="art-label">ILLUSTRATIVE ARTWORK</span></div><div className="achievement-copy"><div className="achievement-title-line"><span className="achievement-icon"><Icon size={16} /></span><span className="card-index">0{index + 1}</span></div><h2>{item.title}</h2><span className="achievement-host">{item.host}</span><p>{item.detail}</p></div></Reveal>;
      })}</div><div className="achievement-footnote"><Award size={16} /><span>Event photos, placements, and award claims are not shown because they were not supplied.</span></div></section>
    </>
  );
}

function Education() {
  return (
    <>
      <PageIntro label="ACADEMIC FOUNDATIONS" title={<>A foundation in<br /><span>how things connect.</span></>} lead="Information Science and Engineering has given me a broad lens on computing—and a foundation for exploring intelligent systems." index="08" />
      <section className="wrap education-section">
        <Reveal className="education-card glass-panel"><div className="education-art"><img src="/assets/education.svg" alt="Original illustration of an open book representing engineering education" loading="lazy" /><span className="art-label">LEARNING, STILL IN PROGRESS</span></div><div className="education-copy"><Eyebrow icon={<GraduationCap size={15} />}>UNDERGRADUATE STUDIES</Eyebrow><span className="education-degree-label">BACHELOR OF ENGINEERING</span><h2>{education.stream}</h2><h3>{education.degree}</h3><div className="education-meta"><span><BookOpen size={15} /> {education.institution}</span><span><span className="pulse-dot" /> Currently pursuing</span></div><p>My academic path connects the foundations of information science with an interest in artificial intelligence, machine learning, and practical software development.</p><div className="education-placeholder"><ShieldCheck size={15} /><span>{education.note}</span></div></div></Reveal>
        <div className="education-values"><div><span>01</span><h3>Foundations</h3><p>Information science, structured thinking, and the fundamentals of computing.</p></div><div><span>02</span><h3>Application</h3><p>Applying concepts in projects and hands-on internship contributions.</p></div><div><span>03</span><h3>What's next</h3><p>Deeper study of AI, machine learning, and generative systems.</p></div></div>
      </section>
    </>
  );
}

function Resume() {
  const [pdfAvailable, setPdfAvailable] = useState(false);
  useEffect(() => {
    const controller = new AbortController();
    fetch(`${import.meta.env.BASE_URL}assets/resume.pdf`, { method: "HEAD", signal: controller.signal, cache: "no-store" })
      .then((response) => {
        const type = response.headers.get("content-type") ?? "";
        setPdfAvailable(response.ok && type.includes("application/pdf"));
      })
      .catch((error: unknown) => {
        if (error instanceof DOMException && error.name === "AbortError") return;
        setPdfAvailable(false);
      });
    return () => controller.abort();
  }, []);
  return (
    <>
      <PageIntro label="THE SHORT VERSION" title={<>Experience, skills,<br /><span>and direction.</span></>} lead="A clean, print-friendly resume preview using only information confirmed for this portfolio. Private contact details are intentionally omitted." index="09" />
      <section className="wrap resume-actions no-print">
        <button className="button button-primary" onClick={() => window.print()}><Printer size={16} /> Print resume</button>
        {pdfAvailable && <a className="button button-quiet" href={`${import.meta.env.BASE_URL}assets/resume.pdf`} download><Download size={16} /> Download PDF</a>}
        <span>{pdfAvailable ? "PDF available" : "PDF download will appear when assets/resume.pdf is supplied."}</span>
      </section>
      {pdfAvailable && <section className="wrap pdf-preview no-print"><iframe title="Resume PDF preview" src={`${import.meta.env.BASE_URL}assets/resume.pdf`} /><a href={`${import.meta.env.BASE_URL}assets/resume.pdf`} target="_blank" rel="noreferrer">Open PDF in a new tab <ExternalLink size={14} /></a></section>}
      <section className="wrap resume-document" id="resume-document">
        <div className="resume-document-header"><div><span className="resume-monogram">SP</span><div><h1>Saikishore P</h1><p>Aspiring AI/ML Engineer · Python Developer · Generative AI Enthusiast</p></div></div><div className="resume-links no-print"><a href={links.github} target="_blank" rel="noreferrer"><Github size={14} /> GitHub</a><a href={links.linkedin} target="_blank" rel="noreferrer"><Linkedin size={14} /> LinkedIn</a></div></div>
        <ResumeSection title="Professional summary"><p>Information Science and Engineering student with an interest in Artificial Intelligence, Machine Learning, Python, Natural Language Processing, Generative AI, and Large Language Models. Passionate about building practical AI-powered applications and solving real-world problems through technology.</p></ResumeSection>
        <ResumeSection title="Technical skills"><div className="resume-skill-columns">{skillGroups.map((group) => <div key={group.name}><h3>{group.name}</h3><p>{group.skills.join(" · ")}</p></div>)}</div></ResumeSection>
        <ResumeSection title="Experience"><div className="resume-entry"><div><h3>Artificial Intelligence Intern</h3><span>CodeC Technologies</span></div><span className="resume-entry-date">Dates not supplied</span></div><ul><li>Developed AI and NLP applications using Python; contributed to more than three internship projects.</li><li>Processed and prepared over 5,000 data records; worked on data preprocessing, feature engineering, and model evaluation.</li><li>Supported development and deployment of machine-learning and generative-AI solutions.</li></ul></ResumeSection>
        <ResumeSection title="Selected projects"><div className="resume-project"><h3>AI-Powered Healthcare Prediction System — HealthAI Predict / BioNexa</h3><p>Educational project exploring data preparation, feature extraction, prediction workflows, and NLP/LLM applications. Prototype concept only; not a medical device.</p></div><div className="resume-project"><h3>AI-Based CCTV Surveillance System</h3><p>Computer-vision exploration focused on Python, OpenCV, object detection, object tracking, and video processing.</p></div></ResumeSection>
        <ResumeSection title="Education"><div className="resume-entry"><div><h3>Bachelor of Engineering</h3><span>Information Science and Engineering</span></div><span className="resume-entry-date">Institution and dates not supplied</span></div></ResumeSection>
        <ResumeSection title="Certifications"><ul>{certificates.map((cert) => <li key={cert.title}>{cert.title} — {cert.issuer}, {cert.year}</li>)}</ul></ResumeSection>
        <ResumeSection title="Achievements"><ul><li>QuantumX-26 Hardware Hackathon — IEEE, NHCE</li><li>UBDT Hackathon</li><li>Team collaboration and engineering problem-solving</li></ul></ResumeSection>
        <div className="resume-document-footer">Prepared as a public-safe portfolio resume · Contact through GitHub or LinkedIn</div>
      </section>
    </>
  );
}

function ResumeSection({ title, children }: { title: string; children: React.ReactNode }) {
  return <section className="resume-section"><h2>{title}</h2><div>{children}</div></section>;
}

function Contact() {
  return (
    <>
      <PageIntro label="SAY HELLO" title={<>Let’s build something<br /><span>worth thinking about.</span></>} lead="Open to connecting around AI, machine learning, Python, thoughtful collaboration, and the next good question." index="10" />
      <section className="wrap contact-section">
        <Reveal className="contact-main glass-panel"><div className="contact-orb"><img src="/assets/ai-orbit.svg" alt="" /></div><div className="contact-copy"><Eyebrow>FIND ME AROUND THE WEB</Eyebrow><h2>Good work starts<br />with a conversation.</h2><p>For professional connections, project conversations, or shared curiosity, choose a profile below.</p></div><div className="contact-cards"><a className="contact-card" href={links.github} target="_blank" rel="noreferrer"><span className="contact-card-icon"><Github size={21} /></span><span><small>CODE & PROJECTS</small><b>GitHub</b><em>github.com/Saikishorep15</em></span><ArrowUpRight size={17} /></a><a className="contact-card" href={links.linkedin} target="_blank" rel="noreferrer"><span className="contact-card-icon linkedin"><Linkedin size={20} /></span><span><small>PROFESSIONAL NETWORK</small><b>LinkedIn</b><em>Connect professionally</em></span><ArrowUpRight size={17} /></a></div><div className="contact-private"><ShieldCheck size={15} /><span>No private email, phone number, or home address is published on this site.</span></div></Reveal>
        <div className="contact-side"><Eyebrow>AREAS TO TALK ABOUT</Eyebrow><div className="contact-topics">{["AI & machine learning", "Generative AI & LLMs", "Python development", "Project collaboration", "Learning together"].map((item, i) => <div key={item}><span>0{i + 1}</span>{item}<ArrowUpRight size={14} /></div>)}</div><p>Curiosity is welcome here.</p></div>
      </section>
    </>
  );
}

function More() {
  const pages = [
    { title: "Certifications", path: "/certifications", note: "Courses and confirmed credentials", icon: Award, number: "06" },
    { title: "Achievements", path: "/achievements", note: "Hackathons and learning milestones", icon: Sparkles, number: "07" },
    { title: "Education", path: "/education", note: "Academic foundations", icon: GraduationCap, number: "08" },
    { title: "Resume", path: "/resume", note: "Print-friendly professional profile", icon: FileText, number: "09" },
    { title: "Contact", path: "/contact", note: "Professional links", icon: Mail, number: "10" },
  ];
  return <><PageIntro label="MORE TO EXPLORE" title={<>The details that<br /><span>complete the picture.</span></>} lead="Education, credentials, achievements, and ways to connect." /><section className="wrap more-grid">{pages.map((page, index) => { const Icon = page.icon; return <Reveal key={page.path} delay={index * 0.04}><Link to={page.path} className="more-card glass-card"><span className="more-icon"><Icon size={19} /></span><span className="card-index">{page.number}</span><h2>{page.title}</h2><p>{page.note}</p><ArrowUpRight className="more-arrow" size={17} /></Link></Reveal>; })}</section></>;
}

function NotFound() {
  return <section className="wrap not-found"><Eyebrow>404 / OFF THE MAP</Eyebrow><h1>This page took<br /><span>a little detour.</span></h1><p>The page you’re looking for isn’t here. Let’s get you back to something interesting.</p><Link to="/" className="button button-primary"><ArrowLeft size={15} /> Back home</Link></section>;
}

function Footer() {
  const year = new Date().getFullYear();
  return <footer className="site-footer"><div className="wrap footer-inner"><Link to="/" className="brand footer-brand"><span className="brand-mark">S<span>.</span></span><span className="brand-name">saikishore<span>p</span></span></Link><span className="footer-note">Made with curiosity, care, and a little code.</span><div className="footer-links"><a href={links.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={16} /></a><a href={links.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={16} /></a><Link to="/resume">Resume <ArrowUpRight size={12} /></Link></div><span className="footer-copy">© {year} SAIKISHORE P</span></div></footer>;
}

function BackToTop() {
  const [visible, setVisible] = useState(false);
  const reducedMotion = useReducedMotion();
  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 560);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return <AnimatePresence>{visible && <motion.button className="back-to-top" onClick={() => window.scrollTo({ top: 0, behavior: reducedMotion ? "instant" : "smooth" })} aria-label="Back to top" initial={reducedMotion ? false : { opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={reducedMotion ? undefined : { opacity: 0, y: 8 }}><ArrowDown className="back-to-top-arrow" size={16} /></motion.button>}</AnimatePresence>;
}

export default App;
