---
name: Portafolio — Arturo Gallardo
description: AI-First Technology Builder portfolio — Particle Worlds: a single persistent WebGL field morphs through seven chromatic chapters on deep-graphite grounds.
colors:
  bg: "#0b0b0a"
  bg-2: "rgba(255,255,255,0.03)"
  bg-deep: "rgba(5,5,4,0.55)"
  ink: "#f2f1ee"
  ink-soft: "#a5a49c"
  line: "rgba(242,241,238,0.13)"
  # world accents — one drives commerce at a time via --accent
  hero: "#45E6FF"
  about: "#4D7CFE"
  projects: "#9B7BFF"
  pipeline: "#39E6A0"
  experience: "#FFB454"
  skills: "#FF6EB6"
  contact: "#FF665C"
  # derived per world in the engine
  accent-soft: "rgba(var(--accent-rgb), 0.10)"
  accent-bright: "color-mix(in srgb, var(--accent) 74%, white)"
typography:
  display:
    fontFamily: '"Clash Display", "Inter", system-ui, sans-serif'
    fontSize: "clamp(3.4rem, 13.5vw, 12.5rem)"
    fontWeight: 600
    lineHeight: 0.92
    letterSpacing: "-0.03em"
  headline:
    fontFamily: '"Clash Display", "Inter", system-ui, sans-serif'
    fontSize: "clamp(2.2rem, 5.5vw, 4.5rem)"
    fontWeight: 600
    lineHeight: 1
    letterSpacing: "-0.02em"
  body:
    fontFamily: '"Inter", system-ui, sans-serif'
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: "normal"
  label:
    fontFamily: '"Fragment Mono", ui-monospace, monospace'
    fontSize: "0.72rem"
    fontWeight: 400
    lineHeight: 1
    letterSpacing: "0.16em"
spacing:
  gutter: "clamp(1.25rem, 4vw, 4rem)"
  section: "clamp(5rem, 12vh, 9rem)"
  gap-sm: "0.8rem"
  gap-md: "2rem"
  gap-lg: "clamp(2.5rem, 6vh, 4rem)"
---

# Design System: Portafolio — Arturo Gallardo · Particle Worlds

## Overview

**Creative North Star: "Particle Worlds"** — the portfolio as one continuous digital universe. A single persistent WebGL particle field is the narrative spine: as the visitor scrolls the trajectory, the same population of particles morphs between seven chromatic chapters, each with its own color, physics, formation and interaction. The result is sophisticated, technological, cinematic and premium — never a template, never `particles.js`.

The page lives on deep-graphite grounds (`#0b0b0a`) so the field reads. Monumental Clash Display type and hairline structure still carry the architecture-studio register (solid + outlined name, generous rhythm, no cards), but color now enters through the field: 85–90% neutral, 10–15% world color. The interface tint follows the field via a runtime-animated CSS custom property (`--accent`).

**Key Characteristics:**
- Deep graphite ground; paper-colored ink (`#f2f1ee`); hairlines at `rgba(242,241,238,0.13)`.
- One world color at a time; during transitions the previous and next colors briefly mix while the field, its turbulence, formation and camera all interpolate over 0.8–1.8s.
- Monumental display type (up to ~12.5rem) with extreme negative tracking; the outline second line lets particles show through.
- Particle field on GPU (BufferGeometry + GLSL): dual position buffers, `uMorph`, curl-noise curl, procedural streams, orbital swarm, vortex — one draw call, `pointer-events: none`, `decorative` for a11y.
- A handful of authored interactions (magnetic hero, constellation activation, cluster attraction, data-stream flow, trajectory pulses, swarm highlight, convergence) — each restrained, each telling something about the chapter.

## Colors

### The Seven Worlds

| Chapter | Accent | Role |
|---|---|---|
| Hero — Nebula | `#45E6FF` Electric Cyan | thousands of suspended particles as a data-nebulosa |
| About — Constellation | `#4D7CFE` Deep Electric Blue | clustered nodes + a hairline web; knowledge network |
| Selected Work — Clusters | `#9B7BFF` Electric Violet | orbitando clusters; morphs between nodal/flow/grid/swarm on hover |
| Pipeline — Data Flow | `#39E6A0` Signal Green | directional streams along spline lanes; reinforces the Remotion diagram |
| Experience — Trajectory | `#FFB454` Warm Amber | vertical temporal trails; milestone pulses |
| Capabilities — Swarm | `#FF6EB6` Electric Magenta | six flocking sub-swarms; hover highlights a family |
| Contact — Convergence | `#FF665C` Warm Coral/Red | slow vortex halo; hovered channel attracts the field |
| Footer — Dissolve | coral ghost | scattered motes, near-transparent |

