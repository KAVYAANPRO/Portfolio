'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowDown, ArrowUpRight, Check, Command, Copy, Menu, Pause, Play, Search, X } from 'lucide-react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { profile } from '@/data/profile';
import { projects, futureProjects } from '@/data/projects';
import { achievements, organizingInitiative } from '@/data/achievements';
import { hackathons } from '@/data/hackathons';
import { skillGroups } from '@/data/skills';
import { socials } from '@/data/socials';
import { BrandMark } from './BrandMark';
import { ProjectVisual } from './ProjectVisual';
import { ShaderMetal } from './ui/shader-metal';

const navItems = [
  { id: 'about', label: 'Curiosity' },
  { id: 'capabilities', label: 'Capabilities' },
  { id: 'work', label: 'Work' },
  { id: 'achievements', label: 'Milestones' },
  { id: 'beyond', label: 'Beyond' },
  { id: 'contact', label: 'Contact' },
];

const curiosityChapters = [
  {
    num: '01',
    title: 'Curiosity',
    tag: 'Questioning',
    note: 'Asking how software, intelligence, and interfaces actually work beneath the surface.',
  },
  {
    num: '02',
    title: 'Experimentation',
    tag: 'Prototyping',
    note: 'Testing small ideas quickly—turning raw hypotheses into working sketches.',
  },
  {
    num: '03',
    title: 'Engineering',
    tag: 'Systems',
    note: 'Structuring frontend craft, backend services, and AI workflows with reliability.',
  },
  {
    num: '04',
    title: 'Building',
    tag: 'Products',
    note: 'Shipping focused tools like REAM AI, Convoy, Staffroom AI, and AI-Powered ATS.',
  },
  {
    num: '05',
    title: 'Competition',
    tag: 'Hackathons',
    note: 'Testing ideas under real deadlines and learning fast alongside ambitious teams.',
  },
  {
    num: '06',
    title: 'Entrepreneurship',
    tag: 'Community',
    note: 'Creating spaces like AmdavadHacks where student builders meet, ship, and grow.',
  },
] as const;

// AmdavadHacks is presented separately under Built Under Pressure / Organizing Initiative.
const featuredProjects = projects
  .filter((project) => project.slug !== 'amdavadhacks')
  .map((project, idx) => ({ ...project, displayIndex: String(idx + 1).padStart(2, '0') }));

