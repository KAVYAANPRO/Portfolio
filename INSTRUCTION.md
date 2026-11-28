# Project Signature — Final Creative & Technical Source of Truth

Last revised: 2026-11-28. Read `PROGRESS.md` for the current implementation and verification state before editing.

## Creative Direction
**SIGNATURE — An Independent Builder's Digital Experience**

This final direction supersedes all earlier instructions requiring standalone rocket launches, robotic arms, procedural Three.js sculptures, particle intros, or forced loading overlays.

The site opens immediately into an art-directed editorial hero on warm ivory (`#F5F0E7`), paper white (`#FFFCF5`), ink black (`#141310`), burnt orange (`#D94B16`), and muted stone (`#A49A8C`). Every section is designed so its static composition is complete, legible, and balanced without requiring JavaScript or WebGL. Motion (CSS `@media (prefers-reduced-motion: no-preference)`, Motion, and GSAP + ScrollTrigger with Lenis) is strictly progressive enhancement.

## Architecture & Key Files
- `src/app/layout.tsx` & `src/app/signature.css`: Core editorial design system, typography (`Space Grotesk`, `DM Sans`, monospace labels), responsive grid, and reduced-motion-safe entrance choreography.
- `src/components/BrandMark.tsx` & `public/brand/kp-mark*.svg`, `src/app/icon.svg`: Consistent geometric KP monogram (dark, light, orange, horizontal lockup, and favicon).
- `src/components/Portfolio.tsx`:
  - **Hero**: Integrated editorial composition with `public/design-v4/hero.png`, KP mark, `KAVYAAN PESWANI.`, `Independent developer. Creative technologist. Ambitious builder.`, and **Ideas into reality.**
  - **01 Curiosity**: Six interactive progression chapters (`Curiosity → Experimentation → Engineering → Building → Competition → Entrepreneurship`) paired with `public/design-v4/curiosity.png`.
  - **02 Capabilities (The Builder's Toolkit)**: Accessible `tablist` across six engineering categories with an interactive SVG constellation diagram, technology chips, and clickable related project links.
  - **03 Selected Work**: Sticky editorial product exhibition with authentic screenshots in `public/projects/` and dedicated `/work/[slug]` case-study routes.
  - **04 Built Under Pressure**: Clickable hackathon archive with desktop hover/focus preview card and dedicated `/hackathons/[slug]` field-note routes, plus `AmdavadHacks` presented separately as an organizing initiative.
  - **05 Vision** & **06 Things That Make Me Curious**: Motorsport editorial feature (`public/design-v4/motorsport.png` labeled as concept art / illustrative telemetry), music, and gaming/tech panels.
  - **07 Contact & Utilities**: Email, copy action, social links, `⌘K` command palette, motion settings dialog, and simulated KP terminal.
- `src/data/*`: All personal facts, project records, skills, social links, and verified hackathon records. Never invent metrics, team members, or private certificate PII.

## Commands
- `npm run dev` — local development
- `npm run typecheck` — TypeScript check
- `npm run lint` — ESLint check
- `npm run build` — production build
- `npm run start -- --hostname localhost --port 3000` — local production server
