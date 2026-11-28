'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import dynamic from 'next/dynamic';
import Image from 'next/image';
import Link from 'next/link';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowDown, ArrowUpRight, Check, Command, Copy, Menu, Plus, Search, X } from 'lucide-react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { profile } from '@/data/profile';
import { projects, futureProjects } from '@/data/projects';
import { achievements } from '@/data/achievements';
import { skillGroups } from '@/data/skills';
import { socials } from '@/data/socials';
import { ProjectVisual } from './ProjectVisual';

type Quality = 'Auto' | 'Ultra' | 'High' | 'Balanced' | 'Low';
type RenderQuality = Exclude<Quality, 'Auto'>;
const RibbonExperience = dynamic(() => import('./scene/RibbonExperience').then(module => module.RibbonExperience), { ssr: false });
const navItems = [
  { id: 'about', label: 'About' }, { id: 'capabilities', label: 'Capabilities' }, { id: 'work', label: 'Work' },
  { id: 'achievements', label: 'Achievements' }, { id: 'beyond', label: 'Beyond' }, { id: 'contact', label: 'Contact' },
];
let introPlayedSinceLoad = false;
const qualityOptions: Quality[] = ['Auto', 'Ultra', 'High', 'Balanced', 'Low'];

function detectQuality(): RenderQuality {
  const memory = (navigator as Navigator & { deviceMemory?: number }).deviceMemory ?? 4;
  const cores = navigator.hardwareConcurrency ?? 4;
  const isMobile = matchMedia('(max-width: 700px)').matches;
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
    if (!gl) return 'Low';
    const textureLimit = gl.getParameter(gl.MAX_TEXTURE_SIZE) as number;
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    if (isMobile || memory <= 4 || cores <= 4 || textureLimit < 8192) return 'Low';
    if (memory >= 16 && cores >= 12) return 'High';
    return 'Balanced';
  } catch { return 'Low'; }
}

function supportsWebGL(): boolean {
  try {
    const canvas = document.createElement('canvas');
    return Boolean(canvas.getContext('webgl2') || canvas.getContext('webgl'));
  } catch { return false; }
}

function MagneticLink({ href, children, variant = 'outline' }: { href: string; children: React.ReactNode; variant?: 'outline' | 'solid' }) {
  const ref = useRef<HTMLAnchorElement>(null);
  return <a ref={ref} href={href} className={`button button-${variant}`} onPointerMove={event => {
    if (event.pointerType !== 'mouse' || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left - rect.width / 2) * .11;
    const y = (event.clientY - rect.top - rect.height / 2) * .16;
    event.currentTarget.style.transform = `translate(${x}px, ${y}px)`;
  }} onPointerLeave={() => { if (ref.current) ref.current.style.transform = ''; }}>{children}</a>;
}

