# Biswajit Nayek — Neural Portfolio

A custom space-tech portfolio: a WebGL "neural core", scroll-driven motion, an interactive three-orbit identity system and real GitHub projects — built as a static site for GitHub Pages.

![stack](https://img.shields.io/badge/React-19-61dafb) ![three](https://img.shields.io/badge/Three.js-r187-050505) ![motion](https://img.shields.io/badge/Framer_Motion-14-0055ff) ![vite](https://img.shields.io/badge/Vite-8-646cff)

## What makes it different

- **Neural Core** — a custom Three.js humanoid AI head with orbiting rings, cursor parallax, scroll response, rising data streams, drag-to-rotate and click-to-pulse, code-split into its own lazy chunk.
- **Three Orbits, One Mind** — an interactive SVG orbital map explaining why `MrNayekOfficial`, `TheAdminOne` and `TheFriendOfficial` exist. Click a node or tab; GitHub stats sync live when available.
- **Interactive Skill Radar** — hover, tap or focus a node to inspect a capability; distance from the centre reflects depth of practice.
- **Build Protocol** — a three-phase narrative (Observe → Architect → Ship) with animated spine and phase chips.
- **Live Signal Feed** — a terminal-style window into public GitHub events across all three accounts, with orbit filters, pulse bars and a cached snapshot when the API is rate-limited.
- **HUD visual language** — telemetry panels, scanlines, noise, corner brackets, terminal contact form, custom cursor and magnetic buttons.
- **Motion system** — preloader, kinetic hero typewriter, scroll progress, reveal animations, animated counters/rings, 3D tilt project cards, journey timeline and Lenis smooth scrolling.
- **Responsive from phone to TV** — fluid type, tablet/landscape layouts, ultrawide display rules and safe, readable tap targets.
- **Accessible fallbacks** — reduced-motion mode and non-WebGL CSS visual fallback.
- **Static** — no backend; the contact form opens the visitor's email app with a pre-filled message.

## Project structure

```text
portfolio/
  src/
    data/cosmos.js          # ALL content: profile, orbits, projects, skills, protocol, signal, journey
    lib/scroll.js           # smooth section navigation
    components/             # Hero, Scene, IdentitySystem, Skills, TechRadar, BuildProtocol, SignalFeed, etc.
    App.jsx                 # page assembly + Lenis + active section tracking
    index.css               # space-tech design system, animations, responsive rules
  .github/workflows/deploy.yml
  index.html
  vite.config.js            # base: './' so it works on any Pages URL
```

## Edit your info

Open **`src/data/cosmos.js`**. Every section reads from this one file: profile, three GitHub identities, projects, skills, certifications and journey entries. GitHub counts sync from the public API at runtime; if the API is unavailable, the curated snapshot remains visible.

## Run locally

```bash
npm install
npm run dev      # http://localhost:5173
npm run lint
npm run build    # outputs static site to dist/
npm run preview
```

## Deploy to GitHub Pages

1. Create a public repo, e.g. `MrNayekOfficial.github.io` (username site) or `portfolio` (project site).
2. Push this folder to `main`.
3. In repo **Settings → Pages → Build and deployment**, choose **Source: GitHub Actions**.
4. `.github/workflows/deploy.yml` builds and publishes automatically on every push.

The site then lives at `https://MrNayekOfficial.github.io/` (or `/portfolio` for a project repo).
