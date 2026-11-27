---
name: "TERRA — Real Estate Design System"
description: "Editorial architectural minimalism and quiet luxury for TERRA, a boutique Costa Rican real estate agency by AB Studio."
---

## Overview

TERRA — Real Estate embodies quiet architectural luxury, tactile naturalism, and editorial restraint. Designed for discerning international buyers and Costa Rican property seekers, the interface pairs vast negative space and Warm Ivory grounds with deep Charcoal typography, natural Olive and Bronze accents, and high-resolution tropical architectural photography. Every layout feels like a curated architectural monograph rather than a transactional listing portal.

- **Brand Personality:** Discreet, architectural, tactile, serene.
- **Target Audience:** High-net-worth residential buyers, architectural enthusiasts, and boutique real estate advisors in Costa Rica.
- **Design Style:** Editorial Architectural Minimalism — asymmetric grids, large-format serif headlines, crisp sans-serif navigation, hairline stone dividers, and zero visual clutter.

## Colors

The palette draws directly from Costa Rican architectural materials: raw limestone, aged teak, brushed bronze, volcanic charcoal, and tropical foliage. **Warm Ivory** (`#F5F3ED`) serves as the primary canvas, anchored by **Charcoal** (`#242622`) for high-contrast editorial typography and primary actions. **Olive** (`#777D6B`) and **Bronze** (`#B29B80`) provide restrained organic warmth, while **Stone** (`#D9D4CA`) defines structural hairline rules.

- **Brand Tokens:** Exact brand hexes (`warm-ivory`, `charcoal`, `olive`, `bronze`, `stone`, `pure-white`) preserved for architectural accents, borders, and surface fills.
- **Semantic Roles:** Light and dark mode roles ensure WCAG 2.2 AA contrast (`>= 4.5:1`) across all interactive and typographic pairings.

```yaml
colors:
  warm-ivory: "#F5F3ED"
  charcoal: "#242622"
  olive: "#777D6B"
  bronze: "#B29B80"
  stone: "#D9D4CA"
  pure-white: "#FFFFFF"
  light:
    primary: "#242622"
    on-primary: "#FFFFFF"
    primary-container: "#30312D"
    on-primary-container: "#F5F3ED"
    secondary: "#5B6150"
    on-secondary: "#FFFFFF"
    secondary-container: "#DCE2CD"
    on-secondary-container: "#2D3224"
    tertiary: "#6E5B44"
    on-tertiary: "#FFFFFF"
    tertiary-container: "#F9DEC0"
    on-tertiary-container: "#261907"
    error: "#BA1A1A"
    on-error: "#FFFFFF"
    error-container: "#FFDAD6"
    on-error-container: "#93000A"
    background: "#F5F3ED"
    on-background: "#242622"
    surface: "#F5F3ED"
    surface-dim: "#D9D4CA"
    surface-bright: "#FFFFFF"
    surface-container-lowest: "#FFFFFF"
    surface-container-low: "#F5F3ED"
    surface-container: "#EAE8E2"
    surface-container-high: "#E4E2DD"
    surface-container-highest: "#D9D4CA"
    on-surface: "#242622"
    on-surface-variant: "#454742"
    outline: "#767872"
    outline-variant: "#D9D4CA"
    inverse-surface: "#242622"
    inverse-on-surface: "#F5F3ED"
    scrim: "#000000"
  dark:
    primary: "#F5F3ED"
    on-primary: "#242622"
    primary-container: "#30312D"
    on-primary-container: "#E4E2DD"
    secondary: "#C3C9B4"
    on-secondary: "#2D3224"
    secondary-container: "#434939"
    on-secondary-container: "#EEF3DD"
    tertiary: "#DCC2A6"
    on-tertiary: "#3D2E19"
    tertiary-container: "#55442E"
    on-tertiary-container: "#FFEEDD"
    error: "#FFB4AB"
    on-error: "#690005"
    error-container: "#93000A"
    on-error-container: "#FFDAD6"
    background: "#1A1C18"
    on-background: "#F5F3ED"
    surface: "#1A1C18"
    surface-dim: "#131410"
    surface-bright: "#2F312D"
    surface-container-lowest: "#131410"
    surface-container-low: "#242622"
    surface-container: "#2A2B27"
    surface-container-high: "#353631"
    surface-container-highest: "#454742"
    on-surface: "#F5F3ED"
    on-surface-variant: "#C6C7C1"
    outline: "#90918C"
    outline-variant: "#454742"
    inverse-surface: "#F5F3ED"
    inverse-on-surface: "#242622"
    scrim: "#000000"
```

## Typography

TERRA uses a three-voice typographic system that separates editorial storytelling from architectural navigation and functional clarity:

- **Cormorant Garamond** (`display`, `headline`): High-contrast editorial serif used for hero statements, property titles, and architectural section headers.
- **Manrope** (`label`): Geometric sans-serif with refined tracking for navigation links, property metadata, eyebrows, and CTAs.
- **Inter** (`body`): Neutral humanist sans-serif for property descriptions, form inputs, specifications, and bilingual copy.

Icons: Lucide

