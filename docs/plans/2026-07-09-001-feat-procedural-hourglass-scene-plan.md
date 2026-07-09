---
title: Procedural Hourglass Scene - Plan
type: feat
date: 2026-07-09
topic: procedural-hourglass-scene
artifact_contract: ce-unified-plan/v1
artifact_readiness: implementation-ready
product_contract_source: ce-brainstorm
execution: code
deepened: 2026-07-09
---

# Procedural Hourglass Scene - Plan

## Goal Capsule

- **Objective:** Ship a personal cinematic WebGL experience — an industrial hall, monumental hourglass with flowing red sand, and a watching crowd — built entirely procedurally, inspired by a reference image but without using that image as an asset.
- **Product authority:** Personal art piece; the builder is the primary audience and judge of success.
- **Open blockers:** None — soundtrack drops into `public/audio/ambient.mp3`; playback starts on first user tap during loading (browser autoplay policy).
- **Product Contract preservation:** Product Contract unchanged.

## Product Contract

### Summary

A fullscreen procedural 3D scene with fixed cinematic framing, mouse parallax on desktop and gyro parallax on mobile, continuous sand animation and atmospheric effects, a brief loading screen, and a looping ambient soundtrack supplied by the builder.

### Problem Frame

The builder wants a monumental, atmospheric web experience that evokes awe at scale — vast industrial space, a central hourglass, red sand as the sole vivid accent, and a crowd as witness. The reference image captures the mood but must not be used directly; the value is in procedural recreation and the feeling of standing before something immense.

### Key Decisions

- **Layered depth composition** — Foreground crowd, midground hourglass, and background hall/windows are separate depth planes tuned for parallax. Chosen over a single unified physical space because parallax presence and scale readability matter more than seamless 3D cohesion.
- **Full scene from v1** — Hall architecture, hourglass, crowd, flowing sand, and atmosphere ship together. Chosen over a staged rollout because the builder's minimum viable version is the complete animated tableau.
- **Fixed cinematic camera with parallax only** — The framing stays locked like a photograph; interactivity is limited to depth parallax (mouse on desktop, device tilt on mobile). Chosen over camera travel or game-like controls to preserve view-only cinematic intent.
- **Atmosphere-heavy post-processing** — Desaturated palette, volumetric haze, bloom on red sand and backlight windows, and film grain carry mood alongside geometry. Chosen to avoid over-modeling the hall while still achieving industrial monumentality.
- **Desktop-first performance** — Optimize for laptop/desktop; mobile receives gyro parallax and a reduced but coherent experience.

### Requirements

#### Scene & composition

- R1. The experience renders a procedural industrial hall with high ceilings, concrete pillars, and large backlight windows.
- R2. A monumental hourglass sits centered in the scene with a dark frame, glass bulbs, and deep red sand.
- R3. Red sand flows continuously from the upper bulb through the neck into a growing pile in the lower bulb.
- R4. A dense crowd of dark-suited figures occupies the lower foreground, facing the hourglass.
- R5. The visual palette is highly desaturated except for the red sand and subtle warm glows from distant light sources.
- R6. The scene must not use the reference image or any raster derivative of it as a texture, backdrop, or asset.

#### Motion & interaction

- R7. The camera maintains a fixed low-angle symmetrical cinematic framing; it does not travel or orbit.
- R8. On desktop, moving the pointer shifts depth layers (crowd, hourglass, hall) at different rates to create parallax.
- R9. On mobile and tablet, device tilt replaces mouse input for parallax; the effect is reduced but present.
- R10. Ambient atmospheric motion (dust, haze, light shimmer) runs continuously without user input.

#### Audio & page chrome

- R11. A looping ambient soundtrack provided by the builder plays during the experience.
- R12. A brief loading screen appears while the WebGL scene initializes, then the view becomes pure fullscreen canvas with no persistent UI chrome.
- R13. A mute control is available but unobtrusive so visitors can silence audio without breaking immersion.

#### Technical intent (product-level)

- R14. The scene is built with procedural WebGL graphics (Three.js or equivalent); no pre-rendered video loop substitutes for the 3D scene.
- R15. The experience runs in a modern desktop browser as the primary target; mobile browsers receive a reduced-fidelity fallback that still conveys the scene.