All world colors meet ≥ 4.5:1 on the graphite ground for large/mono text; UI labels that need extra contrast use `--accent-bright` (`color-mix` toward white).

### Neutral

- **Graphite** (`#0b0b0a`): ground. Body bg; canvas is fixed behind content so the field reads everywhere.
- **Band Light** (`rgba(255,255,255,0.03)`): skills alternate band — translucent so particles show through.
- **Band Deep** (`rgba(5,5,4,0.55)`): pipeline + contact — the darkest veil over the field.
- **Ink** (`#f2f1ee`): primary text; also `--ink`. Solid headline lines in this.
- **Ink Soft** (`#a5a49c`): secondary text (≈ 7.5:1 on graphite).
- **Line** (`rgba(242,241,238,0.13)`): hairlines.
- **Line Dark** (`rgba(242,241,238,0.16)`): pipeline/contact/ footer dividers.

### Named Rules

**The Chromatic World Rule** (replaces *The Single Accent Rule*). The interface is monochrome by default, but each chapter owns one accent. Only `neutral palette + current world color` is on screen at once. During transitions the previous and next colors may briefly co-exist. Never show five hues competing. The accent is spent on the field, small graphic details, and state — never as a full-section wash.

## Typography

**Display Font:** Clash Display (fallback Inter, system-ui) — geometric, cold, elegant; the poster voice.
**Body Font:** Inter.
**Label/Mono Font:** Fragment Mono — data, coordinates, labels.

**Character:** Monumental display tight against a workhorse body; the pairing still reads "blueprint meets studio".

### Hierarchy
- **Display** (Clash 600, `clamp(3.4rem, 13.5vw, 12.5rem)`, lh 0.92, ls -0.03em): hero name. Solid first line, outlined second line with a world-colored dot. The outline's transparent fill lets the field show through.
- **Headline** (Clash 600, `clamp(2.2rem, 5.5vw, 4.5rem)`, lh 1, ls -0.02em): section headings, contact lines. Uppercase.
- **Title** (Clash 500–600, `clamp(1.05rem, 2.2vw, 1.6rem)`): role line, project titles, channel values.
- **Body** (Inter 400, 1rem, lh 1.6): statements, descriptions, bullets. 56–62ch.
- **Label** (Fragment Mono 400, 0.72–0.8rem, ls 0.1–0.2em, uppercase): meta columns, section counts, chips, coordinates, footer.

### Named Rules

**The Tracking Floor Rule.** Display tracking never below -0.03em.

## Layout

Full-bleed sections with a wide gutter (`clamp(1.25rem, 4vw, 4rem)`, max-width 1600px). Vertical rhythm `clamp(5rem, 12vh, 9rem)` — more space above a heading than below. Structure drawn with 1px hairlines. Breakpoints 1020px (nav collapses, grids 2-col) and 760px (single column, pipeline diagram vertical, channels stacked). The particle canvas is `position: fixed; inset: 0; z-index: 0; pointer-events: none;` behind `main`/`footer` (`z-index: 1`).

## Elevation & Depth

No shadows. Depth comes from the field itself: perspective camera, z distribution, scale-by-depth, parallax on pointer, curl-driven drift, and depth-faded opacity. Surfaces stay translucent so the field reads; band veils are the only tonal layering. `prefers-reduced-motion` calms turbulence, streaks and pointer response — it keeps colors and legibility, not a blank fallback.

### Named Rules

**The Flat-By-Default Rule.** Surfaces are flat; no drop shadows; borders are 1px hairlines.

## Shapes

Architectural squareness (radius 0 for sections, panels, rows). Radius reserved for pills (999px: language toggle, chips) and circles (back-to-top, status dots, hero/contact dots). Icons are 1.4px-stroke hairline SVGs.

## Particle System

`src/particles/` owns the system.

