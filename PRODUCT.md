# TTech — Product Truth & Surface Architecture

## What TTech Is
TTech (`https://www.ttech.bond`) is a client-first digital workbench providing **435 browser-executed utilities** across 15 domains alongside technical & mathematical reference guides. Files, calculations, cryptographic operations, and document transforms execute locally inside the user's browser without account registration, quotas, watermarks, or server uploads.

## Core Visitor Modes
TTech serves three distinct user intents that require tailored layouts and information density:

1. **Persuade & Discover (`/`, `/tools`, `/categories`, `/category/[slug]`)**
   - Visitors arrive to locate the right utility immediately (`Ctrl+K` command search, header search bar, or categorized directory) and trust that execution is local, accurate, and fast.
   - Anti-goal: Marketing fluff, pulsing fake-telemetry dots, grid-spotlight clichés, and endless walls of 400+ ungrouped cards before users can orient.

2. **Operate (`/tools/[slug]`)**
   - Visitors arrive to perform a concrete computation, conversion, validation, or file operation immediately.
   - Primary workspace must dominate above the fold with explicit labeled inputs, monospace tabular readouts, inline reset/copy feedback, and clear error states. Reference formulas and FAQs belong below in progressive disclosure sections—not surrounding the workspace in 11 competing cards.

3. **Read (`/blog`, `/blog/[slug]`)**
   - Visitors arrive to understand formulas, standards, schemas, and troubleshooting workflows.
   - Editorial typography rules: 65–75ch reading measure, high-contrast prose (`#D4D8DF` on `#0B0D0E`), clear typographic hierarchy, and single-pass related links without duplicate side/bottom grids.

## Binding Constraints
- **Framework:** Next.js 14 App Router, React 18, TypeScript strict mode, Tailwind CSS 3.4, Framer Motion.
- **Scale:** 990+ statically pre-rendered/SSG routes built cleanly under `npm run build` and validated by `npm test` (`verify-inventory`, `test-document-converters`, `verify-seo`, `audit-engines`).
- **SEO / GEO / AEO Integrity:** JSON-LD schemas, `.aeo-answer-capsule`, `llms.txt`, and technical documentation blocks remain intact and semantically structured.
- **Accessibility:** WCAG 2.2 AA contrast, associated `<label htmlFor>` inputs, keyboard navigation, and full `prefers-reduced-motion` compliance.
