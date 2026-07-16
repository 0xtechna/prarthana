# Prarthana

A calm, mobile-first **morning prayer companion** for daily devotion after a shower.

Built for a Telugu / Kannada household rhythm, with traditional mantras in clear roman script and **full English meanings**. Large type, gentle motion, and a guided 7-step morning sequence.

## Features

- **Morning practice** — 7 strong daily prayers (hands prayer → Ganesha → Gayatri → Surya → Mrityunjaya → Venkateswara → peace for all)
- **Line-by-line recite mode** — large, focused text with optional meaning
- **Sacred library** — 30+ prayers (protection, healing, devotion, evening, gratitude)
- **Favorites, streaks & journey** — progress saved on the device
- **Installable PWA** — Add to Home Screen on iPhone or Android for an app-like experience

## Run locally

```bash
cd prarthana
npm install
npm run dev
```

Open the URL shown in the terminal (usually `http://localhost:5173`) on your phone (same Wi‑Fi) or use Chrome DevTools device mode.

## Live site

**https://0xtechna.github.io/prarthana/**

Pushes to `main` auto-deploy via GitHub Pages.

## Build for production

```bash
npm run build
npm run preview
```

For a GitHub Pages build locally:

```bash
GITHUB_PAGES=true npm run build
```

## Install on dad’s phone

1. Open **https://0xtechna.github.io/prarthana/** in **Safari** (iPhone) or **Chrome** (Android)
2. Share → **Add to Home Screen** (or Chrome menu → Install app)
3. Launch from the home screen icon for a full-screen, app-like experience

## Design notes

Visual language draws inspiration from the Divine app’s sacred palette (warm plum, temple gold, soft glass cards) while staying simple enough for daily use by parents — big buttons, readable serif for mantras, minimal clutter.
