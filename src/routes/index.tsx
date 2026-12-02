import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  AnimatePresence,
  animate,
  motion,
  useInView,
  useReducedMotion,
  useScroll,
} from "framer-motion";
import {
  ArrowUpRight,
  ArrowUp,
  ArrowRight,
  MapPin,
  Mail,
  MessageCircle,
  Menu,
  X,
  Copy,
  Check,
} from "lucide-react";
import {
  siOpenjdk,
  siSpringboot,
  siMysql,
  siGithubactions,
  siHtml5,
  siCss,
  siJavascript,
  siGit,
  siGithub,
  siPostman,
  siIntellijidea,
  siPython,
  siLangchain,
  siGooglegemini,
} from "simple-icons";
import { Button } from "@/components/ui/button";
import portraitAsset from "@/assets/portfolio-portrait.webp.asset.json";
import { legacyToolLogos } from "@/lib/legacy-tool-logos";
import {
  contact,
  sections,
  projects,
  services,
  processSteps,
  experience,
  skillGroups,
  formatIST,
} from "@/lib/portfolio-data";

const title = "Vignesh G — Java Backend Engineer and Web Designer.";
const description =
  "Portfolio websites, business websites, and Java backend systems by Vignesh G, Chennai.";
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const logos = {
  "VS Code": legacyToolLogos.vscode,
  "AWS EC2": legacyToolLogos.aws,
  Java: siOpenjdk,
  "Spring Boot": siSpringboot,
  MySQL: siMysql,
  "GitHub Actions": siGithubactions,
  HTML: siHtml5,
  CSS: siCss,
  JavaScript: siJavascript,
  Git: siGit,
  GitHub: siGithub,
  Postman: siPostman,
  "IntelliJ IDEA": siIntellijidea,
  Python: siPython,
  LangChain: siLangchain,
  Gemini: siGooglegemini,
};

function ExternalLink({
  href,
  children,
  className = "",
}: {
  href: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <Button asChild variant="text" className={className}>
      <a href={href} target="_blank" rel="noopener noreferrer">
        {children}
        <ArrowUpRight aria-hidden="true" />
      </a>
    </Button>
  );
}
function Reveal({ children, className = "" }: { children: ReactNode; className?: string }) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduced ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -40px 0px" }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
function SectionHeading({
  index,
  name,
  children,
  lead,
}: {
  index: string;
  name: string;
  children: ReactNode;
  lead?: string;
}) {
  return (
    <div className="section-heading">
      <div className="section-index mono">
        {index} — {name}
      </div>
      <Reveal className="section-heading-main">
        <h2>{children}</h2>
        {lead && <p className="section-lead">{lead}</p>}
      </Reveal>
    </div>
  );
}
function Portrait({ about = false }: { about?: boolean }) {
  return (
    <div className={about ? "about-portrait" : "hero-portrait"}>
      <div className="portrait-frame">
        <img
          src={portraitAsset.url}
          alt="Portrait of Vignesh G."
          loading={about ? "lazy" : "eager"}
          width={960}
          height={1280}
        />
      </div>
      <div className="portrait-note mono">
        <span>{about ? "THE PERSON BEHIND THE WORK" : "DESIGNER. DEVELOPER. BUILDER."}</span>
        <span>↗</span>
      </div>
    </div>
  );
}
function Stat({ value, label }: { value: number; label: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true });
  const reduced = useReducedMotion();
  const [count, setCount] = useState(value);
  useEffect(() => {
    if (!inView || reduced) return;
    const controls = animate(0, value, {
      duration: 1.4,
      ease: "easeOut",
      onUpdate: (n) => setCount(Math.round(n)),
    });
    return () => controls.stop();
  }, [inView, reduced, value]);
  return (
    <div ref={ref}>
      <div className="stat-value">{count.toLocaleString("en-US")}+</div>
      <div className="stat-label">{label}</div>
    </div>
  );
}
function PageLoader() {
  const reduced = useReducedMotion();
  const [visible, setVisible] = useState(true);
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (reduced) {
      setVisible(false);
      return;
    }
    const controls = animate(0, 100, {
      duration: 1.2,
      ease: "easeInOut",
      onUpdate: (n) => setCount(Math.floor(n)),
      onComplete: () => setVisible(false),
    });
    return () => controls.stop();
  }, [reduced]);
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="loader"
          aria-hidden="true"
          exit={{ y: "-100%" }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="mono">Vignesh G</span>
          <span className="loader-count">{String(count).padStart(2, "0")}</span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!window.matchMedia("(pointer:fine) and (prefers-reduced-motion:no-preference)").matches)
      return;
    const move = (event: MouseEvent) => {
      if (!dot.current || !ring.current) return;
      dot.current.style.transform = `translate(${event.clientX - 4}px,${event.clientY - 4}px)`;
      dot.current.style.opacity = "1";
      ring.current.style.transform = `translate(${event.clientX - 24}px,${event.clientY - 24}px)`;
      ring.current.style.opacity =
        event.target instanceof Element && event.target.closest("a,button,.project-image")
          ? "1"
          : "0";
    };
    const leave = () => {
      if (dot.current) dot.current.style.opacity = "0";
      if (ring.current) ring.current.style.opacity = "0";
    };
    window.addEventListener("mousemove", move);
    document.addEventListener("mouseleave", leave);
    return () => {
      window.removeEventListener("mousemove", move);
      document.removeEventListener("mouseleave", leave);
    };
  }, []);
  return (
    <>
      <div ref={dot} className="cursor-dot" aria-hidden="true" />
      <div ref={ring} className="cursor-ring" aria-hidden="true" />
    </>
  );
}