function MagneticLink({
  href,
  children,
  variant = 'outline',
}: {
  href: string;
  children: React.ReactNode;
  variant?: 'outline' | 'solid';
}) {
  const ref = useRef<HTMLAnchorElement>(null);
  return (
    <a
      ref={ref}
      href={href}
      className={`button button-${variant}`}
      onPointerMove={(event) => {
        if (event.pointerType !== 'mouse' || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        const rect = event.currentTarget.getBoundingClientRect();
        const x = (event.clientX - rect.left - rect.width / 2) * 0.1;
        const y = (event.clientY - rect.top - rect.height / 2) * 0.14;
        event.currentTarget.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      }}
      onPointerLeave={() => {
        if (ref.current) ref.current.style.transform = '';
      }}
    >
      {children}
    </a>
  );
}

export function Portfolio() {
  const [motionEnabled, setMotionEnabled] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [terminalOpen, setTerminalOpen] = useState(false);
  const [active, setActive] = useState('home');
  const [progress, setProgress] = useState(0);
  const [curiosityProgress, setCuriosityProgress] = useState(0);
  const [activeSkill, setActiveSkill] = useState(0);
  const [skillsPaused, setSkillsPaused] = useState(false);
  const [skillsHovered, setSkillsHovered] = useState(false);
  const [activeProject, setActiveProject] = useState(0);
  const [hoveredHackathon, setHoveredHackathon] = useState(0);
  const [signal, setSignal] = useState(false);
  const [copied, setCopied] = useState(false);

  const logoClicks = useRef(0);
  const curiosityRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    const id = window.requestAnimationFrame(() => {
      const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
      const saved = localStorage.getItem('kp-motion');
      setMotionEnabled(saved === 'off' ? false : !reduced);
    });
    return () => window.cancelAnimationFrame(id);
  }, []);

  const updateMotion = (enabled: boolean) => {
    setMotionEnabled(enabled);
    localStorage.setItem('kp-motion', enabled ? 'on' : 'off');
  };

  // Auto-cycle Capabilities every 2 seconds unless paused or hovered
  useEffect(() => {
    if (!motionEnabled || skillsPaused || skillsHovered) return;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = window.setInterval(() => {
      setActiveSkill((prev) => (prev + 1) % skillGroups.length);
    }, 2000);
    return () => window.clearInterval(timer);
  }, [motionEnabled, skillsPaused, skillsHovered]);

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setPaletteOpen((open) => !open);
      }
      if (event.key === 'Escape') {
        setPaletteOpen(false);
        setMenuOpen(false);
        setSettingsOpen(false);
        setTerminalOpen(false);
      }
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const total = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(total > 0 ? window.scrollY / total : 0);

      if (curiosityRef.current) {
        const rect = curiosityRef.current.getBoundingClientRect();
        const vh = window.innerHeight;
        // Progress 0 -> 1 as the staggered timeline travels from 78% viewport down to 28% viewport
        const start = vh * 0.78;
        const end = vh * 0.25 - rect.height;
        const raw = (start - rect.top) / (start - end);
        const clamped = Math.max(0, Math.min(1, raw));
        setCuriosityProgress(clamped);
      }
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    const observer = new IntersectionObserver(
      (entries) => {
        entries.filter((entry) => entry.isIntersecting).forEach((entry) => setActive(entry.target.id));
      },
      { rootMargin: '-30% 0px -55% 0px' },
    );
    document.querySelectorAll('main section[id]').forEach((section) => observer.observe(section));
    return () => {
      window.removeEventListener('scroll', onScroll);
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!motionEnabled) return;
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.reveal').forEach((element) => {
        gsap.fromTo(
          element,
          { y: 36, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.9,
            ease: 'power3.out',
            scrollTrigger: { trigger: element, start: 'top 88%', once: true },
          },
        );
      });
    });
    const lenis = new Lenis({ duration: 1.05, smoothWheel: true, syncTouch: false });
    lenis.on('scroll', ScrollTrigger.update);
    let raf = 0;
    const tick = (time: number) => {
      lenis.raf(time);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      lenis.destroy();
      ctx.revert();
    };
  }, [motionEnabled]);

  const handleTabKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>, index: number) => {
    let next = index;
    if (event.key === 'ArrowRight') next = (index + 1) % skillGroups.length;
    else if (event.key === 'ArrowLeft') next = (index - 1 + skillGroups.length) % skillGroups.length;
    else if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = skillGroups.length - 1;
    else return;
    event.preventDefault();
    setActiveSkill(next);
    tabRefs.current[next]?.focus();
  };

  const closeOverlays = useCallback(() => {
    setMenuOpen(false);
    setPaletteOpen(false);
    setSettingsOpen(false);
  }, []);

  const openTerminal = () => {
    closeOverlays();
    setTerminalOpen(true);
  };

  const visibleSocials = socials.filter((social) => social.href);
  const currentGroup = skillGroups[activeSkill];
  const relatedProjectItems = projects.filter((p) => currentGroup.relatedProjects.includes(p.slug));
  const previewHackathon = hackathons[hoveredHackathon] ?? hackathons[0];
  const currentFeatured = featuredProjects[activeProject] ?? featuredProjects[0];

  // Smooth C1-continuous S-curve connecting the 6 alternating nodes in the center corridor (viewBox 0 0 100 600)
  const smoothCurvePath =
    'M 44 50 C 44 100, 56 100, 56 150 C 56 200, 44 200, 44 250 C 44 300, 56 300, 56 350 C 56 400, 44 400, 44 450 C 44 500, 56 500, 56 550';

  return (
    <div className={`site ${motionEnabled ? '' : 'motion-off'} ${signal ? 'signal-active' : ''}`}>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <div className="grain" aria-hidden="true" />
      <div className="scroll-progress" style={{ transform: `scaleX(${progress})` }} aria-hidden="true" />

      <header className="site-header">
        <a
          href="#home"
          className="brand"
          aria-label="Kavyaan Peswani, back to top"
          onClick={() => {
            logoClicks.current++;
            if (logoClicks.current === 5) {
              openTerminal();
              logoClicks.current = 0;
            }
          }}
        >
          <BrandMark variant="dark" size={32} lockup />
        </a>

        <nav className="desktop-nav" aria-label="Primary navigation">
          {navItems.map((item, index) => (
            <a key={item.id} className={active === item.id ? 'active' : ''} href={`#${item.id}`}>
              <span>{String(index + 1).padStart(2, '0')}</span>
              {item.label}
            </a>
          ))}
        </nav>

        <div className="header-actions">
          <button
            className="icon-button command-trigger"
            type="button"
            aria-label="Open command palette"
            onClick={() => setPaletteOpen(true)}
          >
            <Command size={15} />
            <span>K</span>
          </button>
          <button
            className="icon-button settings-trigger"
            type="button"
            aria-label="Motion settings"
            onClick={() => setSettingsOpen(true)}
          >
            <span className="settings-glyph">◌</span>
          </button>
          <button
            className="icon-button mobile-menu-trigger"
            type="button"
            aria-label="Open menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            className="mobile-nav"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
          >
            {navItems.map((item, index) => (
              <a key={item.id} href={`#${item.id}`} onClick={closeOverlays}>
                <span>{String(index + 1).padStart(2, '0')}</span>
                {item.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                setPaletteOpen(true);
              }}
            >
              Search the site <Command size={16} />
            </button>
          </motion.nav>
        )}
      </AnimatePresence>

      <main id="main">
        {/* HERO — Full-bleed ShaderMetal liquid ribbons with frosted-glass foreground */}
        <section
          id="home"
          className={`hero ${motionEnabled ? 'hero-animate' : ''}`}
          aria-labelledby="hero-title"
        >
          <ShaderMetal
            metal="copper"
            color="#E96D3B"
            ribbons={3}
            speed={motionEnabled ? 0.42 : 0}
            iridescence={0.18}
            interactive={motionEnabled}
            theme="light"
            className="hero-shader-bg"
          />

          <div className="hero-topline">
            <span>INDEPENDENT BUILDER / {profile.location.toUpperCase()}</span>
            <div className="hero-topline-right">
              <span className="hero-index">SIGNATURE EDITION — 2026</span>
            </div>
          </div>

          <div className="hero-main">
            <div className="hero-glass-panel">
              <div className="hero-identity-bar">
                <BrandMark variant="orange" size={28} animated={motionEnabled} />
                <span className="hero-kicker">
                  <span className="live-point" />
                  CURIOSITY INTO CODE
                </span>
              </div>

              <h1 id="hero-title">
                <span className="hero-line">KAVYAAN</span>
                <span className="hero-line">
                  PESWANI<span className="hero-period">.</span>
                </span>
              </h1>

              <div className="hero-bottom">
                <div className="hero-statement-group">
                  <p className="hero-role">{profile.role}</p>
                  <p className="hero-headline">{profile.headline}</p>
                </div>
                <div className="hero-ctas">
                  <MagneticLink href="#work" variant="solid">
                    Explore my work <ArrowUpRight size={17} />
                  </MagneticLink>
                  <MagneticLink href="#contact" variant="outline">
                    Let&apos;s connect <ArrowUpRight size={17} />
                  </MagneticLink>
                </div>
              </div>
            </div>
          </div>

          <div className="hero-footer">
            <a href="#about" className="scroll-cue">
              <span>SCROLL TO EXPLORE</span>
              <ArrowDown size={15} />
            </a>
            <button
              type="button"
              className="coordinates"
              onClick={() => setSignal((value) => !value)}
              aria-label="Toggle coordinate highlight"
            >
              {profile.coordinates}
            </button>
          </div>
        </section>

        <div className="chapter-transition" aria-hidden="true">
          <span>FROM AN IDEA</span>
          <i />
          <span>TO WHAT EXISTS NEXT</span>
        </div>

        {/* SECTION 01 — Curiosity Is the Starting Point (Alternating Zig-Zag + Scroll-Lit Orange Line) */}
        <section id="about" className="section about-section">
          <SectionHead number="01" label="CURIOSITY IS THE STARTING POINT" />

          <div className="about-layout">
            <div className="about-title reveal">
              <span className="micro-label">A NOTE FROM THE BUILDER</span>
              <h2>
                Curiosity
                <br />
                is the <em>starting</em>
                <br />
                point.
              </h2>
            </div>

            <div className="about-copy reveal">
              <p className="lead">{profile.intro}</p>
              <p>
                I&apos;m a student, developer, AI enthusiast, hackathon participant, and aspiring entrepreneur who enjoys
                turning ambitious ideas into working products.
              </p>
              <div className="about-signature">
                <BrandMark variant="dark" size={34} />
                <span>
                  Always learning.
                  <br />
                  Always building.
                </span>
              </div>
            </div>
          </div>

          <div className="curiosity-zigzag" ref={curiosityRef}>
            <svg
              className="curiosity-connector-svg"
              viewBox="0 0 100 600"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <defs>
                <clipPath id="curiosityRevealClip">
                  <rect x="0" y="0" width="100" height={curiosityProgress * 600} />
                </clipPath>
              </defs>
              <path
                d={smoothCurvePath}
                fill="none"
                stroke="rgba(20, 19, 16, 0.22)"
                strokeWidth="1.25"
                vectorEffect="non-scaling-stroke"
              />
              <path
                d={smoothCurvePath}
                fill="none"
                stroke="#D94B16"
                strokeWidth="2.5"
                vectorEffect="non-scaling-stroke"
                clipPath="url(#curiosityRevealClip)"
              />
            </svg>

            <div className="curiosity-mobile-line" aria-hidden="true">
              <span style={{ transform: `scaleY(${curiosityProgress})` }} />
            </div>

            {curiosityChapters.map((chapter, index) => {
              const threshold = (index * 100 + 48) / 600;
              const isLit = curiosityProgress >= threshold;
              const side = index % 2 === 0 ? 'left' : 'right';
              return (
                <div
                  key={chapter.num}
                  className={`curiosity-node curiosity-node-${side} ${isLit ? 'lit' : 'dull'}`}
                >
                  <div className="curiosity-node-dot" aria-hidden="true" />
                  <div className="curiosity-node-card">
                    <div className="curiosity-node-meta">
                      <span className="curiosity-node-num">{chapter.num}</span>
                      <span className="curiosity-node-tag">{chapter.tag}</span>
                    </div>
                    <h3>{chapter.title}</h3>
                    <p>{chapter.note}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* SECTION 02 — The Builder's Toolkit (Auto-Cycling Every 2s) */}
        <section
          id="capabilities"
          className="section capability-section"
          onMouseEnter={() => setSkillsHovered(true)}
          onMouseLeave={() => setSkillsHovered(false)}
        >
          <SectionHead number="02" label="THE BUILDER'S TOOLKIT" />

          <div className="capability-intro reveal">
            <h2>
              A constellation
              <br />
              of <em>capabilities.</em>
            </h2>
            <p>Different tools. One instinct: find the right way to make an idea real.</p>
          </div>

          <div className="toolkit-grid">
            <div className="toolkit-bar">
              <div className="toolkit-tabs" role="tablist" aria-label="Engineering capability categories">
                {skillGroups.map((group, index) => (
                  <button
                    key={group.id}
                    ref={(el) => {
                      tabRefs.current[index] = el;
                    }}
                    id={`tab-${group.id}`}
                    type="button"
                    role="tab"
                    aria-selected={activeSkill === index}
                    tabIndex={activeSkill === index ? 0 : -1}
                    className="toolkit-tab"
                    onClick={() => setActiveSkill(index)}
                    onKeyDown={(e) => handleTabKeyDown(e, index)}
                  >
                    <span>{String(index + 1).padStart(2, '0')}</span>
                    {group.shortLabel}
                  </button>
                ))}
              </div>
              <button
                type="button"
                className="toolkit-cycle-toggle"
                onClick={() => setSkillsPaused((p) => !p)}
                aria-label={skillsPaused ? 'Resume capability rotation' : 'Pause capability rotation'}
              >
                {skillsPaused ? <Play size={14} /> : <Pause size={14} />}
                <span>{skillsPaused ? 'PLAY' : 'AUTO 2S'}</span>
              </button>
            </div>

            <div className="toolkit-stage" role="tabpanel" aria-labelledby={`tab-${currentGroup.id}`}>
              <div className="toolkit-constellation" aria-label="Interactive capability constellation">
                <svg viewBox="0 0 420 420" className="toolkit-svg" aria-hidden="true">
                  <defs>
                    <radialGradient id="constellationGlow" cx="50%" cy="50%" r="50%">
                      <stop offset="0%" stopColor="#FFFCF5" stopOpacity="0.22" />
                      <stop offset="65%" stopColor="#141310" stopOpacity="0.14" />
                      <stop offset="100%" stopColor="#141310" stopOpacity="0" />
                    </radialGradient>
                  </defs>
                  <circle cx="210" cy="210" r="190" fill="url(#constellationGlow)" />
                  <circle
                    cx="210"
                    cy="210"
                    r="150"
                    fill="none"
                    stroke="rgba(255,252,245,0.22)"
                    strokeDasharray="3 7"
                    className="toolkit-ring-outer"
                  />
                  <circle
                    cx="210"
                    cy="210"
                    r="96"
                    fill="none"
                    stroke="rgba(255,252,245,0.3)"
                    className="toolkit-ring-inner"
                  />
                  {skillGroups.map((group, idx) => {
                    const angle = (idx / skillGroups.length) * Math.PI * 2 - Math.PI / 2;
                    const x = 210 + Math.cos(angle) * 150;
                    const y = 210 + Math.sin(angle) * 150;
                    const midAngle = angle + 0.28;
                    const cx = 210 + Math.cos(midAngle) * 76;
                    const cy = 210 + Math.sin(midAngle) * 76;
                    const isSelected = idx === activeSkill;
                    return (
                      <g key={group.id}>
                        <path
                          d={`M 210 210 Q ${cx} ${cy} ${x} ${y}`}
                          fill="none"
                          stroke={isSelected ? '#FFFCF5' : 'rgba(255,252,245,0.18)'}
                          strokeWidth={isSelected ? 2.5 : 1}
                          className="toolkit-arc"
                        />
                        {isSelected && (
                          <circle cx={x} cy={y} r="18" fill="none" stroke="#FFFCF5" strokeOpacity="0.45" strokeWidth="1.5" />
                        )}
                      </g>
                    );
                  })}
                </svg>

                <div className="toolkit-core" aria-hidden="true">
                  <BrandMark variant="light" size={28} />
                  <span>{String(activeSkill + 1).padStart(2, '0')}</span>
                </div>

                {skillGroups.map((group, idx) => {
                  const angle = (idx / skillGroups.length) * Math.PI * 2 - Math.PI / 2;
                  const leftPct = 50 + Math.cos(angle) * 35.7;
                  const topPct = 50 + Math.sin(angle) * 35.7;
                  const isSelected = idx === activeSkill;
                  return (
                    <button
                      key={group.id}
                      type="button"
                      className={`toolkit-node ${isSelected ? 'active' : ''}`}
                      style={{ left: `${leftPct}%`, top: `${topPct}%` }}
                      onClick={() => setActiveSkill(idx)}
                      aria-label={`Select ${group.category}`}
                      aria-pressed={isSelected}
                    >
                      <span className="toolkit-node-dot" />
                      <span className="toolkit-node-label">{group.shortLabel}</span>
                    </button>
                  );
                })}
              </div>

              <div className="toolkit-panel">
                <span className="toolkit-watermark" aria-hidden="true">
                  {String(activeSkill + 1).padStart(2, '0')}
                </span>
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentGroup.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.28, ease: 'easeOut' }}
                    className="toolkit-panel-inner"
                  >
                    <span className="eyebrow">{currentGroup.note}</span>
                    <h3>{currentGroup.category}</h3>
                    <p className="toolkit-summary">{currentGroup.summary}</p>

                    <div className="toolkit-chips">
                      {currentGroup.items.map((item, idx) => (
                        <span className="toolkit-chip" key={item}>
                          <i>{String(idx + 1).padStart(2, '0')}</i>
                          {item}
                        </span>
                      ))}
                    </div>

                    {relatedProjectItems.length > 0 && (
                      <div className="toolkit-related">
                        <span className="eyebrow">APPLIED IN SELECTED WORK</span>
                        <div className="toolkit-related-links">
                          {relatedProjectItems.map((proj) => (
                            <Link key={proj.slug} href={`/work/${proj.slug}`} className="toolkit-related-link">
                              {proj.title} <ArrowUpRight size={14} />
                            </Link>
                          ))}
                        </div>
                      </div>
                    )}
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 03 — Selected Work (AmdavadHacks excluded; instant preloaded images) */}
        <section id="work" className="section work-section">
          <SectionHead number="03" label="SELECTED WORK" />

          <div className="work-intro reveal">
            <h2>
              Proof lives
              <br />
              in the <em>making.</em>
            </h2>
            <p>Ideas in motion across AI and software. Each project begins with a different question.</p>
          </div>

          <div className="work-gallery">
            <div className="work-feature">
              <div className="work-feature-stack">
                {featuredProjects.map((project, index) => (
                  <div
                    key={project.slug}
                    className={`work-feature-layer ${activeProject === index ? 'active' : ''}`}
                    aria-hidden={activeProject !== index}
                  >
                    <ProjectVisual project={project} />
                  </div>
                ))}
              </div>
              <div className="feature-foot">
                <span>
                  EXHIBIT {currentFeatured.displayIndex} / {String(featuredProjects.length).padStart(2, '0')}
                </span>
                <span>{currentFeatured.title.toUpperCase()}</span>
              </div>
            </div>

            <div className="project-list">
              {featuredProjects.map((project, index) => (
                <Link
                  href={`/work/${project.slug}`}
                  className={`project-row ${activeProject === index ? 'selected' : ''}`}
                  key={project.slug}
                  onPointerEnter={() => setActiveProject(index)}
                  onFocus={() => setActiveProject(index)}
                >
                  <span className="project-number">{project.displayIndex} /</span>
                  <div>
                    <span className="project-category">{project.category}</span>
                    <h3>{project.title}</h3>
                    <p>{project.summary}</p>
                    <div className="project-mobile-visual">
                      <ProjectVisual project={project} />
                    </div>
                    <span className="project-focus">{project.focus.join(' · ')}</span>
                  </div>
                  <ArrowUpRight className="project-arrow" size={20} />
                </Link>
              ))}
            </div>
          </div>

          <div className="future-line">
            <span className="eyebrow">NEXT ON THE HORIZON</span>
            <p>{futureProjects.join(' / ')}</p>
          </div>
        </section>

        {/* SECTION 04 — Built Under Pressure (Hackathon Archive) */}
        <section id="achievements" className="section achievement-section">
          <SectionHead number="04" label="BUILT UNDER PRESSURE" />

          <div className="achievement-grid">
            <div>
              <div className="reveal">
                <span className="eyebrow">HACKATHON ARCHIVE</span>
                <h2>
                  Built under
                  <br />
                  <em>pressure.</em>
                </h2>
                <p className="achievement-intro-copy">
                  Hackathons have been a proving ground to scope ideas, collaborate under tight deadlines, and ship fast.
                </p>
              </div>

              {previewHackathon && (
                <div className="hackathon-preview-card" aria-live="polite">
                  <span className="eyebrow">EVENT PREVIEW / {previewHackathon.result.toUpperCase()}</span>
                  <strong>{previewHackathon.title}</strong>
                  <p>{previewHackathon.overview}</p>
                  <span className="hackathon-preview-meta">
                    {[previewHackathon.date, previewHackathon.location, previewHackathon.organizer]
                      .filter(Boolean)
                      .join(' · ')}
                  </span>
                </div>
              )}
            </div>

            <div>
              <div className="achievement-list">
                {achievements.map((item, index) => (
                  <div
                    className={`achievement-item ${hoveredHackathon === index ? 'hovered' : ''}`}
                    key={item.title}
                    onPointerEnter={() => setHoveredHackathon(index)}
                    onFocus={() => setHoveredHackathon(index)}
                  >
                    <span className="achievement-index">{String(index + 1).padStart(2, '0')}</span>
                    <div>
                      <h3>
                        {item.slug ? (
                          <Link href={`/hackathons/${item.slug}`}>
                            {item.title} <ArrowUpRight size={16} />
                          </Link>
                        ) : (
                          item.title
                        )}
                      </h3>
                      <p>{item.description}</p>
                    </div>
                    <strong>{item.result}</strong>
                  </div>
                ))}
              </div>

              <div className="initiative-band">
                <div>
                  <span className="eyebrow">ORGANIZING INITIATIVE</span>
                  <h3>{organizingInitiative.title}</h3>
                  <p>{organizingInitiative.description}</p>
                </div>
                <Link href={`/work/${organizingInitiative.projectSlug}`} className="button">
                  View initiative <ArrowUpRight size={16} />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 05 — Vision */}
        <section id="vision" className="vision-section">
          <div className="vision-inner">
            <span className="eyebrow">05 / WHAT COMES NEXT</span>
            <h2>
              Ideas are only
              <br />
              the <em>beginning.</em>
            </h2>
            <p>
              Useful software. Meaningful problems. New ways to work with intelligence. Better spaces for ambitious
              builders to connect.
            </p>
            <div className="vision-words">
              <span>IMAGINE</span>
              <span>ENGINEER</span>
              <span>SHIP</span>
              <span>REPEAT</span>
            </div>
          </div>
        </section>

        {/* SECTION 06 — Things That Make Me Curious (Animated Telemetry Motorsport Panel) */}
        <section id="beyond" className="section beyond-section">
          <SectionHead number="06" label="THINGS THAT MAKE ME CURIOUS" />

          <div className="beyond-heading reveal">
            <h2>
              The things that
              <br />
              keep me <em>curious.</em>
            </h2>
            <p>Engineering is a way of looking at the world. Inspiration comes from well beyond a code editor.</p>
          </div>

          <div className="beyond-grid">
            <div className="telemetry-panel">
              <div className="telemetry-top">
                <span>01 / PRECISION ENGINEERING</span>
                <span className="telemetry-badge">ILLUSTRATIVE TELEMETRY</span>
              </div>

              <div className="telemetry-motion-stage" aria-hidden="true">
                <svg viewBox="0 0 560 170" className="telemetry-trace-svg" fill="none">
                  <path
                    d="M 16 130 C 110 130, 145 32, 245 32 C 330 32, 360 120, 445 92 C 495 76, 520 44, 548 36"
                    stroke="rgba(255, 252, 245, 0.16)"
                    strokeWidth="2"
                  />
                  <path
                    className="telemetry-trace-pulse"
                    d="M 16 130 C 110 130, 145 32, 245 32 C 330 32, 360 120, 445 92 C 495 76, 520 44, 548 36"
                    stroke="#D94B16"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                  />
                  <circle cx="245" cy="32" r="4.5" fill="#FF8D4F" />
                  <circle cx="445" cy="92" r="4.5" fill="#FF8D4F" />
                </svg>
                <div className="telemetry-bars">
                  {Array.from({ length: 24 }, (_, index) => (
                    <span
                      key={index}
                      style={{ height: `${22 + ((index * 29) % 70)}%` }}
                    />
                  ))}
                </div>
              </div>

              <div className="telemetry-bottom">
                <h3>
                  Motorsport
                  <br />
                  <em>in motion.</em>
                </h3>
                <p>
                  Formula 1, aerodynamics, race strategy, and the relentless pursuit of marginal gains—inspired by the
                  craft of racing and Max Verstappen.
                </p>
                <div className="telemetry-metrics" aria-label="Illustrative motorsport engineering metrics">
                  <div>
                    <span>FOCUS</span>
                    <strong>STRATEGY</strong>
                  </div>
                  <div>
                    <span>DISCIPLINE</span>
                    <strong>PRECISION</strong>
                  </div>
                  <div>
                    <span>TELEMETRY</span>
                    <strong>ILLUSTRATIVE</strong>
                  </div>
                </div>
              </div>
            </div>

            <div className="beyond-right">
              <div className="music-panel">
                <span className="eyebrow">02 / THE SOUNDTRACK</span>
                <div className="waveform" aria-hidden="true">
                  {Array.from({ length: 30 }, (_, index) => (
                    <span key={index} style={{ height: `${20 + ((index * 37) % 65)}%` }} />
                  ))}
                </div>
                <div>
                  <h3>Music as momentum.</h3>
                  <p>Avicii and the energy of ideas that stay with you.</p>
                </div>
              </div>

              <div className="interest-panel">
                <span className="eyebrow">03 / THE NEXT LEVEL</span>
                <div>
                  <h3>
                    Play. Explore.
                    <br />
                    Imagine again.
                  </h3>
                  <p>Gaming, emerging technology, artificial intelligence, and entrepreneurship.</p>
                </div>
                <div className="pixel-mark" aria-hidden="true">
                  <i />
                  <i />
                  <i />
                  <i />
                  <i />
                  <i />
                  <i />
                  <i />
                  <i />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 07 — Contact & Footer */}
        <section id="contact" className="contact-section">
          <div className="contact-inner">
            <span className="eyebrow">07 / OPEN CHANNEL</span>
            <p className="contact-pre">Good ideas move further together.</p>
            <h2>
              Let&apos;s build
              <br />
              something <em>extraordinary.</em>
            </h2>
            <p>{profile.availability}. Have an idea, collaboration, or conversation in mind?</p>

            <div className="contact-actions">
              {profile.email ? (
                <>
                  <a className="button button-solid" href={`mailto:${profile.email}`}>
                    Start a conversation <ArrowUpRight size={17} />
                  </a>
                  <button
                    className="copy-button"
                    type="button"
                    onClick={async () => {
                      if (!profile.email) return;
                      await navigator.clipboard.writeText(profile.email);
                      setCopied(true);
                      setTimeout(() => setCopied(false), 2000);
                    }}
                  >
                    {copied ? <Check size={16} /> : <Copy size={16} />}
                    {copied ? 'Copied' : 'Copy email'}
                  </button>
                </>
              ) : (
                <span className="mono">Public contact details coming soon.</span>
              )}
            </div>

            <div className="contact-socials">
              {visibleSocials.map((social) => (
                <a key={social.label} href={social.href!} target="_blank" rel="noreferrer">
                  {social.label}
                  <ArrowUpRight size={15} />
                </a>
              ))}
            </div>
          </div>

          <footer className="site-footer">
            <span>© {new Date().getFullYear()} KAVYAAN PESWANI</span>
            <button type="button" onClick={openTerminal}>
              OPEN TERMINAL <span>⌘_</span>
            </button>
            <a href="#home">BACK TO TOP ↑</a>
          </footer>
        </section>
      </main>

      <AnimatePresence>
        {paletteOpen && <CommandPalette onClose={() => setPaletteOpen(false)} onTerminal={openTerminal} />}
      </AnimatePresence>

      <AnimatePresence>
        {settingsOpen && (
          <motion.div
            className="overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) setSettingsOpen(false);
            }}
          >
            <motion.div
              className="settings-panel"
              role="dialog"
              aria-modal="true"
              aria-label="Experience settings"
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 20, opacity: 0 }}
            >
              <div className="dialog-top">
                <span className="eyebrow">EXPERIENCE SETTINGS</span>
                <button className="icon-button" type="button" onClick={() => setSettingsOpen(false)} aria-label="Close settings">
                  <X size={18} />
                </button>
              </div>
              <h2>Make it yours.</h2>
              <div className="setting-row">
                <div>
                  <strong>Motion &amp; smooth scroll</strong>
                  <span>Entrance choreography and scroll transitions</span>
                </div>
                <button
                  type="button"
                  className="switch"
                  role="switch"
                  aria-checked={motionEnabled}
                  aria-label="Toggle motion"
                  onClick={() => updateMotion(!motionEnabled)}
                >
                  <span />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>{terminalOpen && <Terminal onClose={() => setTerminalOpen(false)} />}</AnimatePresence>
    </div>
  );
}

