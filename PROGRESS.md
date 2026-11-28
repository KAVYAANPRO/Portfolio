# V4 progress

Last updated: 2026-11-28 (Asia/Calcutta)
Current phase: V4 brand and opening/hero implementation.
Stable rollback commit: `f471a95ece48eff709cc28cc63327e5188b0a021` on `origin/main` (V3 sculpture).

## V4 milestones
- [x] Read V4 prompt and all 11 PDF pages; confirm six concept visuals are embedded
- [x] Confirm separate asset folder is absent and receive user direction to use PDF-embedded images
- [x] Record revised direction in `INSTRUCTION.md` and this file before code changes
- [x] Extract six PDF concept assets and trace the angular KP mark into SVG/favicon variants (visual QA pending)
- [ ] Replace processor opening/hero with particle identity and ribbon/poster composition
- [ ] Replace curiosity bar with six meaningful scroll stages
- [ ] Rework capabilities into interactive linked clusters
- [ ] Add verified hackathon routes without publishing private certificate data
- [ ] Integrate concept motorsport artwork with clear simulated-data labeling
- [ ] Visually inspect first frame, hero, sections, routes, mobile; fix issues
- [ ] Run lint, typecheck, build, and local HTTP verification
- [ ] Commit/push only after QA; keep localhost:3000 running

## Current evidence and limits
- PDF page images 1–6 are 512×512 embedded rasters. Pages 7–9 include certificate/event images; inspect privacy before publication.
- The V4 brief names `logo-transparent.png`, but that separate transparent file is absent. The PDF contains a logo concept image. SVG tracing is the available path.
- Keep existing product screenshots and personal contact data. No new image generation.

## Exact next steps
1. Finish brand integration and replace processor opening/hero with particle identity and ribbon/poster composition.
2. Implement curiosity, capabilities, hackathons, motorsport; document extracted assets.
3. Run browser QA and build; update this file with actual results and remaining issues.

---

# Progress

Last updated: 2026-11-28 (Asia/Calcutta)
Current phase: final QA and repository delivery for **The Architecture of Ideas**.
Estimate: 12 of 12 major implementation milestones complete; optional performance and accessibility profiling remains for future refinement.

## Milestones
- [x] Inspect the earlier portfolio, preserve its cream/orange identity, content, navigation, and case studies
- [x] Record the revised direction in `INSTRUCTION.md` and `PROGRESS.md` before the overhaul
- [x] Remove the rejected rocket/robotic-arm component, NASA GLB, and rocket CSS
- [x] Build a persistent single-canvas industrial sculpture used in both opening and hero
- [x] Choreograph assembly, close-up-to-hero camera motion, identity reveal, and a cream transition
- [x] Add immediate skip, shorter return via session storage, reduced-motion/deep-link/motion-off/WebGL bypass
- [x] Keep the supplied character art as a static fallback while the sculpture loads or WebGL is unavailable
- [x] Refine mobile scale/masking so the object does not cover the name or actions
- [x] Visually inspect hero, opening frames, mobile hero, and mobile project exhibition in browser
- [x] Verify seven viewport sizes have no horizontal overflow and the browser error log is empty
- [x] Run `npm run lint` and production build after the new scene implementation
- [x] Rebuild after the final fallback visibility patch; restart and verify localhost:3000
- [x] Commit and push the final version to the user-supplied GitHub repository

## Current implementation
- `src/components/scene/SignatureExperience.tsx` contains the original procedural sculpture, lights, physical materials, active camera, assembly motion, intro UI, quality-dependent DPR/shadows, off-screen render suspension, and pointer/scroll response.
- `src/components/Portfolio.tsx` mounts this scene once across intro and hero. The HTML portfolio remains usable as the scene loads. Intro runs on each full reload, with a shorter duration for a returning visitor; client-side navigation does not replay it.
- `src/app/warm.css` art-directs the shared scene and mobile crop. Five user-supplied project images remain in `public/projects/` with case studies unchanged.
- The user's public email and social profiles remain configured in `src/data`.

## Decisions and assets
- No external 3D asset or generated image is used for the sculpture. Geometry and materials are original source code; no new dependency was installed.
- The user-supplied `public/hero/maker-reference.webp` is retained only as a fallback. The NASA model and earlier launch file were deleted.
- The production server binds only to `localhost:3000`; the final build is running as PID 59568 and returned HTTP 200.
- Git commit `3b16aa478daf0c11c147f312b63f97f173ef7967` contains the final sculpture overhaul and was pushed to `origin/main`. Earlier commit `65af3f9` remains a rollback point containing the rejected rocket.

## Verification and limits
- `npm run lint`: passed after the sculpture and mobile composition. Targeted ESLint on the changed TSX files passed after the fallback patch.
- `npm run build`: passed after the fallback patch, generating 11 static pages and passing the built-in TypeScript check.
- Browser screenshots: desktop sculpture and intro, mobile hero and project image exhibition inspected; one screenshot call timed out during a viewport reload but the page recovered and the next capture worked.
- Browser final viewport measurements at 1920×1080, 2560×1440, 1366×768, 1440×900, 768×1024, 390×844, and 360×800 showed no horizontal overflow; console error log empty. A temporary viewport override was reset.
- Reduced-motion emulation, actual FPS/memory, keyboard-only skip, and WebGL context-loss recovery were not measured. The code includes reduced-motion bypass, visible skip, quality presets, and off-screen pause; do not claim benchmark scores.
- The sculpture is a deliberate machined artifact with a dark central aperture. Further art direction could still deepen the glass/metal fidelity; avoid adding complexity without visual QA.

## Next steps for future refinement
1. Run measured FPS/memory and Lighthouse audits on the target Vega 8 laptop and a real mobile device; tune materials or shadow budget if needed.
2. Test keyboard-only skip, reduced-motion emulation, and WebGL context loss in a browser automation environment with those controls.
3. Continue visual art direction only with side-by-side browser captures; preserve the current functioning scene and content.

Last stable Git commit: `3b16aa478daf0c11c147f312b63f97f173ef7967` (final sculpture implementation pushed to `origin/main`).
