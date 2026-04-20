# Memora Web App — Chunk Index

## Overview
6 sequential execution chunks for the Memora web app MVP.

---

## Execution Order

| Chunk | File | Description | Prerequisites |
|---|---|---|---|
| 01 | `chunk-01-scaffold-design-system.md` | Project setup, design tokens, primitive UI components, shared types, layout shell | None |
| 02 | `chunk-02-login-register.md` | Login and register page, auth API, auth context/routing | 01 |
| 03 | `chunk-03-home-page.md` | Home dashboard, stats row, study banner, deck list, create deck | 01, 02 |
| 04 | `chunk-04-deck-page.md` | Single deck view, card list, archive behavior, add/edit/delete card | 01, 02, 03 |
| 05 | `chunk-05-study-page.md` | Study session, card reveal, FSRS grade buttons, session complete | 01, 02, 03, 04 |
| 06 | `chunk-06-polish-qa.md` | Responsive audit, accessibility, nav/routing, error states, visual consistency | 01–05 |

---

## Dependency Graph

```
01 → 02 → 03 → 04 → 05 → 06
```

This task is more linear than the extension — each page builds on navigation and auth patterns from the previous chunk. However, Chunks 03, 04, and 05 can proceed in parallel once 01 and 02 are stable, if split across multiple developers.

---

## Key Decisions to Confirm Before Starting

| Chunk | Decision needed |
|---|---|
| 01 | Framework choice: Next.js App Router vs Vite + React |
| 01 | CSS approach: CSS Modules vs Tailwind (mapped to tokens) |
| 02 | Auth token storage: httpOnly cookie vs localStorage |
| 02 | Google OAuth implementation: backend redirect vs frontend popup |
| 03 | "Study all due" session: confirm API endpoint for cross-deck session |
| 05 | FSRS review API: confirm endpoint, payload shape, and response |

---

## Shared with Browser Extension

The design token values in Chunk 01 (`tokens.css`) should be reconciled with the extension's token file. Both surfaces are the same product — tokens should match unless there's a deliberate reason to diverge (e.g., the extension uses slightly smaller type sizes for the popup context).