# TERRA — Motion Specifications (Codex Implementation)

## 1. Signature Interactive Experience — Beyond the Door

### Geometry & Materials (WebGL / Three.js)
- **Door Leaf (`PivotDoor`)**: `BoxGeometry(1.4, 2.8, 0.08)` with pivot offset at `x = -0.56` (18% from left edge, mimicking an architectural bronze pivot pin).
- **Materials**:
  - **Teak Wood**: `MeshStandardMaterial` with vertical grain normal map, `roughness: 0.65`, `metalness: 0.05`.
  - **Volcanic Stone & Concrete Surround**: Matte limestone/concrete (`#242622` / `#D9D4CA`), `roughness: 0.85`.
  - **Bronze Hardware**: `metalness: 0.85`, `roughness: 0.25`, `#B29B80`.
- **Lighting**:
  - State 01: Warm directional key light (`#FFE8C8`, intensity `1.2`) raking across the stone wall + subtle ambient fill (`0.4`).
  - State 02–03: Exterior sunlight intensity ramps from `1.2` to `2.8` as the door opens, illuminating the interior tropical villa plane.

### Camera & Timeline (1.5s – 2.5s Total)
| Timestamp | State | Camera Position (`z`) | Door `rotation.y` | Easing |
| :--- | :--- | :--- | :--- | :--- |
| `0ms` | **01 — The Entrance** | `z = 4.2`, `fov = 45` | `0 rad` | — |
| `0ms → 1400ms` | **02 — Interaction** | `z = 4.2 → 2.4` | `0 → -1.36 rad (-78°)` | `cubic-bezier(0.22, 1, 0.36, 1)` |
| `1200ms → 2000ms` | **03 — The Reveal** | `z = 2.4 → 0.2` (crosses threshold) | `-1.36 rad` | `cubic-bezier(0.16, 1, 0.3, 1)` |
| `1700ms → 2200ms` | **UI Reveal** | Sticky Navbar + Hero H1 + CTAs fade/translate `y: 16px → 0` | — | `ease-out` |

### Fallbacks & Accessibility
- **No-WebGL Fallback**: CSS 3D `perspective: 1600px`, `transform-style: preserve-3d`, `rotateY(-78deg)` on `.door-leaf` paired with `scale(1.18) translateZ(120px)` on `.door-camera` (implemented in `InteractiveDoorExperience.html`).
- **`prefers-reduced-motion: reduce`**: Skips 3D dolly/pivot; cross-fades opacity over `250ms` directly to State 03.
- **Session Control**: Stored in `sessionStorage` (`terra_intro_seen = 'true'`) wrapped in `try/catch`; **Skip Intro** button always visible in top-right.
- **Mobile (`390px`)**: Touch tap on door or CTA triggers the same `2.0s` sequence with reduced `translateZ` travel to prevent viewport clipping.

---

## 2. Global Motion System

| Motion Pattern | Trigger | Properties Animated | Duration & Easing |
| :--- | :--- | :--- | :--- |
| **Scroll Reveal (L→R)** | IntersectionObserver (`threshold: 0.15`) | `opacity: 0→1`, `transform: translateX(-24px→0)` | `600ms`, `cubic-bezier(0.16, 1, 0.3, 1)` |
| **Image Mask Reveal** | Viewport entry | `clip-path: inset(0 100% 0 0) → inset(0 0 0 0)` | `700ms`, `cubic-bezier(0.22, 1, 0.36, 1)` |
| **Architectural Parallax** | Scroll progress | `transform: translateY(-4% → +4%)` on hero/location media | Linear `scrub` |
| **Page Transitions** | Route change | Cross-fade `opacity` + `translateY(8px→0)` | `350ms`, `ease-out` |
| **Catalogue & Filters** | Filter change / Drawer open | Card opacity stagger (`40ms`) + Drawer `translateX(100%→0)` | `250ms–350ms` |
| **Favorites Micro-interaction** | Heart button click | `transform: scale(1 → 1.2 → 1)` | `200ms`, `ease-out` |
| **Gallery & Lightbox** | Thumbnail click / Swipe | `opacity` + `scale(0.98→1)` | `300ms`, `cubic-bezier(0.16, 1, 0.3, 1)` |
| **Map Markers** | Pin hover / click | `transform: scale(1→1.08)` + preview card fade-in | `200ms` |
| **Mobile Menu** | Hamburger tap | `opacity` + `translateY(-8px→0)` | `250ms` |
| **Form States** | Submit / Error | Inline validation fade-in (`opacity`) | `200ms` |

*All animations strictly animate `transform`, `opacity`, and `clip-path` (zero layout-thrashing properties) and disable motion under `@media (prefers-reduced-motion: reduce)`.*