export function Portfolio() {
  const [quality, setQuality] = useState<Quality>('Auto');
  const [autoQuality, setAutoQuality] = useState<RenderQuality>('Balanced');
  const [imageReady, setImageReady] = useState(false);
  const [sceneReady, setSceneReady] = useState(false);
  const [webglAvailable, setWebglAvailable] = useState(false);
  const [motionEnabled, setMotionEnabled] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [terminalOpen, setTerminalOpen] = useState(false);
  const [active, setActive] = useState('home');
  const [progress, setProgress] = useState(0);
  const [activeProject, setActiveProject] = useState(0);
  const [activeSkill, setActiveSkill] = useState(0);
  const [signal, setSignal] = useState(false);
  const [copied, setCopied] = useState(false);
  const [introActive, setIntroActive] = useState(() => !introPlayedSinceLoad);
  const [introResolved, setIntroResolved] = useState(false);
  const logoClicks = useRef(0);
  const qualityLevel = quality === 'Auto' ? autoQuality : quality;

  useEffect(() => {
    const timer = window.setTimeout(() => {
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    setMotionEnabled(localStorage.getItem('kp-motion') === 'off' ? false : !reduced);
    const savedQuality = localStorage.getItem('kp-quality') as Quality | null;
    if (savedQuality && qualityOptions.includes(savedQuality)) setQuality(savedQuality);
    setAutoQuality(detectQuality());
    const canRender3D = supportsWebGL();
    setWebglAvailable(canRender3D);
    const deepLink = Boolean(window.location.hash && window.location.hash !== '#home');
    if (!deepLink) {
      window.history.scrollRestoration = 'manual';
      window.scrollTo(0, 0);
    }
    setIntroActive(!introPlayedSinceLoad && !reduced && canRender3D && localStorage.getItem('kp-motion') !== 'off' && !deepLink);
    setIntroResolved(true);
    }, 0);
    return () => window.clearTimeout(timer);
  }, []);

  const updateMotion = (enabled: boolean) => { setMotionEnabled(enabled); localStorage.setItem('kp-motion', enabled ? 'on' : 'off'); };
  const updateQuality = (value: Quality) => { setQuality(value); localStorage.setItem('kp-quality', value); };

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') { event.preventDefault(); setPaletteOpen(open => !open); }
      if (event.key === 'Escape') { setPaletteOpen(false); setMenuOpen(false); setSettingsOpen(false); setTerminalOpen(false); }
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const total = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(total > 0 ? window.scrollY / total : 0);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    const observer = new IntersectionObserver(entries => {
      entries.filter(entry => entry.isIntersecting).forEach(entry => setActive(entry.target.id));
    }, { rootMargin: '-30% 0px -55% 0px' });
    document.querySelectorAll('main section[id]').forEach(section => observer.observe(section));
    return () => { window.removeEventListener('scroll', onScroll); observer.disconnect(); };
  }, []);

  useEffect(() => {
    if (!motionEnabled) return;
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.reveal').forEach(element => {
        gsap.fromTo(element, { y: 54, opacity: 0, clipPath: 'inset(18% 0 0 0)' }, { y: 0, opacity: 1, clipPath: 'inset(0% 0 0 0)', duration: 1.15, ease: 'power3.out', scrollTrigger: { trigger: element, start: 'top 86%', once: true } });
      });
      gsap.to('.hero-content', { yPercent: -7, opacity: .65, ease: 'none', scrollTrigger: { trigger: '#home', start: 'top top', end: 'bottom top', scrub: true } });
      gsap.to('.hero-stage', { yPercent: 8, ease: 'none', scrollTrigger: { trigger: '#home', start: 'top top', end: 'bottom top', scrub: true } });
      gsap.fromTo('.journey-step', { y: 30, opacity: 0 }, { y: 0, opacity: 1, stagger: .12, duration: .7, ease: 'power2.out', scrollTrigger: { trigger: '.journey', start: 'top 80%', once: true } });
      gsap.to('.vision-line', { backgroundPositionX: '100%', ease: 'none', scrollTrigger: { trigger: '#vision', start: 'top bottom', end: 'bottom top', scrub: true } });
    });
    const lenis = new Lenis({ duration: 1.15, smoothWheel: true, syncTouch: false });
    lenis.on('scroll', ScrollTrigger.update);
    let raf = 0;
    const tick = (time: number) => { lenis.raf(time); raf = requestAnimationFrame(tick); };
    raf = requestAnimationFrame(tick);
    return () => { cancelAnimationFrame(raf); lenis.destroy(); ctx.revert(); };
  }, [motionEnabled]);

  const closeOverlays = useCallback(() => { setMenuOpen(false); setPaletteOpen(false); setSettingsOpen(false); }, []);
  const openTerminal = () => { closeOverlays(); setTerminalOpen(true); };
  const visibleSocials = socials.filter(social => social.href);

  const finishIntro = useCallback(() => { introPlayedSinceLoad = true; setIntroActive(false); }, []);

  return <>{!introResolved && <div className="launch-blank" aria-hidden="true"/>}{introResolved && webglAvailable && <RibbonExperience intro={introActive} quality={qualityLevel} motion={motionEnabled} onComplete={finishIntro} onReady={() => setSceneReady(true)}/>}
  <div inert={introActive} className={`site ${motionEnabled ? '' : 'motion-off'} ${signal ? 'signal-active' : ''} ${sceneReady ? 'scene-ready' : ''}`}>
    <a href="#main" className="skip-link">Skip to content</a>
    <div className="grain" aria-hidden="true" />
    <div className="scroll-progress" style={{ transform: `scaleX(${progress})` }} aria-hidden="true" />
    <header className="site-header">
      <a href="#home" className="brand" aria-label="Kavyaan Peswani, back to top" onClick={() => { logoClicks.current++; if (logoClicks.current === 5) { openTerminal(); logoClicks.current = 0; } }}><Image src="/brand/kp-mark.svg" alt="" width={42} height={42}/></a>
      <nav className="desktop-nav" aria-label="Primary navigation">{navItems.map((item, index) => <a key={item.id} className={active === item.id ? 'active' : ''} href={`#${item.id}`}><span>{String(index + 1).padStart(2, '0')}</span>{item.label}</a>)}</nav>
      <div className="header-actions"><button className="icon-button command-trigger" type="button" aria-label="Open command palette" onClick={() => setPaletteOpen(true)}><Command size={16}/><span>K</span></button><button className="icon-button settings-trigger" type="button" aria-label="Motion and quality settings" onClick={() => setSettingsOpen(true)}><span className="settings-glyph">◌</span></button><button className="icon-button mobile-menu-trigger" type="button" aria-label="Open menu" aria-expanded={menuOpen} onClick={() => setMenuOpen(open => !open)}>{menuOpen ? <X size={22}/> : <Menu size={22}/>}</button></div>
    </header>

    <AnimatePresence>{menuOpen && <motion.nav className="mobile-nav" aria-label="Mobile navigation" initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}>{navItems.map((item, index) => <a key={item.id} href={`#${item.id}`} onClick={closeOverlays}><span>{String(index + 1).padStart(2, '0')}</span>{item.label}</a>)}<button onClick={() => { setMenuOpen(false); setPaletteOpen(true); }}>Search the site <Command size={16}/></button></motion.nav>}</AnimatePresence>

    <main id="main">
      <section id="home" className="hero" aria-labelledby="hero-title">
        <div className="hero-stage" aria-hidden="true"><div className={`hero-artwork ${imageReady ? 'hero-artwork-ready' : ''}`}><Image src="/design-v4/hero.png" width={512} height={512} alt="" priority onLoad={() => setImageReady(true)}/></div><div className="stage-vignette"/></div>
        <div className="hero-topline"><span>INDEPENDENT BUILDER / INDIA</span><span className="hero-index">PORTFOLIO — 2026</span></div>
        <div className="hero-content"><div className="hero-kicker"><span className="live-point"/> IDEAS INTO INTERFACES. CURIOSITY INTO CODE.</div><h1 id="hero-title"><span>KAVYAAN</span><span>PESWANI<span className="hero-period">.</span></span></h1><div className="hero-bottom"><div><p className="hero-role">Developer. Builder. Entrepreneur.</p><p className="hero-headline">Building what doesn&apos;t exist yet.</p></div><div className="hero-ctas"><MagneticLink href="#work" variant="solid">Explore my work <ArrowUpRight size={17}/></MagneticLink><MagneticLink href="#contact">Let&apos;s connect <ArrowUpRight size={17}/></MagneticLink></div></div></div>
        <div className="hero-footer"><a href="#about" className="scroll-cue"><span>SCROLL TO EXPLORE</span><ArrowDown size={16}/></a><span className="scene-status" role="status">{sceneReady ? 'FORM / 001' : 'PREPARING FORM'}<span className="status-line"/></span><button type="button" className="coordinates" onClick={() => setSignal(value => !value)} aria-label="Toggle hidden signal">23° 01′ N / 72° 35′ E</button></div>
      </section>

      <div className="chapter-transition" aria-hidden="true"><span>FROM AN IDEA</span><i/><span>TO WHAT EXISTS NEXT</span></div>

      <section id="about" className="section about-section"><SectionHead number="01" label="THE PERSON BEHIND THE PIXELS"/><div className="about-layout"><div className="about-title reveal"><span className="micro-label">A NOTE FROM THE BUILDER</span><h2>Curiosity<br/>is the <em>starting</em><br/>point.</h2></div><div className="about-copy reveal"><p className="lead">{profile.intro}</p><p>I&apos;m a student, developer, AI enthusiast, hackathon participant and aspiring entrepreneur who enjoys turning ambitious ideas into working products.</p><div className="about-signature"><Image src="/brand/kp-mark.svg" alt="" width={44} height={44}/><span>Always learning.<br/>Always building.</span></div></div></div><div className="journey-art"><div className="journey-art-heading"><span className="eyebrow">THE CURIOSITY ENGINE</span><p>One question becomes an experiment. An experiment becomes something real.</p></div><Image src="/design-v4/curiosity.png" alt="Conceptual artwork showing a sequence of ideas becoming engineered forms" width={512} height={512}/></div><div className="journey"><span className="journey-label">AN ONGOING PROCESS</span>{['Curiosity', 'Experimentation', 'Engineering', 'Products', 'Competition', 'Entrepreneurship'].map((word, index) => <div className="journey-step" key={word}><span>{String(index + 1).padStart(2, '0')}</span><strong>{word}</strong><i/></div>)}</div></section>

      <section id="capabilities" className="section capability-section"><SectionHead number="02" label="THE TOOLKIT"/><div className="capability-intro reveal"><h2>A constellation<br/>of <em>capabilities.</em></h2><p>Different tools. One instinct: find the right way to make an idea real.</p></div><div className="skills-universe"><div className="skills-orbit" aria-label="Interactive technology categories"><div className="capability-network" aria-hidden="true"/><div className="orbit-core"><Image src="/brand/kp-mark-light.svg" alt="" width={78} height={78}/></div>{skillGroups.map((group, index) => <button key={group.category} type="button" className={`orbit-node orbit-node-${index} ${activeSkill === index ? 'selected' : ''}`} onClick={() => setActiveSkill(index)} aria-label={`Explore ${group.category}`} aria-pressed={activeSkill === index}><span>{group.category}</span></button>)}</div><div className="skills-list" role="tablist" aria-label="Technology categories">{skillGroups.map((group, index) => <button key={group.category} className={`skill-category ${activeSkill === index ? 'selected' : ''}`} type="button" role="tab" aria-selected={activeSkill === index} onClick={() => setActiveSkill(index)}><span>{String(index + 1).padStart(2, '0')}</span><strong>{group.category}</strong><Plus size={17}/></button>)}</div><div className="skill-detail" role="tabpanel"><span className="eyebrow">{skillGroups[activeSkill].note}</span><h3>{skillGroups[activeSkill].category}</h3><div className="skill-tags">{skillGroups[activeSkill].items.map(skill => <span key={skill}>{skill}</span>)}</div><p>Explore related work in the <a href="#work">selected projects</a> exhibition.</p></div></div></section>

      <section id="work" className="section work-section"><SectionHead number="03" label="SELECTED WORK"/><div className="work-intro reveal"><h2>Proof lives<br/>in the <em>making.</em></h2><p>Ideas in motion across AI, software and community. Each project begins with a different question.</p></div><div className="work-gallery"><div className="work-feature"><AnimatePresence mode="wait"><motion.div key={projects[activeProject].slug} initial={{ opacity: 0, rotateY: -7, y: 22 }} animate={{ opacity: 1, rotateY: 0, y: 0 }} exit={{ opacity: 0, rotateY: 7, y: -12 }} transition={{ duration: .48, ease: "easeOut" }}><ProjectVisual project={projects[activeProject]} /></motion.div></AnimatePresence><div className="feature-foot"><span>EXHIBIT {projects[activeProject].index} / {String(projects.length).padStart(2, '0')}</span><span>PROJECT IMAGE</span></div></div><div className="project-list">{projects.map((project, index) => <Link href={`/work/${project.slug}`} className={`project-row ${activeProject === index ? 'selected' : ''}`} key={project.slug} onPointerEnter={() => setActiveProject(index)} onFocus={() => setActiveProject(index)}><span className="project-number">{project.index} /</span><div><span className="project-category">{project.category}</span><h3>{project.title}</h3><p>{project.summary}</p><div className="project-mobile-visual"><ProjectVisual project={project}/></div><span className="project-focus">{project.focus.join(' · ')}</span></div><ArrowUpRight className="project-arrow" size={22}/></Link>)}</div></div><div className="future-line"><span className="eyebrow">NEXT ON THE HORIZON</span><p>{futureProjects.join(' / ')}</p></div></section>

      <section id="achievements" className="section achievement-section"><SectionHead number="04" label="MILESTONES"/><div className="achievement-grid"><div className="reveal"><span className="eyebrow">SMALL WINS. BIGGER QUESTIONS.</span><h2>Built under<br/><em>pressure.</em></h2><p>Hackathons have been a place to test ideas, build with others and learn fast.</p></div><div className="achievement-list">{achievements.map((item, index) => <div className="achievement-item reveal" key={item.title}><span className="achievement-index">{String(index + 1).padStart(2, '0')}</span><div><h3>{item.slug ? <Link href={`/hackathons/${item.slug}`}>{item.title} <ArrowUpRight size={16}/></Link> : item.title}</h3><p>{item.description ?? 'Hackathon achievement'}</p></div><strong>{item.result ?? 'Initiative'}</strong></div>)}</div></div></section>

      <section id="vision" className="vision-section"><div className="vision-line" aria-hidden="true"/><div className="vision-inner"><span className="eyebrow">05 / WHAT COMES NEXT</span><h2>Ideas are only<br/>the <em>beginning.</em></h2><p>Useful software. Meaningful problems. New ways to work with intelligence. Better spaces for ambitious builders to connect.</p><div className="vision-words"><span>IMAGINE</span><span>ENGINEER</span><span>SHIP</span><span>REPEAT</span></div></div></section>

      <section id="beyond" className="section beyond-section"><SectionHead number="06" label="BEYOND THE CODE"/><div className="beyond-heading reveal"><h2>The things that<br/>keep me <em>curious.</em></h2><p>Engineering is a way of looking at the world. Inspiration comes from well beyond a code editor.</p></div><div className="beyond-grid"><div className="telemetry-panel"><Image src="/design-v4/motorsport.png" alt="Concept artwork of an orange racing car in motion" width={512} height={512} className="motorsport-art"/><div className="telemetry-top"><span>01 / THE PURSUIT OF PRECISION</span><span>CONCEPT ART / SIMULATED TELEMETRY</span></div><div className="telemetry-dial" aria-hidden="true"><span>VELOCITY</span><strong>∞</strong><small>CURIOUS BY DESIGN</small></div><h3>Motorsport<br/><em>in motion.</em></h3><p>Formula 1, motorsport engineering and the relentless pursuit of performance. Inspired by the craft of racing and Max Verstappen.</p></div><div className="beyond-right"><div className="music-panel"><span className="eyebrow">02 / THE SOUNDTRACK</span><div className="waveform" aria-hidden="true">{Array.from({ length: 33 }, (_, index) => <span key={index} style={{ height: `${18 + ((index * 37) % 65)}%` }}/>)}</div><h3>Music as momentum.</h3><p>Avicii and the energy of ideas that stay with you.</p></div><div className="interest-panel"><span className="eyebrow">03 / THE NEXT LEVEL</span><h3>Play. Explore.<br/>Imagine again.</h3><p>Gaming, emerging technology, artificial intelligence and entrepreneurship.</p><div className="pixel-mark" aria-hidden="true"><i/><i/><i/><i/><i/><i/><i/><i/><i/><i/></div></div></div></div></section>

      <section id="contact" className="contact-section"><div className="contact-light" aria-hidden="true"/><div className="contact-inner"><span className="eyebrow">07 / OPEN CHANNEL</span><p className="contact-pre">Good ideas move further together.</p><h2>Let&apos;s build<br/>something <em>extraordinary.</em></h2><p>{profile.availability}. Have an idea, collaboration or conversation in mind?</p><div className="contact-actions">{profile.email ? <><a className="button button-solid" href={`mailto:${profile.email}`}>Start a conversation <ArrowUpRight size={17}/></a><button className="copy-button" type="button" onClick={async () => { if (!profile.email) return; await navigator.clipboard.writeText(profile.email); setCopied(true); setTimeout(() => setCopied(false), 2000); }}>{copied ? <Check size={17}/> : <Copy size={17}/>} {copied ? 'Copied' : 'Copy email'}</button></> : <span className="contact-pending">Public contact details coming soon.</span>}</div><div className="contact-socials">{visibleSocials.map(social => <a key={social.label} href={social.href!} target="_blank" rel="noreferrer">{social.label}<ArrowUpRight size={15}/></a>)}</div></div><footer className="site-footer"><span>© {new Date().getFullYear()} KAVYAAN PESWANI</span><button type="button" onClick={openTerminal}>OPEN TERMINAL <span>⌘_</span></button><a href="#home">BACK TO TOP ↑</a></footer></section>
    </main>

    <AnimatePresence>{paletteOpen && <CommandPalette onClose={() => setPaletteOpen(false)} onTerminal={openTerminal} />}</AnimatePresence>
    <AnimatePresence>{settingsOpen && <motion.div className="overlay" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onMouseDown={event => { if (event.target === event.currentTarget) setSettingsOpen(false); }}><motion.div className="settings-panel" role="dialog" aria-modal="true" aria-label="Experience settings" initial={{ y: 24, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 24, opacity: 0 }}><div className="dialog-top"><span className="eyebrow">EXPERIENCE SETTINGS</span><button className="icon-button" onClick={() => setSettingsOpen(false)} aria-label="Close settings"><X size={18}/></button></div><h2>Make it yours.</h2><div className="setting-row"><div><strong>Motion</strong><span>Scroll choreography and 3D movement</span></div><button className="switch" role="switch" aria-checked={motionEnabled} onClick={() => updateMotion(!motionEnabled)}><span/></button></div><div className="quality-settings"><strong>Rendering quality</strong><p>Auto adapts to your device. Choose a preset at any time.</p><div>{qualityOptions.map(option => <button key={option} className={quality === option ? 'selected' : ''} onClick={() => updateQuality(option)}>{option}</button>)}</div><span className="current-quality">CURRENT: {qualityLevel.toUpperCase()}</span></div></motion.div></motion.div>}</AnimatePresence>
    <AnimatePresence>{terminalOpen && <Terminal onClose={() => setTerminalOpen(false)} />}</AnimatePresence>
  </div></>;
}

