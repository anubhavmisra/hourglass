# Hourglass

A procedural cinematic WebGL experience — industrial hall, monumental hourglass with flowing red sand, and a watching crowd. Inspired by a reference photograph, built entirely in code.

## Run locally

```bash
npm install
npm run dev
```

Open the URL shown in the terminal. Click the loading screen to enter.

## Soundtrack

Add your looping ambient track to `public/audio/ambient.mp3`. See `public/audio/README.md`.

## Build

```bash
npm run build
npm run preview
```

Static output lands in `dist/` — deploy to any static host (Vercel, Netlify, GitHub Pages).

## Controls

- **Desktop:** Move the mouse for depth parallax
- **Mobile:** Tilt device for parallax (requires motion permission on iOS)
- **Mute:** Bottom-right toggle after entering

## Stack

Vite, TypeScript, Three.js with post-processing (bloom, desaturation, vignette, grain).
