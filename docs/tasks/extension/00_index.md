# Memora Extension — Chunk Index

## Overview
15 sequential execution chunks for the Memora browser extension MVP.
Each chunk is independently testable and has explicit prerequisite declarations.

---

## Execution Order

| Chunk | File | Description | Prerequisites |
|---|---|---|---|
| 01 | `01-scaffold.md` | Project scaffold, manifest, shared types, storage/API helpers | None |
| 02 | `02-design-tokens.md` | CSS tokens, base styles, shared component styles | 01 |
| 03 | `03-auth-login.md` | Login screen, email/password + Google auth, token storage | 01, 02 |
| 04 | `04-popup-shell.md` | Signed-in popup layout with all sections (static/mock data) | 01, 02, 03 |
| 05 | `05-deck-selector.md` | Deck selector with live API data, persist selection | 01, 04 |
| 06 | `06-bubble-toggle.md` | Wire toggle to storage, content script reads preference | 01, 04 |
| 07 | `07-recent-saves.md` | Recent saves with live data, hover state with icon reveal | 01, 04 |
| 08 | `08-inline-edit.md` | Inline edit form for a recent save row | 07 |
| 09 | `09-delete-undo.md` | Soft delete with undo banner and auto-dismiss | 07 |
| 10 | `10-content-script.md` | Content script infra: selection listeners, message passing, background stubs | 01, 06 |
| 11 | `11-bubble-render.md` | Bubble component, Shadow DOM injection, positioning | 02, 10 |
| 12 | `12-definition-lookup.md` | Wire definition API to bubble, loading/error states | 10, 11 |
| 13 | `13-bubble-save.md` | Save button wired to API, saved state, metadata capture | 10, 11, 12 |
| 14 | `14-bubble-dismiss.md` | All dismiss triggers, disabled state, focus management | 06, 11, 13 |
| 15 | `15-polish-qa.md` | Accessibility audit, zoom, Firefox compat, regression testing | 01–14 |

---

## Parallel Tracks (after Chunk 04)

Chunks 05–09 (popup features) and Chunks 10–14 (content script / bubble) can proceed in parallel:

```
01 → 02 → 03 → 04 ─┬─ 05 → 06 → 07 → 08 → 09 ─┐
                    └─ 10 → 11 → 12 → 13 → 14 ─┘
                                                  └→ 15
```

---

## Key Decisions Each Chunk Owner Should Confirm
- **Chunk 03**: Google OAuth redirect URI — coordinate with backend/web app team
- **Chunk 05**: Deck creation URL in the web app
- **Chunk 12**: Definition API choice (internal endpoint vs Free Dictionary API fallback)
- **Chunk 13**: Card creation API endpoint and field names — confirm match with `docs/data_model.md`
- **Chunk 15**: Firefox support decision — ship now or defer to post-MVP