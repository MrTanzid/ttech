# TTech — Design System ("Precision Digital Workbench")

## 1. Visual Authority & Aesthetic Thesis
TTech adopts the discipline of a **calibrated software instrument & engineering workbench** (clear surface steps, crisp 1px hairlines, tabular monospace data, and restrained functional color)—rejecting pure `#000000` neon-glow SaaS templates.

- **Appearance:** Single intentional dark graphite theme (`#0B0D0E` canvas). No broken or fake theme toggle.
- **Signature Accent Discipline:** `#A7F432` (electric lime) is reserved strictly for **primary execution actions, keyboard `:focus-visible` rings, active selection states, and verified status**. Never use neon glows (`glow-lime`), decorative pulsing dots (`animate-pulse`), background CSS grids (`.bg-grid-subtle`), or bouncing scroll chevrons (`animate-bounce`).

## 2. Color & Surface Tokens (`src/app/globals.css` + `tailwind.config.js`)
| Semantic Token | Hex Value | Role |
|---|---|---|
| `--background` | `#0B0D0E` | Primary page canvas |
| `--surface-1` | `#121518` | Tool panels, article callouts, header chrome |
| `--surface-2` | `#181C20` | Interactive controls, inputs, recessed chips, table headers |
| `--surface-3` | `#20252B` | Active/hover surface step, scrollbar thumb |
| `--border` | `#262B32` | Structural 1px hairline borders |
| `--foreground` | `#F4F4F5` | Headings, active labels, output readouts |
| `--prose-foreground` | `#D4D8DF` | Long-form article & documentation paragraphs |
| `--muted-foreground` | `#9BA3AE` | Secondary metadata, units, placeholders (>=4.5:1 on `--surface-1`) |
| `--primary` | `#A7F432` | Primary CTAs, active pill states, `:focus-visible` outline |
| `--primary-foreground` | `#0B0D0E` | High-contrast label text on `--primary` |

## 3. Typography & Hierarchy
- **Primary Sans:** `Inter` (`--font-sans`) for navigation, prose, UI labels, and headings.
- **Monospace Data:** `JetBrains Mono` (`--font-mono`, loaded via `next/font/google`) with `tabular-nums` strictly for numerical outputs, byte/token counters, hashes, code snippets, keyboard shortcut hints, and tabular schedules—never as decorative eyebrow noise.
- **Editorial Measure:** Long-form prose capped at `65ch–72ch` (`max-w-prose` / `max-w-[70ch]`) with `text-wrap: balance` on headings and `text-wrap: pretty` on paragraphs.

## 4. Layout & Surface Rules
- **Hover Discipline:** Interactive card lift and border accentuation are gated behind `@media (hover: hover) and (pointer: fine)` via `.workbench-card` so touchscreens never trigger sticky hover states.
- **Overlay Scroll Containment:** Search modals and mobile drawers set `overscroll-behavior: contain` cleanly.
- **Legacy Engine Containment:** Legacy utility classes inside the 15 client engines (`src/components/tools/engines/`) are scoped exclusively inside `.tool-engine-host` while migrating toward semantic tokens (`bg-surface-1`, `bg-surface-2`, `border-border`, `text-foreground`).

## 5. Motion & Accessibility
- Global Framer Motion components respect OS preferences via `<MotionConfig reducedMotion="user">` and `useReducedMotion()`.
- Minimum `44px` touch targets on `<640px` screens (`.no-min-h` opt-out for inline input clear icons) and `16px` mobile input floor to prevent iOS zoom.
- Every form control must carry an explicit accessible label (`<label htmlFor>` or `aria-label`).