function SectionHead({ number, label }: { number: string; label: string }) {
  return (
    <div className="section-head">
      <span>{number}</span>
      <span>{label}</span>
      <span className="section-head-rule" />
    </div>
  );
}

function CommandPalette({ onClose, onTerminal }: { onClose: () => void; onTerminal: () => void }) {
  const [query, setQuery] = useState('');
  const input = useRef<HTMLInputElement>(null);
  useEffect(() => {
    input.current?.focus();
  }, []);
  const items = useMemo(
    () => [
      ...navItems,
      { id: 'home', label: 'Home' },
      ...projects.map((project) => ({ id: `/work/${project.slug}`, label: project.title })),
      ...hackathons.map((item) => ({ id: `/hackathons/${item.slug}`, label: item.title })),
    ],
    [],
  );
  const filtered = items.filter((item) => item.label.toLowerCase().includes(query.toLowerCase()));
  return (
    <motion.div
      className="overlay palette-overlay"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="palette" role="dialog" aria-modal="true" aria-label="Command palette">
        <div className="palette-search">
          <Search size={18} />
          <input
            ref={input}
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === 'Enter' && filtered[0]) {
                window.location.href = filtered[0].id.startsWith('/') ? filtered[0].id : `#${filtered[0].id}`;
                onClose();
              }
            }}
            placeholder="Where would you like to go?"
            aria-label="Search pages and sections"
          />
          <button type="button" onClick={onClose} aria-label="Close">
            <X size={18} />
          </button>
        </div>
        <div className="palette-results">
          <span className="eyebrow">NAVIGATE</span>
          {filtered.length ? (
            filtered.map((item) => (
              <a key={item.id} href={item.id.startsWith('/') ? item.id : `#${item.id}`} onClick={onClose}>
                {item.label}
                <ArrowUpRight size={16} />
              </a>
            ))
          ) : (
            <p className="mono" style={{ padding: '14px' }}>
              No matching destination.
            </p>
          )}
        </div>
        <div className="palette-bottom">
          <button type="button" onClick={onTerminal}>
            Open developer terminal
          </button>
          <span>ESC TO CLOSE</span>
        </div>
      </div>
    </motion.div>
  );
}

