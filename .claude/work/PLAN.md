# Plan

> Written and owned by the lead agent. Subagents read it; only the lead edits it.

## Goal

Rebuild the portfolio as the "Look A" bento homepage approved by the user
(mockup: https://claude.ai/artifact/8S7RQA9bWjQtps95t5Paj9, artboard "Look A").
A recruiter should learn who Devesh is, what he built, his part in each project and
how to reach him within one screen, then open a case study per project. The
HemoPhysio tile tracks the visitor's own elbow through their camera, in the browser.

Additions approved by the user (2026-12-18):
- **All seven projects.** Featured with live demo tiles (unchanged): HemoPhysio, StockBill, SmartSpray, CyberLabX.
  Added as compact tiles, each with a full case study: PURA AIR, Reserve Juggler, SkillConnect. (`physio` excluded:
  no commits by Devesh.) SmartSpray links to `dhruvsharma06-web/smart_spray_ai`.
- **Photo beside the name** in the intro tile.
- **Updated résumé** generated from the same content files, title "Software & AI/ML Developer", one page,
  replacing `public/devesh-shukla-resume.pdf`.

Branch: `design/bento-homepage`, cut from `design/engineering-mission-control` @ e05f84e
(keeps the bug fixes, the fixed GitHub service and the og image tags).

## Architecture

### Components

```
index.html                      meta, theme colour, og image (lead regenerates og-image.png last)
src/main.jsx                    mounts <App/>, imports styles/base.css
src/App.jsx                     useHashRoute() -> <Home/> | <CaseStudy slug/> | not-found
src/styles/tokens.css           design tokens (below), @fontsource imports
src/styles/base.css             reset, body, focus ring, reduced-motion rule, .visually-hidden
src/content/profile.js          person, links, availability, education, experience
src/content/projects.js         4 projects: tile fields + case study content
src/content/toolkit.js          skill groups
src/lib/router.js               hash router (no dependency)
src/lib/useTicker.js            shared animation clock (reduced motion + offscreen pause)
src/lib/pose/poseMath.js        pure maths: joint angle, demo motion, rep counter
src/lib/pose/poseCamera.js      lazy MediaPipe PoseLandmarker + getUserMedia
src/services/githubService.js   KEEP as is (already fixed)
src/components/Header.jsx|.module.css
src/components/Footer.jsx|.module.css
src/components/Tile.jsx|.module.css          shared tile shell (variants: light, dark, accent)
src/pages/Home.jsx|.module.css                bento grid, places tiles
src/pages/CaseStudy.jsx|.module.css           one project page
src/tiles/IntroTile.jsx, ToolkitTile.jsx, ExperienceTile.jsx, ContactTile.jsx  (+ one tiles.module.css owned with them)
src/tiles/PoseTile.jsx|.module.css            demo motion + camera mode
src/tiles/StockBillTile.jsx, SmartSprayTile.jsx, CyberLabXTile.jsx (+ demos.module.css)
src/tiles/GitHubTile.jsx|.module.css
src/tiles/ProjectTile.jsx|.module.css        compact tile for non-featured projects
public/photo/devesh-480.webp, devesh-960.webp  photo (lead prepares from the user's original)
resume/resume.html.js           renders the résumé HTML from src/content (pure function)
resume/resume.css               print styles, one page (A4)
scripts/build-resume.mjs        writes resume/build/resume.html, prints it to public/devesh-shukla-resume.pdf with headless Edge/Chrome
scripts/copy-mediapipe.mjs      copies tasks-vision wasm into public/mediapipe/wasm (predev/prebuild)
public/mediapipe/pose_landmarker_lite.task   model file, committed (~5.5 MB)
```

Deleted at the end (wave C): `src/features/**`, `src/sections/**`, `src/components/{Badge,Cursor,Icon,Navbar,ProjectCard}.jsx`,
`src/App.css`, `src/index.css`, `src/data/**` (after content is merged), `public/fonts/**` (replaced by @fontsource),
`docs/design/MISSION_CONTROL_DESIGN_SYSTEM.md`.

### Contracts

**Design tokens** (`src/styles/tokens.css`, CSS custom properties on `:root`):
```
--ground #F3F2EE  --tile #FFFFFF  --border #E3E1DA  --ink #131316  --muted #5B5A63
--accent #2B59FF  --accent-ink #1A3FD1  --accent-soft #EEF2FF  --accent-soft-ink #1F3FBF
--dark #121216  --dark-2 #1B1B21  --dark-muted #A9A8B2  --dark-text #F3F2EE  --demo #FF7A3D
--surface-sunk #F7F6F2  --highlight #E4EBFF
--radius-tile 24px  --radius-control 12px  --gap 16px
--font-display 'Space Grotesk Variable', system-ui, sans-serif
--font-body 'Inter Variable', system-ui, sans-serif
--font-mono 'JetBrains Mono', ui-monospace, monospace
--content-max 1320px
```
Grid: 4 columns ≥1041px, 2 columns 661–1040px, 1 column ≤660px. Tile spans on desktop:
row 1–2 Intro (2×2) + Pose (2×2); row 3 StockBill, SmartSpray, CyberLabX, Toolkit;
row 4 "More projects": PURA AIR (2), Reserve Juggler, SkillConnect; row 5 Experience, GitHub, Contact (2).
Intro tile: photo (rounded 20px, 1:1, 120px desktop / 88px phone) to the right of the name; name and photo stay on one
row down to 320px; `alt="Devesh Shukla"`; `width`/`height` set; `srcset` 480w/960w.

**content/profile.js**
```js
export const profile = {
  name, role: 'Software & AI/ML developer', location: 'Mumbai, India', timezone: 'UTC+5:30',
  pitch,            // "I build backend systems, computer-vision pipelines, and the firmware that turns them into action."
  summary,          // 1–2 sentences, from mockup
  availability,     // 'Open to SWE roles & ML/systems internships'
  email,            // existing personal.js value
  phone,            // '<phone, see resume module>', from the current résumé; used ONLY by the résumé, never rendered on the site
  photo: { src: '/photo/devesh-960.webp', srcSet: '/photo/devesh-480.webp 480w, /photo/devesh-960.webp 960w', alt: 'Devesh Shukla' },
  resumeTitle: 'Software & AI/ML Developer',
  links: { github, linkedin, leetcode, resume: '/devesh-shukla-resume.pdf' },
  education: { degree: 'BTech, Information Technology', institution: 'K. J. Somaiya Institute of Technology', year: '2028' },
  experience: [{ role, org, duration: '2 months', summary }],
}
```

**content/projects.js**: `export const projects: Project[]` in display order hemophysio, stockbill, smartspray,
cyberlabx, pura-air, reserve-juggler, skillconnect; `export const getProject(slug): Project | undefined`;
`export const featuredProjects` (first four) and `export const moreProjects` (last three).
```
Project {
  slug: 'hemophysio'|'stockbill'|'smartspray'|'cyberlabx'|'pura-air'|'reserve-juggler'|'skillconnect'
  number: '01'..'07'
  featured: boolean             // true for the first four
  year: string                  // from repo dates, e.g. '2026'
  resumeBullets: string[]       // 2–3 one-line bullets for the résumé (featured 3, others 2), past tense, specific
  title: string                 // 'HemoPhysio', 'StockBill', 'SmartSpray', 'CyberLabX'
  label: string                 // tile eyebrow, e.g. 'FULL-STACK'
  oneLiner: string              // <= 110 chars, the tile sentence from the mockup
  role: string                  // 'Lead author' | 'Co-author: ML and kinematic-feature pipeline' | 'Co-author: vision and ESP32 control'
                                // PURA AIR: 'Co-author: data contract, prediction service and integration'
                                // SkillConnect: 'Team lead (team of 4)'; Reserve Juggler: TODO-CONFIRM (workstream not recorded)
  team: boolean                 // true for hemophysio, smartspray, pura-air, reserve-juggler, skillconnect
  stack: string[]
  repoUrl: string
  status: string                // 'Research prototype' etc.
  result: { headline: string, qualification: string } | null
  caseStudy: {
    problem: string
    built: string
    myPart: string[]            // 2–4 bullets of Devesh's own contribution
    flow: { label: string, detail: string }[]        // 4–6 steps
    decisions: { title: string, problem: string, options: { name: string, verdict: string }[], chosen: string, tradeoff: string }[]
    results: string[]
    caveats: string[]
  }
}
```
Sources for the new projects (read with `gh`, read-only):
- PURA AIR: `gh api repos/deveshshuklaaa/pura-air-platform/readme -H "Accept: application/vnd.github.raw"` and
  `.../contents/docs/CREDITS.md`. Mention the patent application by number only (India 202621141761); its text is private.
  Status from README: `v1.1-integrated`, works end to end on the real unit, not a finished product.
- Reserve Juggler: its README (HackForge 2026, 24-hour hackathon, pipeline, three workstreams).
- SkillConnect: the current résumé text (Java, JSP, Servlets, JDBC, MySQL, Apache Tomcat, MVC, led a team of 4) and
  `gh api repos/deveshshuklaaa/SkillConnect/contents`.
- Current résumé: `public/devesh-shukla-resume.pdf` (internship bullets, skills, contact details).
Rule: no number or claim that is not already in `src/data/**` or the sources above. Where the old data disagrees with itself, write
`TODO-CONFIRM:` in the string and list it in the report (known: "Bidirectional LSTM" vs "LSTM"; the ">95%" k-fold figure).

**content/toolkit.js**: `export const toolkit: { group: string, items: string[] }[]` (Backend, ML & vision, Embedded, Infra; mockup lists).

**lib/router.js**
```js
export function useHashRoute(): { page: 'home' } | { page: 'project', slug: string } | { page: 'notFound' }
export function projectHref(slug: string): string   // '#/work/<slug>'
export const HOME_HREF = '#/'
```
Hashes starting `#/work/<slug>` → project (unknown slug → notFound); `#/` or empty → home; any other hash (`#contact`)
→ home, and the element with that id is scrolled into view. Route changes scroll to top. Listens to `hashchange`.

**lib/useTicker.js**
```js
export function useTicker(ref, { fps = 20, still = 1.2 } = {}): number  // seconds
```
Returns `still` and never schedules frames while `prefers-reduced-motion: reduce` matches (reacts to changes), while
`ref.current` is off screen (IntersectionObserver), or while `document.hidden`. Uses requestAnimationFrame, throttled to fps.

**lib/pose/poseMath.js** (pure, no DOM)
```js
export function jointAngle(a, b, c): number          // degrees at b, 0..180; points {x,y}
export function demoArm(t): { shoulder, elbow, wrist, angle, velocity }   // mockup motion in a 300x250 box, 3 s per rep
export function createRepCounter({ flexed = 70, extended = 150 } = {}): { update(angle): number, reset(): void }  // hysteresis, returns rep count
export function smooth(prev, next, alpha = 0.35): number
```

**lib/pose/poseCamera.js**
```js
export async function startPoseCamera(video: HTMLVideoElement, onFrame: (f: PoseFrame) => void): Promise<{ stop(): void }>
PoseFrame { shoulder, elbow, wrist: {x,y} in video pixels, angle: number, side: 'left'|'right', confidence: number }
```
Dynamic `import('@mediapipe/tasks-vision')` (separate chunk). WASM from `${import.meta.env.BASE_URL}mediapipe/wasm`,
model `${import.meta.env.BASE_URL}mediapipe/pose_landmarker_lite.task`, VIDEO mode, 1 pose. Arm = side with higher mean
visibility of landmarks 11/13/15 (left) or 12/14/16 (right). Rejects with `Error` whose `.code` is `'denied'`,
`'unsupported'` or `'load-failed'`. `stop()` stops tracks and the loop. No network request other than those two files.

**resume/resume.html.js**: `export function renderResume({ profile, projects, toolkit }): string` → a full HTML
document (links `resume.css`), single column, real text (ATS-readable), sections in order: header (name, resumeTitle,
location, phone, email, LinkedIn/GitHub/LeetCode links), summary, education, technical skills (from toolkit + languages),
experience, projects (all seven: title, stack, year, role, resumeBullets, repo link), additional (LeetCode).
**scripts/build-resume.mjs**: `npm run resume` → writes `resume/build/resume.html` (gitignored) and prints it to
`public/devesh-shukla-resume.pdf` via the first browser found (Edge, Chrome, Chromium; `--headless=new --print-to-pdf
--no-pdf-header-footer`). Fails loudly if none found or if the PDF has more than one page.

**Component props**: every tile is a default export with no required props, except
`ProjectTile` takes `{ project, wide = false }`, and
`PoseTile`, `StockBillTile`, `SmartSprayTile`, `CyberLabXTile` take `{ project }` (a `Project`) and link to
`projectHref(project.slug)`. `CaseStudy` takes `{ slug }`. `Tile` takes `{ variant: 'light'|'dark'|'accent', className, as = 'section', id, children }`.

### Decisions & risks
- **Hash routing, no router dependency.** GitHub Pages has no SPA fallback; `#/work/x` needs no 404 trick.
- **CSS Modules** replace the 4,520-line global App.css; scoping prevents the `.stat-unit` clash we just fixed.
- **Self-hosted model and wasm.** "Nothing leaves your device" stays literally true and no third-party CDN can break
  the demo. Cost: ~5.5 MB model committed, ~10 MB wasm copied at build (not committed; `public/mediapipe/wasm/` gitignored).
- **Camera only on click**, never on load. Clear states: idle, loading, live, denied, unsupported, failed. Demo motion is
  the fallback in every non-live state. The video is shown mirrored; no frames are stored.
- **New dependencies (user approval needed):** `@mediapipe/tasks-vision` (runtime, lazy chunk, Apache-2.0),
  `@fontsource-variable/inter`, `@fontsource-variable/space-grotesk`, `@fontsource/jetbrains-mono` (self-hosted fonts),
  `vitest` (dev only, no test setup exists today).
- **Budget:** initial JS ≤ 90 KB gzip (MediaPipe chunk excluded and loaded only after the click).
- **Risk: content accuracy.** Agents must not invent numbers; TODO-CONFIRM items go to the user.
- **Résumé from the same content.** One source of truth; the PDF is committed (CI does not build it), regenerated
  with `npm run resume` whenever content changes. The phone number lives in content but only the résumé prints it.
- **Photo** served as WebP at two sizes (lead converts the user's original with Pillow; EXIF stripped). Until it
  arrives, the intro tile shows an initials block of the same size, so the layout never shifts.
- **Risk: old code removal is large.** Done in one chore task after the new app renders, so lint never references deleted files.

## Tasks

### Wave A — contracts in code (parallel)

```yaml
id: A1
title: Consolidate content into src/content
agent: core-logic
wave: A
after: []
owns: [src/content/profile.js, src/content/projects.js, src/content/toolkit.js]
reads: [src/data/personal.js, src/data/education.js, src/data/projects.js, src/data/decisions.js, src/data/architectureData.js, src/data/skills.js, src/services/githubService.js, public/devesh-shukla-resume.pdf, the gh sources listed under Contracts, .claude/work/PLAN.md#contracts]
contract: content/profile.js, content/projects.js, content/toolkit.js exactly as in PLAN.md Contracts
acceptance:
  - Shapes match the contract; every Project has all fields; 2-6 flow steps; >=1 decision each
  - Roles: CyberLabX and StockBill 'Lead author'; HemoPhysio and SmartSpray co-author roles as in contract, team true
  - Every number and claim traces to src/data/** or the mockup copy; disagreements marked TODO-CONFIRM and listed in the report
  - Plain, specific wording: no "high-integrity", "enterprise", "mission", "architecting"
  - No imports from src/data (content is copied, so src/data can be deleted later)
  - All seven projects present; résumé bullets 2–3 per project, each <= 110 characters, past tense
  - profile.phone present but documented as résumé-only
verify: npm run lint
```

```yaml
id: A2
title: Hash router and animation ticker
agent: core-logic
wave: A
after: []
owns: [src/lib/router.js, src/lib/useTicker.js]
reads: [.claude/work/PLAN.md#contracts]
contract: lib/router.js and lib/useTicker.js as in PLAN.md Contracts
acceptance:
  - useHashRoute handles '', '#/', '#/work/stockbill', '#/work/nope' (notFound), '#contact' (home + scroll to #contact)
  - Route change to a new page scrolls to top; no scroll on first load with an empty hash
  - useTicker returns the still value and schedules nothing under reduced motion, offscreen, or hidden tab; resumes when they clear
  - No new dependencies
verify: npm run lint
```

```yaml
id: A3
title: Pose maths (pure)
agent: core-logic
wave: A
after: []
owns: [src/lib/pose/poseMath.js]
reads: [.claude/work/PLAN.md#contracts, "mockup renderVals() maths: shoulder (150,70), upper arm 70px at 100deg, forearm 62px, theta = 105 + 65cos(2*pi*t/3)"]
contract: lib/pose/poseMath.js as in PLAN.md Contracts
acceptance:
  - jointAngle((1,0),(0,0),(0,1)) = 90; straight line = 180; result always within 0..180
  - demoArm(t) reproduces the mockup motion (angle 40..170, 3 s period)
  - createRepCounter counts one rep per extended->flexed->extended cycle and ignores jitter between thresholds
  - No DOM or browser APIs
verify: npm run lint
```

```yaml
id: A4
title: Design tokens, base styles, Tile shell
agent: frontend-dev
wave: A
after: []
owns: [src/styles/tokens.css, src/styles/base.css, src/components/Tile.jsx, src/components/Tile.module.css]
reads: [.claude/work/PLAN.md#contracts, mockup Look A]
contract: tokens and Tile props as in PLAN.md Contracts
acceptance:
  - All tokens defined; fonts imported from the three @fontsource packages
  - base.css: visible :focus-visible ring, prefers-reduced-motion rule ending CSS animations, .visually-hidden
  - Tile variants light/dark/accent match the mockup (radius 24, padding, colours); text contrast >= 4.5:1
verify: npm run lint
notes: Lead installs dependencies and creates the branch before wave A starts.
```

### Wave B — UI against the contracts (parallel; after A)

```yaml
id: B1
title: App shell, header, footer, home grid
agent: frontend-dev
wave: B
after: [A1, A2, A4]
owns: [src/App.jsx, src/main.jsx, src/components/Header.jsx, src/components/Header.module.css, src/components/Footer.jsx, src/components/Footer.module.css, src/pages/Home.jsx, src/pages/Home.module.css]
reads: [src/content/*, src/lib/router.js, src/components/Tile.jsx, .claude/work/PLAN.md#contracts]
acceptance:
  - App renders Home, CaseStudy (src/pages/CaseStudy.jsx from B5) or a not-found view with a link home
  - Grid spans and breakpoints exactly as in Contracts; no horizontal scroll at 320, 375, 768, 1440
  - Header: wordmark, Work, About, Résumé, Get in touch; wraps on small screens without hiding links
  - Imports tiles from src/tiles/* by the names in Components; main.jsx imports styles/tokens.css and base.css only
verify: npm run lint   # the build needs B2-B5's files; the lead runs it after the wave

```

```yaml
id: B2
title: Static tiles (intro, toolkit, experience, contact)
agent: frontend-dev
wave: B
after: [A1, A4]
owns: [src/tiles/IntroTile.jsx, src/tiles/ToolkitTile.jsx, src/tiles/ExperienceTile.jsx, src/tiles/ContactTile.jsx, src/tiles/tiles.module.css]
reads: [src/content/profile.js, src/content/toolkit.js, src/components/Tile.jsx, mockup Look A]
acceptance:
  - Copy and layout match the mockup; all data from src/content (no hard-coded facts)
  - Intro: photo beside the name per the Grid contract, with an initials fallback of identical size when the file is missing
  - Real <a href> links (resume, GitHub, LinkedIn, LeetCode, mailto) with rel="noreferrer" on external ones
  - Long email wraps at 320px
verify: npm run lint
```

```yaml
id: B3
title: Pose tile with live camera mode
agent: frontend-dev
wave: B
after: [A2, A3, A4]
owns: [src/tiles/PoseTile.jsx, src/tiles/PoseTile.module.css, src/lib/pose/poseCamera.js, scripts/copy-mediapipe.mjs]
reads: [src/lib/pose/poseMath.js, src/lib/useTicker.js, src/content/projects.js (hemophysio), .claude/work/PLAN.md#contracts]
acceptance:
  - Demo mode matches the mockup (skeleton, arc, angle, velocity, rep, 3 s sparkline) driven by useTicker + demoArm
  - "Try it with your camera" lazy-loads poseCamera; MediaPipe is a separate chunk absent from the initial bundle
  - Live mode overlays the arm on a mirrored <video>, shows angle and reps from createRepCounter, has a Stop button
  - States idle/loading/live/denied/unsupported/failed each show a short, plain message; falls back to demo motion
  - Caption states video stays on the device; camera stops on Stop, route change and unmount
  - copy-mediapipe.mjs copies node_modules/@mediapipe/tasks-vision/wasm to public/mediapipe/wasm; wired as predev and prebuild
verify: npm run lint && npm run build
```

```yaml
id: B4
title: Animated project tiles and GitHub tile
agent: frontend-dev
wave: B
after: [A1, A2, A4]
owns: [src/tiles/StockBillTile.jsx, src/tiles/SmartSprayTile.jsx, src/tiles/CyberLabXTile.jsx, src/tiles/demos.module.css, src/tiles/GitHubTile.jsx, src/tiles/GitHubTile.module.css, src/services/githubService.js]
reads: [src/content/projects.js, src/lib/useTicker.js, src/services/githubService.js, mockup Look A]
acceptance:
  - Mini demos match the mockup maths (stock decrements every 2.2 s, detection box over weeds, lifecycle every 1.2 s)
  - SmartSpray AUTO/ASSISTED/MANUAL are real buttons with aria-pressed and change the status line
  - Each tile shows role and links to projectHref(slug)
  - GitHub tile shows live stars, forks and last push only when live; otherwise "Live stats unavailable"; team repos marked "(team)"
  - githubService REPOSITORIES adds deveshshuklaaa/pura-air-platform, deveshshuklaaa/reserve-juggler, deveshshuklaaa/SkillConnect (contract unchanged)
verify: npm run lint
```

```yaml
id: B5
title: Case study page
agent: frontend-dev
wave: B
after: [A1, A2, A4]
owns: [src/pages/CaseStudy.jsx, src/pages/CaseStudy.module.css]
reads: [src/content/projects.js, src/lib/router.js, src/components/Tile.jsx]
acceptance:
  - Sections: title + role + status, problem, what was built, my part, flow (numbered steps), decisions, results with qualification, caveats, stack, repo link, back to home
  - Uses tokens and Look A styling; readable line length (<= 72ch); works at 320px
  - document.title set per project; unknown slug never reaches this page (router handles it)
verify: npm run lint
```

```yaml
id: B6
title: Tests for pure logic and content
agent: test-writer
wave: B
after: [A1, A2, A3]
owns: [vitest.config.js, src/lib/pose/poseMath.test.js, src/lib/router.test.js, src/content/projects.test.js, src/services/githubService.test.js]
reads: [.claude/work/PLAN.md#contracts, the files under test]
acceptance:
  - poseMath: angle cases, demoArm range and period, rep counter hysteresis
  - router: parse cases from A2 acceptance (test the pure parser if exported, else via hashchange in jsdom-free way)
  - projects: every project satisfies the contract shape; slugs unique; no 'TODO-CONFIRM' left (test marked .todo until the user answers)
  - githubService: live, partial and offline sources with mocked fetch; offline records carry null stats
verify: npx vitest run
```

```yaml
id: B7
title: Compact project tiles ("More projects")
agent: frontend-dev
wave: B
after: [A1, A2, A4]
owns: [src/tiles/ProjectTile.jsx, src/tiles/ProjectTile.module.css]
reads: [src/content/projects.js, src/lib/router.js, src/components/Tile.jsx, mockup Look A tile style]
acceptance:
  - Shows number, label, title, oneLiner, role, stack (max 4 + count), year, "Case study →" to projectHref(slug), repo link
  - wide=true (PURA AIR) adds the result/status line and a short caveat; no animation
  - Matches Look A light tile styling; works at 320px
verify: npm run lint
```

```yaml
id: B8
title: Résumé generated from content
agent: frontend-dev
wave: B
after: [A1]
owns: [resume/resume.html.js, resume/resume.css, scripts/build-resume.mjs]
reads: [src/content/*, public/devesh-shukla-resume.pdf (current layout and wording), .claude/work/PLAN.md#contracts]
acceptance:
  - Contract sections in order; title 'Software & AI/ML Developer'; all seven projects with role and repo link
  - Exactly one A4 page; body text >= 9.5pt; links clickable in the PDF; text selectable (no images of text)
  - Plain, consistent wording with the site; no claim absent from src/content
  - `npm run resume` script added to package.json (lead merges the package.json line if another task owns it)
verify: npm run resume && echo "open public/devesh-shukla-resume.pdf"
notes: package.json is owned by the lead in this wave; report the exact script line instead of editing it.
```

### Wave C — remove the old site (after B)

```yaml
id: C1
title: Delete Mission Control code and assets
agent: chore
wave: C
after: [B1, B2, B3, B4, B5, B7, B8]
owns: [src/features/**, src/sections/**, src/components/Badge.jsx, src/components/Cursor.jsx, src/components/Icon.jsx, src/components/Navbar.jsx, src/components/ProjectCard.jsx, src/App.css, src/index.css, src/data/**, public/fonts/**, docs/design/MISSION_CONTROL_DESIGN_SYSTEM.md, .gitignore]
acceptance:
  - Files deleted with git rm; nothing else imports them (grep proves it)
  - .gitignore gains public/mediapipe/wasm/ and resume/build/
verify: npm run lint && npm run build && npx vitest run
```

### Wave D — verify gate (parallel)
- D1 `test-runner`: `npm run lint && npx vitest run && npm run build`, report bundle sizes (initial JS gzip, MediaPipe chunk).
- D2 `code-reviewer`: diff vs `e05f84e` against this PLAN's contracts and acceptance criteria.
- D3 `security-auditor`: camera permission flow, getUserMedia lifecycle, external links, new dependencies, no third-party requests.
- D4 `frontend-tester`: 320/375/768/1440 widths (no horizontal scroll), loads at top, hash routes and back button, keyboard
  order and focus, reduced motion stops all animation, contrast, camera denied path, zero console errors.

### Wave E — finish
- E1 `docs-writer`: README rewritten for the new site (what it is, run, build, deploy, content files).
- E2 lead: regenerate `public/og-image.png` in Look A style (with the photo); update `index.html` theme-color and description.
- E4 lead: convert the user's photo to `public/photo/devesh-480.webp` and `devesh-960.webp` (square crop, EXIF stripped);
  run `npm run resume` and check the PDF is one page.
- E3 `test-runner`: final full pass.

## Open questions for the user (content; non-blocking)
1. HemoPhysio model: plain LSTM or bidirectional LSTM? (decisions.js says bidirectional, everything else says LSTM.)
2. The ">95%" accuracy for random k-fold in decisions.js and assistantKnowledge.js: a measured result, or illustrative? If illustrative it will be dropped.
3. Reserve Juggler: which workstream was yours (A simulation + forecasting, B database + treasury/risk engine, C frontend + integration)?
4. The photo file (blocking only E4; the site ships with an initials fallback until then).

## Status
| id | agent | wave | status | notes |
|----|-------|------|--------|-------|
| A1 | core-logic | A | done | lead: TODO-CONFIRM moved to comments, unsourced SkillConnect text removed, toolkit extended |
| A2 | core-logic | A | done | lint clean; parseHash tests need knownSlugs; ref null at mount = treated visible |
| A3 | core-logic | A | done | lead verified edge cases (180/0/zero-length, 3 s period, 40..170 range) |
| A4 | frontend-dev | A | done | tokens exact; contrast all >= 5.28 |
| B1 | frontend-dev | B | done | lead integrated |
| B2 | frontend-dev | B | done | lead integrated |
| B3 | frontend-dev | B | done | lazy chunk confirmed; model file pending user OK |
| B4 | frontend-dev | B | done | lead integrated |
| B5 | frontend-dev | B | done | lead integrated |
| B6 | test-writer | B | done | lead integrated |
| B7 | frontend-dev | B | done | lint ok; browser check in gate |
| B8 | frontend-dev | B | done | lead integrated |
| C1 | chore | C | done | lead did it: git rm old site + assistantService; gitignore updated |
| D1-D4 | verify gate | D | done (findings -> F1-F5) | D1+D4 lead done (lint, 66 tests, build; browser 320/375/1024/1133, routing, back, camera-fail path); D2 + D3 running |
| E1-E3 | finish | E | pending | |

## Fix round 1 (from D2 review + D3 audit)
| Task | Agent | Owns | Finding |
|---|---|---|---|
| F1 ✅ | core-logic | vite.config.js, scripts/check-dist.mjs | MediaPipe telemetry to odml.pa.googleapis.com (verified in bundle); build-only CSP; dist allowlist check |
| F2 ✅ | frontend-dev | poseCamera.js, PoseTile.* | AbortSignal through startPoseCamera; stop() only clears own stream; no stop on anchor hashes; stop on hidden tab / track ended |
| F3 ✅ | frontend-dev | profile.js, projects.test.js, resume/*, build-resume.mjs | phone out of bundle (resume/contact.js); internship bullets + city into content; print to resume/build then copy on success |
| F4 ✅ | frontend-dev | App, Home, CaseStudy, ExperienceTile, tiles.css, SmartSpray, demos.css, base.css | skip link, one main per route, focus h1 on route change, heading outline, SmartSpray mode status |
| F5 ✅ | frontend-dev | GitHubTile.*, githubService(.test).js | links new tab; single offline note; drop dead fields; cache partial 5 min |
Lead did: dead font preloads removed, eslint covers .mjs + node globals, useTicker 4 ms slack, `Claude outputs/` gitignored, phone redacted from PLAN.md, case-study <main>.

## Round 2 (user feedback 2026-12-18)
Findings: (1) project row + toolkit grow/shrink 471↔490 px every few s because SmartSpray's status text wraps 1↔2 lines; everything below jumps. (2) Toolkit sits in the project row. (3) Only HemoPhysio has a real demo; the other tiles loop an illustration. (4) Content must be re-checked against every repo; add live demo links (+ StockBill demo login).

Decisions
- No auto-looping motion in project tiles. StockBill, SmartSpray, CyberLabX become click-driven demos of each project's core idea; they animate only after a click and stop. Every dynamic text area reserves its final size (no layout shift; CLS 0).
- Pose demo keeps its motion (hero) but gets a Pause/Play button (WCAG 2.2.2).
- Grid becomes 12 columns ≥1041px: Intro 6 | Pose 6 · StockBill 4 | SmartSpray 4 | CyberLabX 4 · MORE PROJECTS: PURA 6 | RJ 3 | SC 3 · Experience 4 | Toolkit 4 | GitHub 4 · Contact 12 (horizontal). 661–1040px: 6 columns (Intro 6, Pose 6, featured 3+3 then 6, PURA 6, RJ 3, SC 3, Experience 3, Toolkit 3, GitHub 6, Contact 6). ≤660px: 1 column.
- Contract additions on Project: `demoUrl: string|null`, `demoLogin: {username,password,note}|null`. Shared `src/components/DemoLink.jsx` ({project, tone}) renders "Live demo ↗" + login; renders nothing when demoUrl is null. Used by every project tile, the case-study facts row and the résumé (URL only, never the login).
- check-dist allowlist must include demoUrl hosts (read from src/content/projects.js).