```yaml
typography:
  display-lg:
    fontFamily: "Cormorant Garamond"
    fontSize: 72px
    fontWeight: 400
    lineHeight: 76px
    letterSpacing: -1.5px
  display-lg-mobile:
    fontFamily: "Cormorant Garamond"
    fontSize: 32px
    fontWeight: 400
    lineHeight: 36px
    letterSpacing: -0.5px
  display-md:
    fontFamily: "Cormorant Garamond"
    fontSize: 56px
    fontWeight: 400
    lineHeight: 62px
    letterSpacing: -1px
  display-md-mobile:
    fontFamily: "Cormorant Garamond"
    fontSize: 30px
    fontWeight: 400
    lineHeight: 34px
    letterSpacing: -0.5px
  headline-lg:
    fontFamily: "Cormorant Garamond"
    fontSize: 40px
    fontWeight: 400
    lineHeight: 46px
    letterSpacing: -0.5px
  headline-lg-mobile:
    fontFamily: "Cormorant Garamond"
    fontSize: 28px
    fontWeight: 400
    lineHeight: 32px
    letterSpacing: -0.25px
  headline-md:
    fontFamily: "Cormorant Garamond"
    fontSize: 30px
    fontWeight: 500
    lineHeight: 36px
    letterSpacing: -0.25px
  headline-sm:
    fontFamily: "Cormorant Garamond"
    fontSize: 24px
    fontWeight: 500
    lineHeight: 30px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Inter"
    fontSize: 17px
    fontWeight: 400
    lineHeight: 28px
    letterSpacing: 0px
  body-md:
    fontFamily: "Inter"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  body-sm:
    fontFamily: "Inter"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0.1px
  label-lg:
    fontFamily: "Manrope"
    fontSize: 14px
    fontWeight: 500
    lineHeight: 20px
    letterSpacing: 0.5px
  label-md:
    fontFamily: "Manrope"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 16px
    letterSpacing: 1.2px
  label-sm:
    fontFamily: "Manrope"
    fontSize: 11px
    fontWeight: 600
    lineHeight: 14px
    letterSpacing: 1.5px
```

## Layout & Spacing

TERRA follows a **12-column editorial grid** on desktop (`max-width: 1440px` with `64px` outer margins and `24px` column gutters) and a **4-column fluid grid** on mobile (`390px` viewport with `20px` outer margins and `16px` gutters). Generous negative space is treated as a primary architectural material: major editorial sections are separated by `96px` to `128px` of vertical breathing room on desktop (`64px` on mobile).

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  card-padding: 24px
  section-sm: 64px
  section-lg: 96px
  section-xl: 128px
  page-margin-mobile: 20px
  page-margin-desktop: 64px
```

## Elevation & Depth

Hierarchy is achieved through **tonal surface shifts and hairline Stone borders (`1px solid #D9D4CA`)** rather than drop shadows. Photography sits flush on the Warm Ivory canvas or inside crisp architectural frames. Heavy shadows, glassmorphic blurs, and artificial gradients are strictly avoided; where text overlays photography, a subtle bottom-up Charcoal scrim (`scrim`) guarantees legibility.

## Shapes

The shape language is crisp and architectural. Photographic frames, property cards, and input containers use sharp `0px` or minimal `2px` corners to echo cut stone and timber joinery. Interactive pills and language toggles may use `full` (`9999px`) only when signaling a compact filter chip or floating control.

```yaml
rounded:
  none: 0px
  sm: 2px
  DEFAULT: 4px
  md: 6px
  lg: 8px
  full: 9999px
```

## Motion & Micro-interaction

Motion is unhurried, deliberate, and architectural—like a heavy pivoting timber door or a slow camera dolly across a courtyard. All transitions respect `prefers-reduced-motion` and animate only `transform` and `opacity`.

- **Door Pivot & Reveal:** 2000ms cinematic 3D perspective transition with smooth deceleration.
- **Image Mask Reveal:** Clip-path / scale reveal on scroll (`700ms`).
- **Editorial Hover:** Subtle `1.03` image scale over `600ms` inside overflow-hidden architectural frames.

```yaml
motion:
  state-change:
    duration: 200ms
    delay: 0ms
    timingFunction: cubic-bezier(0.25, 0.1, 0.25, 1)
  surface-enter:
    duration: 500ms
    delay: 0ms
    timingFunction: cubic-bezier(0.16, 1, 0.3, 1)
  image-reveal:
    duration: 700ms
    delay: 0ms
    timingFunction: cubic-bezier(0.22, 1, 0.36, 1)
  door-pivot:
    duration: 2000ms
    delay: 0ms
    timingFunction: cubic-bezier(0.22, 1, 0.36, 1)
```

## Voice & Content Strategy

TERRA speaks with calm authority, architectural precision, and bilingual fluency (Spanish default, English toggle).

- **Tone of Voice:** Poetic yet grounded, understated, knowledgeable. Avoids real-estate clichés ("dream home", "luxury living", "must see") and hyperbole.
- **Capitalisation:** Sentence case for headlines and body copy; tracked uppercase (`Manrope`) reserved strictly for micro-labels, locations, and navigation items.
- **Bilingual Parity:** Default copy in Spanish (`ES`) with seamless `EN` switchable labels; property prices always formatted in USD (`$2,450,000 USD`).
- **Demonstration Clarity:** All fictional listings and forms clearly carry subtle demonstration indicators (`Proyecto conceptual — Datos de demostración`).

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Input Field** → `@components/input-field.html` — `input-field-text`, `input-field-icon`
- **Select** → `@components/select.html` — `select-native`, `select-custom`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`

## Do's and Don'ts

- **Do** use generous negative space, asymmetric two-column editorial splits, and crisp `1px` Stone (`#D9D4CA`) hairline dividers.
- **Do** pair `Cormorant Garamond` headlines with `Manrope` tracked metadata and `Inter` body text.
- **Do** use Lucide icons (`<i data-lucide="...">`) with `1.5px` stroke weight for restrained architectural clarity.
- **Don't** use heavy drop shadows, neon or multi-stop gradients, rounded-2xl generic SaaS cards, or `backdrop-blur` glassmorphism.
- **Don't** crowd property cards with excessive badges; limit each card to image, status/type, title, location, price, and key architectural specs (beds, baths, area).
