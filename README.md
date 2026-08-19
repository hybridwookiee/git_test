# Clubcast

Live radio for sporting clubs. Presenters call the game from a phone; members lock onto the club frequency from anywhere.

Clubcast is a phone-first web app: each club gets a station, a four-digit studio PIN, sideline chat, and a one-to-many audio relay so a single host can broadcast to the whole membership.

## What it does

- **Stations** — Create a club radio with sport, hometown, colours, and a station name on the FM dial.
- **Studio** — Unlock with the host PIN, take the mic, go live, mute, and push scoreline notes to listeners.
- **Listen** — Members tap Tune in, hear the call with a live meter, and talk back in sideline chat.
- **Demo clubs** — Four stations ship with the app so you can try a show immediately.

## Demo studio PINs

| Station | Club | PIN |
| --- | --- | --- |
| Magpie Radio | Northbridge Magpies AFC | `2190` |
| The Long Room | Harbour City Cricket Club | `1864` |
| Goal Circle Live | Riverside Netball Club | `7744` |
| Scrumcast | Docklands Rugby Club | `3318` |

## Run it

```bash
npm install
npm run dev
```

Then open [http://localhost:5173](http://localhost:5173). Grant microphone access when you open a studio.

To try a broadcast, use two browser sessions:

1. Session A: Stations → Magpie Radio → Open studio → PIN `2190` → Go live.
2. Session B: the same station → Tune in. Speak in session A; session B should hear it.

Production build:

```bash
npm run build
npm start
```

The API and WebSocket relay listen on port `8787`. Vite proxies `/api` and `/ws` there during development.

## How the audio path works

1. The host phone captures the microphone with the Web Audio API.
2. PCM frames travel over a WebSocket into a club room.
3. The Clubcast relay fans those frames out to every listener in the room.
4. Listeners play the stream through an audio worklet, with a volume control and a VU meter.

Chat, listener counts, and show notes use the same socket as JSON. Audio is binary. Ending the show, or the host dropping out, takes the station off air.

## Scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Vite UI + relay in watch mode |
| `npm test` | Vitest (store, rooms, PCM helpers) |
| `npm run lint` | Typecheck client and server |
| `npm run build` | Production client build |
| `npm start` | Serve the UI and relay together |

## Stack

React, Vite, Tailwind, Express, and `ws`. No external media server, database, or API keys required. Created clubs persist to `data/clubs.json` on the relay host.
