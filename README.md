# Hang Myself

A pull-up bar timer and record tracker for building **deadhang** strength progressively.

## What it does

- **Hang timer** — 3-second ready countdown, then a live hang clock. Tap **Drop & log** when you come off the bar.
- **Progressive path** — milestone ladder from 10s → 3:00. Hit your current goal 3 times to unlock the next rung.
- **Grip tracking** — overhand, underhand, mixed, or neutral.
- **Personal log** — history, personal bests, goal hits, streak, and total hang time — saved in your browser (`localStorage`).

## Run locally

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## Stack

Vite · React 19 · TypeScript — no backend required.
