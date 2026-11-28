# Kavyaan Peswani — interactive portfolio

A cinematic, accessible portfolio built with Next.js and a progressively enhanced Three.js scene. Start with `npm install` and `npm run dev`. Open `http://localhost:3000`. For a production preview, run `npm run build` then `npm run start`.

The first visit opens with a skippable 3D rocket assembly and launch. It replays on each full page load, respects reduced motion, and can be skipped. The rocket is a real NASA 3D model inside a React Three Fiber assembly animation. The project exhibition uses only Kavyaan's supplied screenshots.

Edit personal copy and links in `src/data`. Run `npm run lint`, `npm run typecheck`, and `npm run build` before deploying. Import this repository into Vercel with the Next.js preset. Set `NEXT_PUBLIC_SITE_URL` to the final domain if one is connected; Vercel's deployment URL is used automatically otherwise.

Read `INSTRUCTION.md` for the full specification and `PROGRESS.md` for the current implementation state and continuation steps.
