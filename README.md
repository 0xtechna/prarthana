# Prarthana

A Telugu-first, mobile-first **daily prayer companion** for calm home devotion.

Built around a Telugu household rhythm, with traditional text in **Telugu script**, approachable Roman transliteration, and clear original English meanings. Large type, restrained motion, and a guided seven-step morning sequence make it comfortable for parents and everyday use.

## Features

- **76-prayer sacred library** — Ganesha, Venkateswara, Shiva, Durga, Lakshmi, Hanuman, Rama, Krishna, Saraswati, Subrahmanya, Narasimha, Ayyappa, Navagraha, Surya, Sai, Raghavendra, Dattatreya, Satyanarayana, Padmavati, Tulasi, and daily home rituals
- **Telugu + Roman reading** — switch script inside supported traditional prayers and enlarge the text for comfortable reading
- **Guided or full recitation** — focus on one verse at a time or read the complete prayer with meaning and source notes
- **Resumable morning practice** — 7 familiar daily prayers with a saved place if you pause
- **Deity-led discovery** — weekday suggestions, popular prayers, search, intention filters, recent prayers, and saved prayers
- **Private practice journey** — favorites, recitations, streaks, and recent activity remain on the device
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

Visual language uses warm plum, temple gold, deity-specific accents, and lightweight sacred motifs. Interactions are designed for one-handed mobile use, 44–48px touch targets, safe areas, reduced-motion preferences, and long-form prayer reading.

## Content note

Traditional wording and pronunciation can vary by family, region, and lineage. Source traditions are identified in the app, while the short English meanings are original paraphrases written for Prarthana. Longer works, modern devotional songs, and audio should be added only after edition, rights, and pronunciation review.
