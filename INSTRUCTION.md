# Kavyaan Peswani — portfolio source of truth

## Objective
Build a memorable, cinematic portfolio for Kavyaan Peswani, an India based student, AI developer, software builder, hackathon participant, and aspiring entrepreneur. The site itself should demonstrate craft. Content must remain useful without WebGL or animation. This file, `PROGRESS.md`, and the typed data files are the handover for Codex, Antigravity, Claude Code, Cursor, and future agents.

## Creative direction
**The Maker / In Motion.** A warm editorial world built around an user-supplied illustrated maker character in the hero, paired with a realistic 3D Saturn V in the opening. Use cream and paper-white surfaces, vivid vermilion orange, near-black ink typography, tactile shadows, generous negative space and purposeful kinetic motion. The character is supplied reference artwork, not a portrait or a claimed likeness of Kavyaan. A skippable 3D opening shows a NASA Saturn V with a missing finishing collar, a robotic arm installing it, ignition, and a camera launch that resolves into the main page about two seconds after liftoff. No generic gradient cards, fake dashboards, stock portraits, unlicensed logos, or fabricated screenshots. This direction supersedes the initial dark-blue concept at the user's explicit request on 2026-11-28.

## Stack and architecture
Next.js App Router, React, strict TypeScript, Tailwind CSS, Three.js, React Three Fiber/Drei/Postprocessing, GSAP ScrollTrigger, Motion for React, Lenis, and Lucide. Exact installed versions are pinned in `package-lock.json` and summarized in `PROGRESS.md`. Prefer server rendered/static content with small client islands. No backend or paid services. Deploy to Vercel with `npm run build`.

Repository structure: `src/app` routes, metadata, and global styles; `src/components` interface and scene components; `src/data` typed editable content; `src/lib` shared helpers; `public` authored static assets. Project detail pages are generated from `src/data/projects.ts`. Reuse visual components when behavior and semantics genuinely match, while giving each project its own composition.

## Design system
Tokens are in `src/app/globals.css` and `src/app/warm.css`, described in `DESIGN_SYSTEM.md`. Display type is a licensed web font with a system fallback; mono labels use a system monospace stack. Colors: warm cream base, near-black ink, muted umber and vivid orange. Spacing uses a fluid scale; borders are fine rules; radius is restrained. Motion uses a short ease out for controls and longer cinematic easing for section transitions. Z layers are documented in CSS. Do not hide key content behind animation.

## Conventions
Use semantic sections and a single h1 per page. Name components by role, not visual appearance. Keep WebGL optional and dynamically loaded. Centralize personal data, achievements, technology links, and URLs. Avoid `any`, unbounded effects, and unnecessary global state. Clean up GSAP, event listeners, observers, and Three resources. Never execute visitor input from the simulated terminal.

## Animation and performance
Scroll remains native and user controlled. Lenis may smooth wheel input only when motion is enabled. ScrollTrigger timelines must revert on cleanup. Respect `prefers-reduced-motion` and a manual motion toggle. The launch sequence begins only when both the WebGL canvas and Saturn V model are ready. It has a visible skip control, replays on every full page reload, and skips for deep links, reduced motion, manual motion-off, or unsupported WebGL. The hero remains readable before its illustration is ready; its status reflects image readiness. Use visibility to pause rendering, cap DPR, reduce particle count and effects by quality preset, and recover gracefully from WebGL failure or context loss. Presets: Ultra, High, Balanced, Low; automatic choice can be overridden. Design for a Ryzen 5 3500U with integrated Vega graphics, as well as touch devices.

## Responsive and accessibility
Desktop supports widescreen editorial composition; tablet and phone get carefully recomposed layouts, touch targets, and stacked projects. No essential hover only action. Canvas is decorative and `aria-hidden`; all information appears in DOM. Keyboard access, visible focus, adequate contrast, skip link, accessible dialogs/menus, reduced motion, semantic navigation, image alt text, metadata, sitemap, robots, and a branded 404 are required. Never autoplay audio.

## Assets and content
See `ASSET_MANIFEST.md`. Use CSS, SVG, and procedural 3D for original interface visuals. **Do not generate product imagery**. Five product screenshots have been supplied by the user and are integrated in `public/projects`; preserve their mapping in `src/data/projects.ts`. Do not invent a portrait, certificates, screenshots, links, dates, technology claims, or production status. Missing information is represented by optional fields and documented in the manifest. The supplied project descriptions and two third place hackathon results can be shown as user supplied facts; further detail needs confirmation.

## Tests and commands
`npm install`, `npm run dev`, `npm run lint`, `npm run typecheck`, `npm run build`. Test the site in a browser at 1920x1080, 2560x1440, 1366x768, 1440x900, 768x1024, 390x844, 360x800 when available; inspect console, links, navigation, keyboard, reduced motion, WebGL fallback, and screenshots. Report measured results only. Vercel imports the repository and uses the Next.js preset; no secret variables required.

## Key decisions and constraints
The workspace started empty and was not a Git repository. The user supplied `https://github.com/KAVYAANPRO/Portfolio` for the code, plus a public email and social links now in `src/data`. All five displayed product screenshots are user supplied. Do not use the earlier generated experimental artwork. The opening rocket is a NASA Saturn V GLB; the assembly arm, finishing collar, environment, and launch effects are procedural Three.js. The hero uses the exact user-supplied character reference, cropped as a 2D artwork. No personal portrait is claimed. Asset sources are in `ASSET_MANIFEST.md`.

## Definition of completion
All requested sections, project case studies, optional interactions, quality controls, fallback, responsive behavior, metadata, documentation, and checks are present. The production build succeeds. Browser checks and any remaining limitations are accurately recorded in `PROGRESS.md`. Future agents must continue from the latest progress record and must not replace working architecture for stylistic novelty alone.
