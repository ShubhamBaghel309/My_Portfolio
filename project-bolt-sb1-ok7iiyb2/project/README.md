# Shubham Baghel — Portfolio

A React/TypeScript portfolio built around practical AI engineering, research, and product work.

## Run locally

From the repository root:

```powershell
npm run setup
npm run dev
```

The application lives in `project-bolt-sb1-ok7iiyb2/project`. Root scripts forward to that directory.
Use Node.js 20 or newer.

## Checks

```powershell
npm run build
npm run lint
npm test
```

Playwright requires a Chromium installation. If needed, run `npx playwright install chromium` from the application directory. Tests use a local Vite server and cover desktop/mobile layouts, dialogs, navigation, reduced motion, WebGL fallback, client-side form validation, and the resume asset. Tests do not submit real contact messages.

Set `PLAYWRIGHT_BROWSERS_PATH` to a directory on D: before installing browsers if C: is short on space. An existing Chromium installation can also be selected with `PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH`.

## Design

Warm ivory, dark ink, restrained blue, system typography, and a translucent sticky navigation.
A small Three.js sculpture supports pointer dragging and keyboard rotation, with critically damped settling and GSAP scroll orchestration. The 3D module loads separately, stops rendering when idle or offscreen, and uses a static illustration when reduced motion is enabled or WebGL is unavailable.

Project details use Radix Dialog for focus trapping, Escape dismissal, scroll locking, and focus restoration. Earlier projects remain in an expandable archive.

## Content

The profile, featured projects, and links are centralized in `src/data/portfolio.ts` inside the application directory.
Recent work and achievements come from [Shubham’s public GitHub README](https://github.com/ShubhamBaghel309/ShubhamBaghel309/blob/main/README.md), retrieved on 6 October 2026. Research history and certifications were retained from the original portfolio.

Prognova is described as a product in development; roadmap features remain explicitly planned.
Metrics are labeled as reported evaluation results. The recognition photo is sourced from the profile repository.

The existing resume PDF remains at `public/images/projects/resume.pdf`.

## Contact and deployment

The contact form retains the existing Firebase/Firestore integration, loaded only when a valid form is submitted.
Email and LinkedIn are available as direct contact paths. Contact data is not logged to the console.

Deploy the application directory to Vercel using its existing `vercel.json`.
The canonical social image URL in `index.html` assumes `shubham-baghel-portfolio.vercel.app`; update it if using another domain.