function SectionHead({ number, label }: { number: string; label: string }) { return <div className="section-head"><span>{number}</span><span>{label}</span><span className="section-head-rule"/></div>; }

function CommandPalette({ onClose, onTerminal }: { onClose: () => void; onTerminal: () => void }) {
  const [query, setQuery] = useState('');
  const input = useRef<HTMLInputElement>(null);
  useEffect(() => { input.current?.focus(); }, []);
  const items = useMemo(() => [...navItems, { id: 'home', label: 'Home' }, ...projects.map(project => ({ id: `/work/${project.slug}`, label: project.title }))], []);
  const filtered = items.filter(item => item.label.toLowerCase().includes(query.toLowerCase()));
  return <motion.div className="overlay palette-overlay" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onMouseDown={event => { if (event.target === event.currentTarget) onClose(); }}><div className="palette" role="dialog" aria-modal="true" aria-label="Command palette"><div className="palette-search"><Search size={20}/><input ref={input} value={query} onChange={event => setQuery(event.target.value)} onKeyDown={event => { if (event.key === 'Enter' && filtered[0]) { window.location.href = filtered[0].id.startsWith('/') ? filtered[0].id : `#${filtered[0].id}`; onClose(); } }} placeholder="Where would you like to go?" aria-label="Search pages and sections"/><button onClick={onClose} aria-label="Close"><X size={18}/></button></div><div className="palette-results"><span className="eyebrow">NAVIGATE</span>{filtered.length ? filtered.map(item => <a key={item.id} href={item.id.startsWith('/') ? item.id : `#${item.id}`} onClick={onClose}>{item.label}<ArrowUpRight size={16}/></a>) : <p>No matching destination.</p>}</div><div className="palette-bottom"><button onClick={onTerminal}>Open developer terminal</button><span>ESC TO CLOSE</span></div></div></motion.div>;
}

