# deveshshukla.dev

Personal portfolio of Devesh Shukla: a bento-grid homepage and one case-study page per project.

Live site: [https://deveshshukla.dev](https://deveshshukla.dev)

## What's on the site

- **Bento home grid.** Intro, live pose demo, featured project tiles, toolkit, experience, GitHub and contact, on one screen.
- **Live pose demo (HemoPhysio tile).** Plays a demo arm motion by default. "Try it with your camera" starts the camera on click only. Pose tracking runs in the browser; video stays on the device. MediaPipe is self-hosted.
- **Animated project tiles.** Small simulations for StockBill, SmartSpray and CyberLabX. They run in the page and do not call a backend.
- **More projects.** PURA AIR, Reserve Juggler and SkillConnect as compact tiles.
- **Case studies.** One page per project at `#/work/<slug>`: problem, what was built, my part, flow, decisions, results and caveats.
- **Live GitHub tile.** Stars, forks and last push for the listed repositories, fetched from `api.github.com`. Falls back to a plain note when offline.
- **Résumé.** `public/devesh-shukla-resume.pdf`, generated from the same content.

## Stack

- React 19, Vite 8, plain JavaScript (no TypeScript)
- CSS Modules, with design tokens in `src/styles/tokens.css`
- Fonts self-hosted through `@fontsource` (Inter, Space Grotesk, JetBrains Mono)
- `@mediapipe/tasks-vision` for pose tracking (loaded only after the camera click)
- vitest for tests

There is no router library and no UI library. Routing is a small hash router in `src/lib/router.js`.

## Project layout

```
src/content/   Site and résumé content: profile, projects, toolkit (single source of truth)
src/lib/       Hash router, animation ticker, pose maths and camera (src/lib/pose/)
src/components/ Shared shell: Header, Footer, Tile
src/pages/     Home (bento grid) and CaseStudy
src/tiles/     One component per tile (intro, pose, project demos, GitHub, contact, ...)
src/services/  githubService.js: live GitHub stats with cache and offline fallback
src/styles/    tokens.css (design tokens) and base.css (reset, focus, reduced motion)
resume/        Résumé renderer (resume.html.js), print CSS, and contact.js (phone, see below)
scripts/       build-resume.mjs, copy-mediapipe.mjs, check-dist.mjs
public/        Static files: résumé PDF, og image, favicon, MediaPipe wasm and model
```

Content lives in `src/content`. The résumé reads the same files, so a change there updates both the site and the PDF after `npm run resume`.

## Commands

```bash
npm install         # install dependencies
npm run dev         # dev server; runs predev first
npm test            # vitest run
npm run lint        # eslint .
npm run build       # production build into dist/; prebuild and postbuild run around it
npm run preview     # serve dist/ locally
npm run resume      # regenerate the résumé PDF (needs a browser, see below)
```

- `predev` and `prebuild` run `scripts/copy-mediapipe.mjs`, which copies the MediaPipe wasm from `node_modules` into `public/mediapipe/wasm/`. That folder is gitignored.
- `postbuild` runs `scripts/check-dist.mjs` and fails the build if `dist/` contains an unexpected host, a Google API reference, or the phone number.
- `npm run resume` renders `resume/build/resume.html` (gitignored) and prints it with headless Edge or Chrome. It needs Edge or Chrome installed, or the path in `RESUME_BROWSER`, for example `RESUME_BROWSER="C:\Path\to\chrome.exe" npm run resume`. It copies the PDF to `public/devesh-shukla-resume.pdf` only if the result is exactly one page. Otherwise the public PDF is left unchanged and the command exits with an error.

## Editing content

Projects are defined in `src/content/projects.js`. Each entry follows the `Project` typedef at the top of that file: `slug`, `number`, `featured`, `year`, `resumeBullets`, `title`, `label`, `oneLiner`, `role`, `team`, `stack`, `repoUrl`, `status`, `result` and a `caseStudy` object.

To add a project:

1. Add the slug to the `Project` typedef union and append an entry to `projects`.
2. For a compact tile, set `featured: false`. `Home` renders every non-featured project in the "More projects" row automatically.
3. For a large tile with a live demo, `featured: true` is not enough: `Home.jsx` places the four featured tiles by slug and each has its own component in `src/tiles/`.
4. Run `npm test` (`projects.test.js` checks the shape), then `npm run resume` to refresh the PDF.

Use `TODO-CONFIRM:` in a string for anything that still needs an answer. The projects test file has a pending check for that marker.

The phone number lives in `resume/contact.js`, not in the site content. Only the résumé imports it, so it never reaches the site bundle. Keep it there.

## Privacy and security

- The camera starts only when the visitor clicks "Try it with your camera". Video is processed on the device. No frames are stored or sent.
- MediaPipe ships a usage logger that posts to a Google endpoint. `vite.config.js` rewrites that URL at build time to an unfetchable address, so the logger fails and stops.
- In production builds, `vite.config.js` injects a Content-Security-Policy meta tag. It limits scripts to the site (plus WebAssembly), and network requests to the site and `https://api.github.com`. Dev builds skip it.
- `scripts/check-dist.mjs` fails the build on Google API references, the phone number, or any `https://` host outside its allowlist.

## Pose model

Live tracking needs `public/mediapipe/pose_landmarker_lite.task`. It is committed (about 5.8 MB, from Google's MediaPipe model storage, `pose_landmarker_lite/float16/latest`). If it is missing, the camera tile shows "Live tracking couldn't start, so you're seeing the demo motion instead." The demo motion keeps running. The wasm files are copied automatically by `predev` and `prebuild`.

## Deploy

`.github/workflows/deploy.yml` runs on every push to `main` (and on manual dispatch). It runs `npm ci`, `npm run build`, and publishes `dist/` to GitHub Pages. `.github/workflows/preview.yml` also exists; it is not described here.

There is no `public/CNAME` in the repository, and the deploy workflow does not write one. The custom domain is therefore set in the GitHub Pages settings, not in the code.
