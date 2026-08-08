---
name: Portafolio — Arturo Gallardo
description: AI-First Technology Builder portfolio in a minimalist architecture-studio register with a single cyan accent.
colors:
  paper: "#f2f1ee"
  paper-2: "#eae8e2"
  ink: "#111110"
  ink-soft: "#56554f"
  line: "#d8d5cd"
  dark: "#0e0e0c"
  dark-2: "#151512"
  paper-on-dark: "#f2f1ee"
  ink-soft-dark: "#a5a49c"
  line-dark: "rgba(242, 241, 238, 0.16)"
  accent: "#00c8e0"
  accent-ink: "#00707f"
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

# Design System: Portafolio — Arturo Gallardo

## Overview

**Creative North Star: "The Architectural Register"** — a portfolio as a calm, monumental machine: the aesthetic of an Italian architecture studio applied to an AI-first technology builder. The user pinned the world: minimalist, very dynamic, elegant animations; grays, whites and blacks with one standout cyan accent; explicitly inspired by tecnoarreda.it.

The page is quiet by default — paper-white surfaces, 1px hairlines, huge Clash Display type — so that a handful of authored moments (the mask-revealed name, the infinite marquee, the Remotion pipeline diagram, the counting metrics, the curtain preloader) feel like deliberate events rather than decoration. Structure is drawn with lines and scale, never cards: no boxes nested in boxes, no drop shadows, no gradient text. Depth comes from tonal bands — a light gray section, two near-black bands (pipeline and contact) — and from motion.

**Key Characteristics:**
- Monumental display type (up to ~12.5rem) with extreme negative tracking, solid and outlined (text-stroke) lines mixed in the same headline.
- One cyan accent (`#00c8e0`) reserved for status, data, lines, and active states; a darker teal (`#00707f`) carries cyan meaning wherever text must stay readable on paper.
- Structure via hairlines and rhythm: border-top rules between every list row, generous section padding, no cards.
- Two dark bands for drama; everything else lives on paper.
- Motion as material: mask reveals, a traveling-dot pipeline animation (Remotion), counting metrics, an infinite marquee — each authored once, not scattered.

## Colors

Paper-white and warm-gray grounds carry near-black ink; the single cyan accent is the only hue on the page.

### Primary
- **Signal Cyan** (`#00c8e0`): the only accent. Use for status dots, animated lines, the pipeline diagram, metric numerals on dark, hover emphasis, focus cues on dark surfaces. Never as body text on paper (contrast ≈ 1.9:1).
- **Readable Teal** (`#00707f`): cyan for text on paper (≥ 4.5:1). Use for the role-line highlight, project metrics, outcome values, section counts, list markers.

### Neutral
- **Paper** (`#f2f1ee`): default ground.
- **Paper Deep** (`#eae8e2`): alternate light band (skills section).
- **Ink** (`#111110`): primary text, solid headline lines.
- **Ink Soft** (`#56554f`): secondary text on paper (≈ 5.9:1).
- **Line** (`#d8d5cd`): hairlines and borders on paper.
- **Graphite** (`#0e0e0c`): dark band ground (pipeline, contact).
- **Graphite Lift** (`#151512`): pipeline stage panel.
- **Paper On Dark** (`#f2f1ee`): text on dark bands.
- **Ink Soft On Dark** (`#a5a49c`): secondary text on dark (≈ 7.5:1).
- **Line On Dark** (`rgba(242,241,238,0.16)`): hairlines on dark.

### Named Rules
**The Single Accent Rule.** Cyan is the only hue, ever. It is spent on status, data, lines, and active states — never on whole sections and never as a decorative wash over content. Its rarity is the point.

## Typography

**Display Font:** Clash Display (fallback Inter, system-ui) — a geometric grotesk with a cold, technical-but-elegant character; the architecture-poster voice.
**Body Font:** Inter (system-ui).
**Label/Mono Font:** Fragment Mono — reserved for data, coordinates, labels, and measurement.

**Character:** Monumental display set tight and high-contrast against a quiet, workhorse body. The pairing reads "blueprint meets studio".

### Hierarchy
- **Display** (Clash 600, `clamp(3.4rem, 13.5vw, 12.5rem)`, lh 0.92, ls -0.03em): hero name only. Solid first line, outlined second line with a cyan dot.
- **Headline** (Clash 600, `clamp(2.2rem, 5.5vw, 4.5rem)`, lh 1, ls -0.02em): section headings (About, Selected Work, Experience, Capabilities, contact lines). Uppercase, stand alone — no eyebrow above them.
- **Title** (Clash 500–600, `clamp(1.05rem, 2.2vw, 1.6rem)`): role line, project titles, channel values, outcome values.
- **Body** (Inter 400, 1rem, lh 1.6): statements, descriptions, bullets. Measure kept at 56–62ch.
- **Label** (Fragment Mono 400, 0.72–0.8rem, ls 0.1–0.2em, uppercase): meta columns, section counts, fact labels, chip text, coordinates, footer.