function Terminal({ onClose }: { onClose: () => void }) {
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<{ command: string; output: string }[]>([{ command: 'welcome', output: 'Welcome to the KP terminal. Type help to explore.' }]);
  const inputRef = useRef<HTMLInputElement>(null);
  useEffect(() => { inputRef.current?.focus(); }, []);
  const run = () => {
    const command = input.trim().toLowerCase();
    if (!command) return;
    if (command === 'clear') { setHistory([]); setInput(''); return; }
    const responses: Record<string, string> = {
      help: 'Commands: help, whoami, projects, skills, achievements, contact, clear',
      whoami: 'Kavyaan Peswani — student, developer, builder and aspiring entrepreneur based in India.',
      projects: projects.map(project => project.title).join(' / '),
      skills: skillGroups.map(group => group.category).join(' / '),
      achievements: 'Supervity AutoPilot Hackathon — Third Place / Stackcode Hackathon — Third Place / AmdavadHacks',
      contact: profile.email ?? 'Public contact details have not been added yet.',
    };
    setHistory(items => [...items, { command, output: responses[command] ?? `Unknown command: ${command}. Type help for available commands.` }]);
    setInput('');
  };
  return <motion.div className="overlay" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onMouseDown={event => { if (event.target === event.currentTarget) onClose(); }}><motion.div className="terminal" role="dialog" aria-modal="true" aria-label="Simulated developer terminal" initial={{ scale: .96, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: .96, opacity: 0 }}><div className="terminal-bar"><span><i/><i/><i/></span><strong>KP / TERMINAL</strong><button onClick={onClose} aria-label="Close terminal"><X size={17}/></button></div><div className="terminal-output" aria-live="polite">{history.map((line, index) => <div key={index}><span>~ $ {line.command}</span><p>{line.output}</p></div>)}</div><form onSubmit={event => { event.preventDefault(); run(); }}><span>~ $</span><input ref={inputRef} value={input} onChange={event => setInput(event.target.value)} aria-label="Terminal command" autoComplete="off" spellCheck={false}/><button type="submit" aria-label="Run simulated command"><ArrowUpRight size={17}/></button></form><div className="terminal-hint">SIMULATED INTERFACE — NO SYSTEM COMMANDS ARE EXECUTED</div></motion.div></motion.div>;
}
