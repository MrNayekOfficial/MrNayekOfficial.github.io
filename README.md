# Biswajit Nayek — Portfolio

A single-page portfolio for a full-stack developer and Computer Science student, built as a fast static site. The visual language is a mission-control HUD: a WebGL neural core, scroll-driven navigation, a telemetry-style project log and an interactive skill radar.

**Live site:** https://mrnayekofficial.github.io/
**Résumé:** [`public/resume.pdf`](public/resume.pdf)

![Portfolio preview](public/og-image.jpg)

## What is in here

- **WebGL neural core** — a Three.js scene with orbit rings, cursor parallax, drag-to-rotate and click-to-pulse. It is code-split into its own lazy chunk and skipped entirely on small screens, low-memory devices and `prefers-reduced-motion`.
- **Data-driven content** — every section reads from [`src/data/cosmos.js`](src/data/cosmos.js). Changing a project, link or skill is a one-file edit.
- **Four real case studies** — Matir Sona, Amarargarh High School, Nayek's Kitchen and `termux-proot-manager`, each with source, live link and a screenshot.
- **Live GitHub activity** — public events across three accounts, with a curated snapshot when the unauthenticated API is rate-limited.
- **Accessibility work** — skip link, visible focus rings, 24px+ tap targets, WCAG AA text contrast, reduced-motion paths, non-WebGL fallback and labelled interactive diagrams.
- **Verified links in CI** — `npm run check:links` fails the build if a published URL or local asset stops resolving.

## Stack

React 19 · Vite 8 · Three.js · React Three Fiber · Framer Motion · Lenis · hand-written CSS

Fonts (Inter, Space Grotesk, IBM Plex Mono) are self-hosted through Fontsource — no Google Fonts request at runtime. No backend, no analytics, no tracking. The contact form opens a pre-filled email draft.

## Structure

```text
portfolio/
├─ src/
│  ├─ data/cosmos.js        # single source of truth: profile, accounts, projects, skills, journey
│  ├─ components/           # Hero, Scene, IdentitySystem, Skills, TechRadar, Projects, …
│  ├─ lib/                  # assets, scroll, audio, skill bands
│  ├─ App.jsx               # page assembly, Lenis, active-section tracking
│  └─ index.css             # design tokens, layout, animation, responsive rules
├─ public/                  # résumé, OG image, project screenshots, robots.txt, sitemap.xml
├─ resume/resume.html       # print-ready résumé source (A4)
├─ scripts/check-links.mjs  # CI link + asset checker
├─ scripts/build-resume.mjs # renders resume/resume.html → public/resume.pdf
├─ src/data/cosmos.test.js  # content and asset integrity tests
└─ .github/workflows/deploy.yml
```

## Run locally

```bash
npm ci
npm run dev       # http://localhost:5173
npm run lint
npm run test      # content + asset integrity
npm run build     # static output in dist/
npm run preview
```

Node `^20.19 || >=22.12` is required by Vite 8. The repo pins Node 22 in `.nvmrc` and CI.

### Rebuilding the résumé

`public/resume.pdf` is generated from [`resume/resume.html`](resume/resume.html):

```bash
CHROME_PATH=/path/to/chrome npm run resume
```

`playwright-core` uses an existing Chrome/Chromium instead of downloading one. Keep the content in the HTML and the PDF in sync; the test suite checks that the PDF exists.

## Editing content

Open `src/data/cosmos.js`. The test suite enforces the rules that matter:

- every project links to a repository, not a profile;
- the `account` on a project matches the owner in its GitHub URL;
- every screenshot and the résumé exist in `public/`;
- every nav id matches a rendered section;
- no private contact data is published.

Run `npm run test` after editing.

## Deploy

The included workflow publishes to GitHub Pages on every push to `main`:

1. Push the repository to GitHub.
2. In **Settings → Pages**, set **Source** to **GitHub Actions**.
3. The workflow lints, tests, checks every published link and builds before deploying.

## License

[MIT](LICENSE) — the code is free to learn from. The written content, photographs and résumé are © Biswajit Nayek.