### Key Flows

- F1. First visit
  - **Trigger:** Visitor opens the site URL.
  - **Steps:** Loading screen displays while assets and WebGL context initialize; scene fades or cuts to fullscreen; soundtrack begins (respecting browser autoplay policy); visitor sees the animated hourglass tableau.
  - **Outcome:** Immersive cinematic view with optional parallax interaction.
  - **Covered by:** R10, R11, R12, R13

- F2. Desktop parallax
  - **Trigger:** Visitor moves the pointer over the canvas on a desktop device.
  - **Steps:** Foreground, midground, and background layers shift at distinct rates relative to pointer position.
  - **Outcome:** Subtle sense of depth and presence without changing the cinematic angle.
  - **Covered by:** R7, R8

- F3. Mobile gyro parallax
  - **Trigger:** Visitor tilts a phone or tablet while viewing the scene.
  - **Steps:** Depth layers respond to device orientation within a constrained range.
  - **Outcome:** Mobile-appropriate parallax substitute for mouse input.
  - **Covered by:** R9, R15

### Acceptance Examples

- AE1. **Covers R6.**
  - **Given:** The built experience is inspected for assets.
  - **When:** All textures, backgrounds, and image sources are enumerated.
  - **Then:** None are the reference photograph or a cropped, filtered, or compressed version of it.

- AE2. **Covers R3, R10.**
  - **Given:** The scene has loaded and no user input occurs.
  - **When:** The visitor watches for 30 seconds.
  - **Then:** Red sand continues falling and atmospheric elements show subtle motion.

- AE3. **Covers R8.**
  - **Given:** A desktop visitor with the scene loaded.
  - **When:** The pointer moves from left edge to right edge.
  - **Then:** Crowd, hourglass, and hall shift at visibly different rates while the camera angle stays fixed.

- AE4. **Covers R12.**
  - **Given:** A first-time visitor on a cold load.
  - **When:** WebGL is still initializing.
  - **Then:** A loading state is visible; once ready, only the scene (and unobtrusive mute) remain.

### Success Criteria

- Opening the finished piece on desktop produces an immediate awe-at-scale response — the hall feels vast, the hourglass monumental, the crowd small by comparison.
- Parallax feels natural and restrained, not like a diorama toy or a game camera.
- The red sand reads as the focal accent against an otherwise monochrome industrial palette.
- The builder is proud to leave the tab open and revisit the piece.

### Scope Boundaries

**Deferred for later**

- Narrative scroll chapters or timed story beats synced to music.
- User-configurable settings (quality presets exposed in UI, color themes).
- Social sharing, analytics, or embed widgets.

**Outside this product's identity**

- Using the reference image as any form of asset.
- Game-like controls (WASD movement, click-to-interact puzzles).
- Backend services, accounts, or saved state.
- NFT, minting, or blockchain integration.

### Dependencies / Assumptions

- The builder supplies a looping ambient soundtrack file suitable for web playback.
- Deployment targets a static hosting surface (no server-side rendering required).
- Modern browsers with WebGL support on desktop; mobile Safari and Chrome are supported at reduced fidelity.
- Device orientation permission may be required on mobile for gyro parallax; a graceful static fallback is acceptable if permission is denied.

### Outstanding Questions

All planning questions resolved. Soundtrack: MP3/OGG in `public/audio/ambient.mp3`, starts on loading-screen tap. Crowd: instanced silhouette capsules. Toolchain: Vite + TypeScript + Three.js with post-processing.

---

## Planning Contract

### Key Technical Decisions

- KTD1. **Vite + TypeScript + Three.js r170** — Fast dev server, static deploy, typed scene code. Chosen for greenfield simplicity over raw WebGL.
- KTD2. **Three layer groups** — `backgroundGroup`, `midgroundGroup`, `foregroundGroup` parented to scene root; parallax offsets applied per group. Matches product layered-depth decision.
- KTD3. **Sand via Points + custom shader** — ~800 GPU particles with gravity funnel through neck; bottom pile uses growing cone mesh. Chosen over physics engine for performance and art control.
- KTD4. **EffectComposer stack** — RenderPass → UnrealBloomPass (sand/windows) → ShaderPass desaturation/vignette/grain. Atmosphere-first per product decision.
- KTD5. **Loading gate + click-to-enter** — Loading overlay until assets ready; first click starts audio and reveals canvas. Satisfies R11/R12 and autoplay policy.
- KTD6. **Crowd via InstancedMesh** — 120 capsule silhouettes with slight height variance; no skeletal animation.

