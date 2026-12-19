# The Nitya Times — Illustration Style Guide

Every illustration in **The Nitya Times** shares one cohesive visual language: **hand-drawn editorial ink line work paired with soft, slightly offset watercolor washes and engraving-inspired hatching**.

---

## 1. Line Work & Stroke Weights

All outlines use `stroke="var(--color-ink-primary)"` (or `currentColor` inherited from `text-ink`) so art adapts seamlessly between the **Day ("Paper")** and **Night ("Press-Room")** themes.

| Layer | Stroke Weight | Line Cap / Join | Notes |
| --- | --- | --- | --- |
| **Primary contour** | `1.8` – `2.2` | `round` / `round` | Outer silhouettes, character head/body, major props |
| **Secondary detail** | `1.2` – `1.5` | `round` / `round` | Clothing folds, facial features, UI frames, botanical stems |
| **Engraving & hatching** | `0.85` – `1.05` | `round` / `round` | Leaf veins, paper ruled lines, shadow cross-hatching (`opacity="0.45–0.65"`) |

### Hand-Drawn Imperfection Rules
- Prefer organic cubic/quadratic curves (`C`, `Q`) and slightly asymmetric paths over rigid mathematical primitives.
- Keep `strokeLinecap="round"` and `strokeLinejoin="round"` on every path.
- Slightly offset watercolor fill shapes by `1.5px–3px` from the ink outline to echo hand-tinted print registration.

---

## 2. Watercolor Wash Palette

Use CSS custom properties with Day-theme hex fallbacks so washes automatically soften or glow appropriately in Night ("Press-Room") mode:

| Wash Role | CSS Variable | Fill Opacity |
| --- | --- | --- |
| **Botanical Sage** | `var(--color-accent-soft, #9DB09A)` | `0.28` – `0.42` |
| **Deep Sage Accent** | `var(--color-accent, #5F7B5E)` | `0.20` – `0.34` |
| **Dusty Rose** | `var(--color-accent-rose, #D9A5A6)` | `0.32` – `0.48` |
| **Cream / Cardigan** | `var(--color-paper-alt, #F3EAD3)` | `0.75` – `0.92` |
| **Warm Brown / Wood** | `var(--color-accent-warm, #7A5A3C)` | `0.22` – `0.36` |
| **Olive** | `var(--color-accent-olive, #6B6B3F)` | `0.22` – `0.34` |
| **Hair (Dark Brown)** | `#3D281E` (Night-softened `#4B352A`) | `0.88` – `0.95` |

> **Watercolor Gradient Filter**: Use `useId()` from React 18 when defining `<filter>` or `<radialGradient>` inside an SVG so multiple inline SVGs on the same page never suffer ID collisions.

---

## 3. Shadow & Hatching Rules

- Never use heavy dark drop shadows inside illustrations.
- Use a soft watercolor ground puddle (`ellipse` in `var(--color-paper-tint)` at `opacity="0.45"`) or fine diagonal engraving lines (`45°` short strokes at `0.4` opacity) beneath objects.

---

## 4. Paper Texture Filters

To give larger spot illustrations subtle paper tooth without heavy assets:
1. Generate a unique ID via `const uid = useId()`.
2. Define a lightweight `<filter id={\`wash-${uid}\`}>` using `<feTurbulence type="fractalNoise" baseFrequency="0.04" numOctaves="2" />` + `<feDisplacementMap scale="2.2" />` on wash layers only (keep ink strokes crisp).
3. Keep filter regions compact and avoid chaining complex blurs so Lighthouse performance stays 90+.

---

## 5. Motion & Accessibility Hooks

- Character SVG exposes structured `<g>` layers (`hair-back`, `torso`, `head`, `eyes`, `brows`, `mouth`, `hair-front`, `arms`, `hands`, `props`) and CSS animation classes:
  - `.illu-blink`
  - `.illu-wave`
  - `.illu-head-tilt`
  - `.illu-page-turn`
- All animation classes live in `src/styles/animations.css` and are automatically disabled under `@media (prefers-reduced-motion: reduce)`.
- Purely decorative spots set `aria-hidden="true"`; meaningful illustrations accept an optional `title` prop rendered via `<title>` + `role="img"`.
