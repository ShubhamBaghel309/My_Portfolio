# Development Guide

## Redesign audit — 6 October 2026

The original portfolio used competing purple and yellow accents, repeated gradient glows, many continuous animation loops, and nearly identical cards. Its strongest recent projects were absent; the hero still described a current research internship and the biography claimed a specific year of study.

Navigation had no visible brand or mobile menu. Project detail overlays lacked dialog semantics, keyboard focus management, and Escape handling. Several demo buttons linked to `#`. The page title and favicon were Vite defaults. Contact submission logged visitors’ personal information. The ESLint configuration referenced packages absent from package.json.

## Implemented changes

- Created a typography-led ivory/ink/blue design, a cohesive spacing system, distinct project illustrations, and a real recognition photograph.
- Updated content from the latest public GitHub profile README, including Flipkart GRiD 8.0, Prognova Health, the GenAI/NLP internship, Mini GPT, diffusion fine-tuning, and competitive programming.
- Kept research history without implying it is still a current internship; removed the stale year-of-study claim.
- Preserved earlier projects in an accessible native details archive with verified public repository names.
- Rebuilt desktop/mobile navigation with a brand, location indicator, Escape dismissal, and a skip link.
- Added Radix dialogs with keyboard containment, scroll locking, Escape dismissal, and focus restored to the exact opener.
- Replaced placeholder demos with real repository/site links.
- Added meaningful page metadata and a custom favicon.
- Retained Firebase contact delivery, deferred its bundle until submission, removed personal-data console logging, and kept a direct-email fallback.
- Repaired missing lint dependencies and added TypeScript to the production build.

## 3D architecture

`src/components/IntelligenceSculpture.tsx` owns loading and preference changes.
`src/three/sculpture.ts` owns the scene and its cleanup.

Three.js builds the model. GSAP owns scroll rotation on an outer rig. Pointer/keyboard interaction owns rotation on an inner group through a critically damped spring. These layers do not animate the same property. Dragging tracks the pointer directly; release passes velocity to the spring.

The sculpture has no idle animation loop. Rendering pauses offscreen and when the document is hidden. Pixel ratio is capped at 1.5. Observers, DOM listeners, scroll triggers, materials, geometry, render targets, and the renderer are disposed on unmount.

Reduced motion skips the 3D download and uses the inline illustration. WebGL failure/context loss keeps that illustration visible. Reduced transparency and increased contrast receive separate CSS treatments.

## Validation

Automated desktop/mobile browser checks are in `tests/portfolio.spec.ts`.
The configuration is in `playwright.config.ts`. Run build, lint, and tests from the repository root.

Final results: production build and ESLint passed. Nineteen applicable browser checks passed; the mobile-navigation check is intentionally skipped in the desktop project. Widths from 320px through 1920px were checked. Desktop and mobile production-bundle smoke checks returned HTTP 200, rendered exactly one canvas, opened project details, and reported no page errors or horizontal overflow.

Screenshots are saved under `test-results/`. Dependencies were installed using the cache at `D:/Portfolio/.npm-cache` after the system drive ran out of space. This workstation's browser checks used the existing Chromium executable through `PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH`.

The Firebase service’s real delivery and the age/content of the existing resume PDF are outside automated verification.