### Assumptions

- Placeholder procedural geometry and shader colors stand in until builder adds custom soundtrack file.
- No remote git origin at project creation; local commits only until remote is configured.

### Sequencing

U1 scaffold → U2 hall → U3 hourglass/sand → U4 crowd → U5 parallax → U6 post-processing → U7 loading/audio UI.

---

## Implementation Units

### U1. Project scaffold

- **Covers:** R14, R15
- **Files:** `package.json`, `vite.config.ts`, `tsconfig.json`, `index.html`, `src/main.ts`, `src/style.css`, `README.md`
- **Work:** Initialize Vite TS app, add three dependency, wire fullscreen canvas, basic resize handler.
- **Test scenarios:** `npm run build` succeeds; dev server serves blank WebGL canvas.

### U2. Industrial hall background layer

- **Covers:** R1, R5, R10 (partial)
- **Files:** `src/scene/layers/HallLayer.ts`
- **Work:** Procedural boxes for pillars, floor, ceiling; emissive window planes with backlight; dust particle field in `backgroundGroup`.
- **Test scenarios:** Hall visible from cinematic camera angle; windows emit white backlight; palette is desaturated gray.

### U3. Hourglass and sand system

- **Covers:** R2, R3, R5, R6
- **Files:** `src/scene/layers/HourglassLayer.ts`, `src/scene/SandParticles.ts`
- **Work:** Lathe/extruded frame geometry, glass bulbs, red sand stream particles, growing lower pile mesh in `midgroundGroup`.
- **Test scenarios:** Sand particles fall continuously through neck; red is the vivid accent; no external image textures used.

### U4. Crowd foreground

- **Covers:** R4
- **Files:** `src/scene/layers/CrowdLayer.ts`
- **Work:** InstancedMesh silhouettes facing hourglass in `foregroundGroup`.
- **Test scenarios:** Dense crowd occupies lower third; figures are dark and face center.

### U5. Parallax controller

- **Covers:** R7, R8, R9
- **Files:** `src/scene/ParallaxController.ts`, `src/scene/SceneManager.ts`
- **Work:** Fixed camera; mouse maps to layer offsets (foreground 1.0x, mid 0.4x, back 0.15x); DeviceOrientation on mobile with permission fallback.
- **Test scenarios:** Pointer sweep shifts layers at different rates; camera matrix unchanged; gyro works on mobile when permitted.

### U6. Post-processing atmosphere

- **Covers:** R5, R10
- **Files:** `src/scene/PostProcessing.ts`
- **Work:** Bloom, desaturation, vignette, film grain, subtle fog on renderer.
- **Test scenarios:** Scene reads monochrome except red sand; windows and sand bloom; haze visible.

### U7. Loading screen, audio, mute

- **Covers:** R11, R12, R13, F1
- **Files:** `src/ui/LoadingScreen.ts`, `src/ui/AudioController.ts`, `public/audio/README.md`
- **Work:** Loading overlay with tap-to-enter; loop `public/audio/ambient.mp3` if present; unobtrusive mute toggle.
- **Test scenarios:** Loading visible on cold start; after tap only scene + mute remain; mute silences audio.

---

## Verification Contract

```bash
npm install
npm run build
npm run dev   # manual: verify scene loads, parallax, sand animation
```

No automated test suite for v1 — visual smoke verification via build + manual browser check.

---

## Definition of Done

- All R1–R15 requirements implemented and traceable to units U1–U7.
- `npm run build` passes with zero errors.
- Desktop browser shows full scene with mouse parallax, flowing sand, loading → fullscreen flow.
- Mobile shows reduced scene with gyro parallax or static fallback.
- No reference photograph used as any asset.
- README documents how to add `public/audio/ambient.mp3` and run locally.
