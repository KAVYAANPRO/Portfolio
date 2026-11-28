# Asset manifest

| Asset | Source / permission | Status |
| --- | --- | --- |
| KP monogram and favicon | Original SVG authored in this repository | Integrated |
| Architecture of Ideas sculpture | Original procedural Three.js geometry and materials in `src/components/scene/SignatureExperience.tsx` | Integrated in the opening and hero; no external 3D model |
| Hero maker character | User-supplied reference image, optimized to `public/hero/maker-reference.webp` | Retained as a static fallback when WebGL is unavailable; no likeness claim |
| Fonts | Space Grotesk and DM Sans via Fontsource (SIL OFL 1.1), with system fallback | Installed |
| Portrait of Kavyaan | User supplied only | Missing; omit |
| AmdavadHacks screenshot | User supplied screenshot, stored in `public/projects/amdavadhacks.png` | Integrated |
| REAM AI interface screenshot | User supplied PNG without extension, stored in `public/projects/ream-ai.png` | Integrated |
| Convoy screenshot | User supplied `convoy image.png`, stored in `public/projects/convoy.png` | Integrated |
| AI-Powered ATS screenshot | User supplied `ATS image.png`, stored in `public/projects/ai-powered-ats.png` | Integrated |
| Staffroom screenshot | User supplied screenshot, stored in `public/projects/staffroom-ai.png` | Integrated |
| Certificates/event photos | User supplied only | Missing; omit |
| Email, GitHub, LinkedIn, Instagram, Threads, X | User supplied | Configured in `src/data` |
| Live demos and project repositories | User supplied only | Missing; configure per project |
| Formula 1/music brand assets, songs, footage | Not used | Intentionally excluded |

Before adding an external asset, record its source URL, creator, license, attribution requirements, and where it is used. Do not add unlicensed media.