### Named Rules
**The Tracking Floor Rule.** Display tracking never goes below -0.03em. Below that the geometric grotesk collapses.

## Layout

Full-bleed sections with a wide gutter (`clamp(1.25rem, 4vw, 4rem)`, container max-width 1600px, centered). Vertical rhythm is `clamp(5rem, 12vh, 9rem)` per section — more space above a heading than below it. Structure is drawn with 1px border-top hairlines between rows (projects, experience, channels, facts, metrics). Breakpoints: 1020px (nav collapses to overlay menu, grids go 2-col) and 760px (single column, hero meta hides, pipeline diagram becomes the vertical Remotion variant, channels stack).

## Elevation & Depth

No shadows. Depth is conveyed by tonal layering (paper → paper-deep → graphite bands) and by motion (reveals, parallax, the traveling dot). The only glow-like effects are status pulse rings and the pipeline dot's motion halo — both are state, not elevation.

### Named Rules
**The Flat-By-Default Rule.** Surfaces are flat. There are no drop shadows and no card containers; a border is a 1px hairline, never a box.

## Shapes

Architectural squareness: radius 0 for sections, panels, and rows. Radius is reserved for small controls and data: pills (999px) for the language toggle and chips, one circle for the back-to-top button and status dots. Icons are authored 1.4px-stroke SVGs in a single hairline grammar (arrows, diamonds, chevrons).

## Components

### Navigation
- Fixed top bar, 72px tall; transparent at rest, paper + backdrop blur + hairline when scrolled.
- Brand "Arturo." in Clash 600 with a teal dot; links in tracked uppercase Inter with a scaleX underline on hover.
- Language toggle: a pill with EN/ES; the active side inverts to ink-on-paper.
- Mobile: hamburger → full-paper overlay with stacked Clash display links and the toggle in the footer.

### Project Row (signature accordion)
- Hairline-separated rows; hover lifts the title (translateX + teal) over a faint cyan wash.
- Expanding case panel animated by GSAP height (never grid-template-rows — unreliable in some Chromium webviews). Inside: description + detail list (teal diamond markers) | stack chips + outcome.

### Chips
- Square-ish pills (999px), 1px line border, Fragment Mono 0.72rem; hover: cyan border + teal text.

### Channel (contact rows)
- Grid rows on dark: mono label | Clash value | arrow. Hover: teal value, rotating arrow, faint cyan wash. External links open in a new tab.

### Metrics Counter
- Fragment Mono numerals at `clamp(2.4rem, 5vw, 4.2rem)` in signal cyan on dark; count up on scroll (GSAP, once), static value under reduced motion.

### Pipeline Stage
- Dark panel (graphite lift) with a 1px dark-line border; Remotion Player animates the LinkedIn → n8n → AI → Odoo flow (horizontal 1280×560 on desktop, vertical 560×800 under 760px) with a traveling cyan dot, node activation, and an "~8s" badge.

### Cursor
- Fine-pointer devices only: 6px cyan dot + 36px ring; ring scales (GSAP) over interactive elements. Native cursor hidden via `.has-cursor`. Reduced motion and coarse pointers never get it.

### Preloader
- Paper curtain with name, mono counter 000→100, hairline progress; exits with a power4 slide-up; hero animation starts as the curtain lifts. Reduced motion: brief fade.

## Do's and Don'ts

### Do:
- **Do** open sections with monumental uppercase Clash Display headings that stand alone — no eyebrow labels above them.
- **Do** draw structure with 1px hairlines and scale; more space above a heading than below.
- **Do** spend the cyan accent on status, data, lines, and active states only.
- **Do** animate with transform/opacity (GSAP + Lenis), and reserve Remotion for the pipeline signature.

### Don't:
- **Don't** add a second accent color, gradient text, or drop shadows.
- **Don't** build cards or nested boxes; rows and hairlines are the containers.
- **Don't** use cyan as small text on paper — use the readable teal (`#00707f`).
- **Don't** use mono as a "technical" costume; it is for data, labels, and measurement.
- **Don't** animate `grid-template-rows` in this project's accordions — use GSAP height.