- `worlds.ts` — the seven `WorldConfig`s plus boot/footer; palette and section→world mapping.
- `formations.ts` — deterministic target-position generators per formation (nebula / constellation / clusters / streams / trajectory / swarm / convergence / dissolve).
- `shaders.ts` — vertex + fragment GLSL: dual-buffer morph, simplex curl, `uRise`/`uFlow`/`uSwirl`/`uOrbit` overlays, pointer forces, depth fade, soft additive disc.
- `engine.ts` — singleton mutable store (no React re-renders per frame); GSAP tweens interpolate the uniform bag over 0.8–1.7s; `pointerNDC`/`velocity`/`energy` bookkeeping; `prefers-reduced-motion` and adaptive quality (`quality.ts`).
- `Particles.tsx` — the `<Points>` (BufferGeometry + ShaderMaterial, `useFrame` writes uniforms).
- `ConstellationLines.tsx` — hairline web only in the About world.
- `ParticleWorld.tsx` + `Scene.tsx` — the single fixed `<Canvas>` (`three` + `@react-three/fiber`, lazy-chunked; no-WebGL falls back to quiet CSS radials).
- `SectionWorlds.tsx` — ScrollTrigger per section drives `engine.transitionTo(id)` and the marquee velocity-bridge.

No multiple canvases. No React state per frame. `three` loads only in the lazy `Scene` chunk (≈ 238 kB gzip) behind the preloader.

## Components

### Navigation

Fixed top bar, 72px; transparent at rest, `rgba(11,11,10,0.78)` + blur + hairline when scrolled. Brand "Arturo." dot, scaleX link underline, language pill, hamburger → full overlay (blur veil). All use `--accent`. The available pulse dot follows the world color.

### Project Row (signature accordion)

Hairline-separated rows; hover lifts the title toward `--accent-bright` over a faint `rgba(var(--accent-rgb), 0.05)` wash; `setFocusSlot(i)` pulls the field toward that row's world position; opening fires an energy pulse. Expanding panel animates `height` via GSAP.

### Chips

Pill (999px), `Fragment Mono 0.72rem`; hover: `border: var(--accent)` + `--accent-bright`.

### Channel (contact rows)

Grid rows on the deep band; mono label | Clash value | arrow. Hover: `--accent-bright` value, rotating arrow, `var(--accent-wash)`. Channels hover also nudges the contact convergence focus.

### Metrics Counter

`Fragment Mono` numerals in `--accent`; GSAP count-up once; static under reduced motion.

### Pipeline Stage

Dark panel (`rgba(8,8,7,0.88)`) with a `var(--line-dark)` border — intentionally more opaque so the green streams reinforce rather than compete. Remotion Player animates LinkedIn → n8n → AI → Odoo (horizontal 1280×560 / vertical 560×800 < 760px) with a traveling dot; the field provides the green data-flow world behind it.

### Cursor

Fine pointers only: 6px dot on `--accent` + 36px ring `rgba(var(--accent-rgb), 0.75)`; ring scales over interactive elements; `has-cursor` hides the native pointer. Reduced motion / coarse pointers never get it. The canvas field also tracks the same pointer (world-space projection) with strength/mode per chapter.

### Preloader

Dark graphite curtain (`--bg`) with name, mono counter `000→100` in `--accent`, hairline bar; `power4` slide-up exit; hero entrance starts as the curtain lifts. The boot particle field is collected behind it — the scattered preloader particles are the same population that becomes the hero nebula (no hard switch). Reduced motion: brief fade and `engine.reveal()` with a reduced duration.

## Do's and Don'ts

### Do:

- **Do** open sections with monumental uppercase headings — no eyebrow labels.
- **Do** draw structure with 1px hairlines and scale; more space above a heading than below.
- **Do** let one world color dominate via the field and small tints (`--accent`, `--accent-rgb`, `--accent-bright`); keep the rest neutral.
- **Do** animate with `transform`/`opacity` (GSAP + Lenis), R3F + shaders for the field, Remotion for the pipeline signature.

### Don't:

- **Don't** show multiple world hues at once (except a brief transition blend).
- **Don't** build cards or nested boxes; rows and hairlines are the containers.
- **Don't** use mono as costume; it is for data, labels, measurement.
- **Don't** add glow washes, glassmorphism, or tsParticles-style random stars — every formation has a narrative.
- **Don't** animate `grid-template-rows` in accordions — use GSAP `height`.
- **Don't** block pointer events with the canvas layer.