function Index() {
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const [dark, setDark] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [showTop, setShowTop] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("");
  const [clock, setClock] = useState("--:--:-- IST");
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const copyTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("vignesh-theme");
      const isDark = saved === "dark";
      setDark(isDark);
      document.documentElement.dataset["theme"] = isDark ? "dark" : "light";
    } catch {
      /* Use paper theme when storage is unavailable. */
    }
    const tick = () => setClock(formatIST(new Date()));
    tick();
    const timer = setInterval(tick, 1000);
    const onScroll = () => {
      setScrolled(window.scrollY > 80);
      setShowTop(window.scrollY > window.innerHeight);
      let current = "";
      for (const name of sections) {
        const el = document.getElementById(name.toLowerCase());
        if (el && el.getBoundingClientRect().top <= 180) current = name.toLowerCase();
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      clearInterval(timer);
      window.removeEventListener("scroll", onScroll);
      if (copyTimer.current) clearTimeout(copyTimer.current);
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    menuRef.current?.querySelector<HTMLButtonElement>("button")?.focus();
    const keydown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
      if (event.key !== "Tab") return;
      const elements = menuRef.current?.querySelectorAll<HTMLElement>("a,button");
      if (!elements?.length) return;
      const first = elements[0];
      const last = elements[elements.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last?.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first?.focus();
      }
    };
    window.addEventListener("keydown", keydown);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", keydown);
      menuButtonRef.current?.focus();
    };
  }, [menuOpen]);

  useEffect(() => {
    if (reduced) return;
    let disposed = false;
    let cleanup: (() => void) | undefined;
    void Promise.all([import("gsap"), import("gsap/ScrollTrigger")]).then(
      ([{ gsap }, { ScrollTrigger }]) => {
        if (disposed) return;
        gsap.registerPlugin(ScrollTrigger);
        const context = gsap.context(() => {
          gsap.utils.toArray<HTMLElement>(".draw-line").forEach((el) =>
            gsap.from(el, {
              scaleX: 0,
              ease: "none",
              scrollTrigger: { trigger: el, start: "top 85%", end: "top 45%", scrub: true },
            }),
          );
          gsap.from(".timeline-line", {
            scaleY: 0,
            ease: "none",
            scrollTrigger: {
              trigger: ".experience-list",
              start: "top 80%",
              end: "bottom 65%",
              scrub: true,
            },
          });
          if (window.matchMedia("(min-width:769px)").matches) {
            const cards = gsap.utils.toArray<HTMLElement>(".project-card");
            cards.forEach((card, i) => {
              const next = cards[i + 1];
              if (next)
                gsap.to(card, {
                  scale: 0.94,
                  opacity: 0.6,
                  ease: "none",
                  scrollTrigger: { trigger: next, start: "top 80%", end: "top 100px", scrub: true },
                });
            });
            gsap.to(".hero-portrait", {
              y: 32,
              ease: "none",
              scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true },
            });
          }
        });
        cleanup = () => context.revert();
      },
    );
    return () => {
      disposed = true;
      cleanup?.();
    };
  }, [reduced]);

  const toggleTheme = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.dataset["theme"] = next ? "dark" : "light";
    try {
      localStorage.setItem("vignesh-theme", next ? "dark" : "light");
    } catch {
      /* Theme remains usable without persistence. */
    }
  };
  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopied(true);
      setCopyError(false);
      if (copyTimer.current) clearTimeout(copyTimer.current);
      copyTimer.current = setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopyError(true);
    }
  };

  return (
    <>
      <PageLoader />
      <Cursor />
      <div className="grain" aria-hidden="true" />
      <header className={`site-header ${scrolled ? "scrolled" : ""}`} inert={menuOpen}>
        <div className="container header-inner">
          <a href="#top" className="wordmark" aria-label="Vignesh G — back to top">
            Vignesh G<span className="accent">.</span>
          </a>
          <nav className="desktop-nav" aria-label="Main navigation">
            {sections.map((name) => (
              <a
                key={name}
                className={`mono nav-link ${active === name.toLowerCase() ? "active" : ""}`}
                href={`#${name.toLowerCase()}`}
                aria-current={active === name.toLowerCase() ? "location" : undefined}
              >
                {name}
              </a>
            ))}
          </nav>
          <div className="header-actions">
            <Button
              variant="tool"
              className="theme-switch mono"
              onClick={toggleTheme}
              aria-label={dark ? "Switch to light theme" : "Switch to dark theme"}
              aria-pressed={dark}
            >
              <span className={!dark ? "chosen" : ""}>Light</span>
              <span>/</span>
              <span className={dark ? "chosen" : ""}>Dark</span>
            </Button>
            <Button asChild variant="text" className="header-project">
              <a href="#contact">
                Start a project <ArrowUpRight />
              </a>
            </Button>
            <Button
              variant="tool"
              className="mobile-menu-button mono"
              ref={menuButtonRef}
              onClick={() => setMenuOpen(true)}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
            >
              Menu <Menu size={16} />
            </Button>
          </div>
        </div>
        <motion.div className="header-progress" style={{ scaleX: scrollYProgress }} />
      </header>
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-menu"
            ref={menuRef}
            className="menu-overlay"
            role="dialog"
            aria-modal="true"
            aria-label="Navigation menu"
            initial={reduced ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div className="menu-top">
              <span className="wordmark">
                Vignesh G<span className="accent">.</span>
              </span>
              <Button
                variant="tool"
                className="mono"
                onClick={() => setMenuOpen(false)}
                aria-label="Close menu"
              >
                Close <X />
              </Button>
            </div>
            <nav className="menu-links" aria-label="Mobile navigation">
              {sections.map((name, i) => (
                <a href={`#${name.toLowerCase()}`} key={name} onClick={() => setMenuOpen(false)}>
                  <span>0{i + 1}</span>
                  {name}
                </a>
              ))}
            </nav>
            <div className="menu-bottom mono muted">
              Chennai, India · Available for select projects
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      <main id="top" inert={menuOpen}>
        <section className="hero container" aria-label="Introduction">
          <div className="hero-meta mono">
            <span>Vignesh G / Independent designer & developer</span>
            <span className="availability">
              <span className="availability-dot" />
              Available for select projects
            </span>
            <time className="clock muted">{clock}</time>
          </div>
          <div className="hero-grid">
            <div className="hero-content">
              <h1>
                {["I build websites", "that work, and", "software you can", "rely on."].map(
                  (line, i) => (
                    <motion.span
                      key={line}
                      className="hero-line"
                      initial={reduced ? false : { opacity: 0, y: 30 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        delay: reduced ? 0 : 1.4 + i * 0.12,
                        duration: 0.8,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                    >
                      {i === 1 ? (
                        <>
                          that <em>work,</em> and
                        </>
                      ) : (
                        line
                      )}
                    </motion.span>
                  ),
                )}
              </h1>
              <p className="hero-description">
                Java backend engineer and web designer. I design and build portfolio websites for
                individuals and small businesses, and backend systems that hold up in production.
              </p>
              <div className="hero-buttons">
                <Button asChild variant="editorial">
                  <a href="#work">
                    View selected work <ArrowRight />
                  </a>
                </Button>
                <Button asChild variant="bordered">
                  <a href="#contact">
                    Start a project <ArrowUpRight />
                  </a>
                </Button>
              </div>
              <ExternalLink href={contact.topmate} className="hero-topmate">
                Want a portfolio like this? Build yours with me on Topmate
              </ExternalLink>
            </div>
            <Portrait />
          </div>
          <div className="hero-facts mono">
            <span>
              <span className="accent">01</span>Java / Spring Boot
            </span>
            <span>
              <span className="accent">02</span>Web design and development
            </span>
            <span>
              <MapPin />
              Chennai, India
            </span>
          </div>
        </section>

        <section id="work" className="section container">
          <SectionHeading index="01" name="Work">
            <span className="work-heading">
              <span>
                Selected <em>work.</em>
              </span>
              <span className="mono muted">2025 — 2026 / 04 projects</span>
            </span>
          </SectionHeading>
          <div className="project-stack">
            {projects.map((project, i) => (
              <article className="project-card" key={project.slug}>
                <a
                  className="project-image"
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Open ${project.title} ${project.label.toLowerCase()}`}
                >
                  <div className="project-image-content">
                    <img
                      className="project-screenshot"
                      src={project.image}
                      alt={project.imageAlt}
                      loading="lazy"
                    />
                  </div>
                  <span className="project-image-caption mono">{project.imageCaption}</span>
                  <span className="view-case mono">View case ↗</span>
                </a>
                <div className="project-copy">
                  <span className="mono muted">Project 0{i + 1} / 04</span>
                  <h3>{project.title}</h3>
                  <p className="project-summary">{project.summary}</p>
                  <p className="project-description">{project.description}</p>
                  <div className="project-tags">
                    {project.tags.map((tag) => (
                      <span key={tag} className="tag mono muted">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <ExternalLink href={project.url} className="project-link">
                    {project.label}
                  </ExternalLink>
                </div>
              </article>
            ))}
          </div>
          <div className="more-work">
            <ExternalLink href={contact.github}>More work on GitHub</ExternalLink>
          </div>
        </section>

        <section id="services" className="section container">
          <SectionHeading
            index="02"
            name="Services"
            lead="Professional websites and dependable software, designed for clarity and built to last."
          >
            What I do <em>for clients.</em>
          </SectionHeading>
          <div>
            {services.map(([name, text], i) => (
              <Reveal key={name}>
                <div className="service-row">
                  <span className="service-number mono">0{i + 1}</span>
                  <h3>{name}</h3>
                  <p>{text}</p>
                  <ArrowUpRight className="service-arrow" />
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal className="topmate-callout">
            <h3>
              Your skills deserve a better <em>digital presence.</em>
            </h3>
            <div>
              <p>Book a one-to-one session on Topmate and we'll plan your website together.</p>
              <Button asChild variant="editorial">
                <a href={contact.topmate} target="_blank" rel="noopener noreferrer">
                  Book a session on Topmate <ArrowUpRight />
                </a>
              </Button>
            </div>
          </Reveal>
        </section>

        <section id="process" className="section container">
          <SectionHeading index="03" name="Process">
            How a project <em>runs.</em>
          </SectionHeading>
          <div className="process-grid">
            <div className="draw-line" aria-hidden="true" />
            {processSteps.map(([name, text], i) => (
              <Reveal key={name} className="process-step">
                <span className="mono muted">0{i + 1}</span>
                <h3>{name}</h3>
                <p>{text}</p>
              </Reveal>
            ))}
          </div>
        </section>

        <section id="about" className="section container">
          <SectionHeading index="04" name="About">
            One person. <em>End to end.</em>
          </SectionHeading>
          <div className="about-grid">
            <Portrait about />
            <Reveal className="about-content">
              <p className="about-text">
                I'm Vignesh G, a software engineer based in Chennai, India. My focus is backend
                development with Java and Spring Boot, and building websites that make a strong
                first impression. I handle the design, the code, and the deployment, so one person
                is responsible from start to finish.
              </p>
              <div className="stats">
                <Stat value={1450} label="problems solved in algorithms and data structures" />
                <Stat value={3} label="projects shipped" />
                <Stat value={400} label="students mentored through public outreach programs" />
              </div>
              <div className="profile-links">
                <ExternalLink href="https://leetcode.com/u/Vignesh_9055/">LeetCode</ExternalLink>
                <ExternalLink href="https://www.geeksforgeeks.org/profile/vigneshzwax">
                  GeeksforGeeks
                </ExternalLink>
                <ExternalLink href={contact.github}>GitHub</ExternalLink>
              </div>
            </Reveal>
          </div>
        </section>

        <section id="experience" className="section container">
          <SectionHeading index="05" name="Experience">
            Learning by <em>building.</em>
          </SectionHeading>
          <div className="experience-list">
            <div className="timeline-line" aria-hidden="true" />
            {experience.map((item) => (
              <Reveal key={`${item.company}-${item.date}`} className="experience-row">
                <span className="mono muted">{item.date}</span>
                <div>
                  <h3>{item.role}</h3>
                  <p className="experience-company mono">
                    {item.company}
                    {item.location && <> / {item.location}</>}
                  </p>
                  <ul>
                    {item.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
          <div className="education">
            <span className="mono muted">Education</span>
            <p>
              B.E., Advanced Communication Technology.
              <small>R.M.K. Engineering College, Thiruvallur. 2023 to 2027.</small>
            </p>
          </div>
        </section>

        <section id="skills" className="section container">
          <SectionHeading index="06" name="Skills">
            Skills <em>and tools.</em>
          </SectionHeading>
          <div>
            {skillGroups.map(([category, skills]) => (
              <div className="skill-row" key={category}>
                <span className="skill-category mono">{category}</span>
                <div className="skill-tiles">
                  {skills.map((skill) => {
                    const logo = Object.prototype.hasOwnProperty.call(logos, skill)
                      ? logos[skill as keyof typeof logos]
                      : undefined;
                    return (
                      <div key={skill} className={`skill-tile ${logo ? "" : "no-logo"}`}>
                        {logo && (
                          <svg viewBox="0 0 24 24" role="img" aria-label={`${skill} logo`}>
                            <path d={logo.path} />
                          </svg>
                        )}
                        <span>{skill}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
          <div className="marquee" aria-hidden="true">
            <div className="marquee-track">
              {[0, 1].map((repeat) => (
                <span key={repeat}>
                  {[
                    "Java",
                    "Spring Boot",
                    "MySQL",
                    "AWS EC2",
                    "HTML",
                    "CSS",
                    "JavaScript",
                    "Python",
                    "LangChain",
                    "GitHub Actions",
                    "Git",
                    "Postman",
                  ].map((name) => (
                    <span key={name} className="mono">
                      {name} <span className="accent">/</span>
                    </span>
                  ))}
                </span>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="section contact container">
          <SectionHeading index="07" name="Contact">
            Have a project, an opportunity, or an idea? <em>Let's talk.</em>
          </SectionHeading>
          <p className="contact-lead">
            Tell me what you're building. I reply within two working days.
          </p>
          <div className="contact-rows">
            <div className="contact-row">
              <span className="mono muted">01 / Email</span>
              <div className="contact-value">
                <a href={`mailto:${contact.email}`}>{contact.email}</a>
                <Button
                  variant="tool"
                  className="copy-button mono"
                  onClick={copyEmail}
                  aria-label="Copy email address"
                >
                  {copied ? <Check /> : <Copy />}
                  {copied ? "Copied" : "Copy"}
                </Button>
              </div>
            </div>
            <div className="contact-row">
              <span className="mono muted">02 / WhatsApp</span>
              <div className="contact-value">
                <a href={contact.whatsapp} target="_blank" rel="noopener noreferrer">
                  +91 81483 18349<span className="sr-only"> — Message on WhatsApp</span>
                </a>
                <ExternalLink href={contact.whatsapp} className="whatsapp-contact-link">
                  <span className="sr-only">Message on WhatsApp</span>
                </ExternalLink>
              </div>
            </div>
            <div className="contact-row">
              <span className="mono muted">03 / Topmate</span>
              <div className="contact-value">
                <a href={contact.topmate} target="_blank" rel="noopener noreferrer">
                  Book a session on Topmate
                </a>
                <ArrowUpRight aria-hidden="true" />
              </div>
            </div>
          </div>
          <span className="sr-only" role="status">
            {copied
              ? "Email address copied."
              : copyError
                ? "Could not copy. Please select the email address to copy it."
                : ""}
          </span>
          <p className="contact-location mono">
            Based in Chennai, India. Available for remote work.
          </p>
          <footer className="site-footer mono">
            <span>© 2026 Vignesh G</span>
            <Button asChild variant="text">
              <a href="#top">
                Back to top <ArrowUp />
              </a>
            </Button>
          </footer>
        </section>
      </main>
      <div className="mobile-actions" inert={menuOpen}>
        <a href={`mailto:${contact.email}`}>
          <Mail />
          Email
        </a>
        <a href={contact.whatsapp} target="_blank" rel="noopener noreferrer">
          <MessageCircle />
          WhatsApp
        </a>
        {showTop && (
          <Button asChild variant="tool" className="mobile-top" title="Back to top">
            <a href="#top" aria-label="Back to top">
              <ArrowUp />
            </a>
          </Button>
        )}
      </div>
      <AnimatePresence>
        {showTop && !menuOpen && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <Button asChild variant="tool" className="back-to-top" title="Back to top">
              <a href="#top" aria-label="Back to top">
                <ArrowUp />
              </a>
            </Button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