function Terminal({ onClose }: { onClose: () => void }) {
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<{ command: string; output: string }[]>([
    { command: 'welcome', output: 'Welcome to the KP terminal. Type help to explore.' },
  ]);
  const inputRef = useRef<HTMLInputElement>(null);
  useEffect(() => {
    inputRef.current?.focus();
  }, []);
  const run = () => {
    const command = input.trim().toLowerCase();
    if (!command) return;
    if (command === 'clear') {
      setHistory([]);
      setInput('');
      return;
    }
    const responses: Record<string, string> = {
      help: 'Commands: help, whoami, projects, skills, achievements, contact, clear',
      whoami: 'Kavyaan Peswani — independent developer, creative technologist, and ambitious builder in Ahmedabad, India.',
      projects: projects.map((project) => project.title).join(' / '),
      skills: skillGroups.map((group) => group.category).join(' / '),
      achievements: hackathons.map((h) => `${h.title} (${h.result})`).join(' / '),
      contact: profile.email ?? 'Public contact details have not been added yet.',
    };
    setHistory((items) => [
      ...items,
      { command, output: responses[command] ?? `Unknown command: ${command}. Type help for available commands.` },
    ]);
    setInput('');
  };
  return (
    <motion.div
      className="overlay"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <motion.div
        className="terminal"
        role="dialog"
        aria-modal="true"
        aria-label="Simulated developer terminal"
        initial={{ scale: 0.96, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.96, opacity: 0 }}
      >
        <div className="terminal-bar">
          <span>
            <i />
            <i />
            <i />
          </span>
          <strong>KP / TERMINAL</strong>
          <button type="button" onClick={onClose} aria-label="Close terminal">
            <X size={17} />
          </button>
        </div>
        <div className="terminal-output" aria-live="polite">
          {history.map((line, index) => (
            <div key={index}>
              <span>~ $ {line.command}</span>
              <p>{line.output}</p>
            </div>
          ))}
        </div>
        <form
          onSubmit={(event) => {
            event.preventDefault();
            run();
          }}
        >
          <span>~ $</span>
          <input
            ref={inputRef}
            value={input}
            onChange={(event) => setInput(event.target.value)}
            aria-label="Terminal command"
            autoComplete="off"
            spellCheck={false}
          />
          <button type="submit" aria-label="Run simulated command">
            <ArrowUpRight size={17} />
          </button>
        </form>
        <div className="terminal-hint">SIMULATED INTERFACE — NO SYSTEM COMMANDS ARE EXECUTED</div>
      </motion.div>
    </motion.div>
  );
}
