# Chunk 15 — Polish, Accessibility & Cross-Browser QA

## Goal
Final pass across the entire extension. Audit contrast, focus behavior, keyboard navigation, zoom behavior, and visual consistency. Document and resolve any Firefox-specific tradeoffs. Ship a clean, accessible, polished MVP.

---

## Prerequisite Chunks
- All previous chunks (01–14 complete)

---

## Deliverables

### 1. Accessibility Audit

#### Contrast
Check all text/background pairings against WCAG AA (4.5:1 for small text, 3:1 for large):

| Element | Foreground | Background | Required |
|---|---|---|---|
| Primary text | `--color-text-primary` (#1A1917) | `--color-surface` (#FFF) | AA |
| Secondary text | `--color-text-secondary` (#6B6863) | `--color-surface` (#FFF) | AA |
| Tertiary text | `--color-text-tertiary` (#9E9A95) | `--color-surface` (#FFF) | AA — adjust if failing |
| Accent button text | white | `--color-accent` (#6366F1) | AA |
| Destructive text | `--color-destructive` (#E57373) | white | AA — adjust if failing |
| Saved label | `--color-success` (#66BB6A) | white | AA — adjust if failing |

Use a contrast checker tool (e.g., https://webaim.org/resources/contrastchecker/) on each pair. Adjust token values in `tokens.css` as needed.

#### Focus States
Every interactive element must have a visible, non-color-only focus indicator:
- Popup: all buttons, inputs, toggle, dropdown items, footer link
- Bubble: Save/Saved button, Close button

Apply a consistent focus ring:
```css
:focus-visible {
  outline: 2px solid var(--color-accent);
  outline-offset: 2px;
  border-radius: var(--radius-sm);
}
```
Remove `:focus` outline (replace with `:focus-visible` only — avoids mouse click outlines).

#### Screen Reader Smoke Test
Manually verify with VoiceOver (macOS) or NVDA (Windows):
- Popup login form is navigable and labels are read correctly
- Deck selector announces selected deck and available options
- Toggle announces state ("Inline definition bubble, on/off, switch")
- Recent saves list is navigable with arrow keys
- Inline bubble announces word + definition when it opens
- Bubble close and save buttons have meaningful labels

#### Keyboard-Only Flow
Test these flows without touching a mouse:
1. Open popup → Tab to sign in → sign in with keyboard
2. Open popup → Tab to deck selector → change deck with keyboard
3. Open popup → Tab to toggle → toggle with Space
4. Open popup → Tab to recent save row → Tab to reveal edit/delete → interact
5. On page → select word with keyboard → bubble appears → Tab to Save → press Enter → Tab to Close → press Enter

### 2. Zoom Behavior

Test popup and bubble at common browser zoom levels:

| Zoom | Expected |
|---|---|
| 100% | Baseline — all designs |
| 110% | Minor text reflow — acceptable |
| 125% | Popup scrolls if needed — acceptable |
| 150% | Popup scrollable, bubble may reposition — acceptable |

Fix any broken layouts at 125% that affect usability.

### 3. Visual Consistency Audit

Walk through every popup state and bubble state. Check:
- [ ] Spacing is consistent — all sections use the defined `--space-*` tokens
- [ ] Border radii are consistent across popup and bubble
- [ ] Font sizes and weights match the spec
- [ ] Shadows are consistent — popup uses `--shadow-popup`, bubble uses `--shadow-bubble`
- [ ] Color usage is consistent — accent appears only on interactive elements, not decoration
- [ ] Transitions are consistently calm — no jarring or bouncy animations

### 4. Firefox Compatibility

Test all features in Firefox (latest stable):

#### Known potential differences
| Feature | Chrome | Firefox | Resolution |
|---|---|---|---|
| `chrome.*` API | Native | Needs `browser.*` or polyfill | `webextension-polyfill` (added Chunk 01) |
| MV3 service worker | Supported | Background scripts preferred | Check if polyfill handles |
| `chrome.identity` | Supported | `browser.identity` (limited) | Document if Google OAuth differs |
| Shadow DOM | Supported | Supported | Should be identical |
| Content script injection | Works | Works | Verify manifest match patterns |

#### Firefox-specific steps
1. Load the extension in Firefox via `about:debugging`
2. Run the full end-to-end flow
3. Document any failing features in `docs/firefox-tradeoffs.md`
4. For each failure: propose fix, workaround, or defer-to-post-MVP decision

### 5. Edge Cases & Regression Checklist

Run through these specific scenarios manually:

**Popup**
- [ ] Popup opens on a page where content script is blocked (chrome:// pages) — popup still works
- [ ] User has 0 decks — empty state renders, "Create deck" link works
- [ ] User has 0 saves — empty state renders correctly
- [ ] User has exactly 1 or 2 saves — list renders without gaps or broken layout
- [ ] Long deck name in selector — truncates cleanly
- [ ] Very long word in recent saves — truncates cleanly
- [ ] Rapid open/close of popup — no stale state shown
- [ ] Signing out (if implemented) — returns to login screen cleanly

**Inline Bubble**
- [ ] Selected word is a proper noun — bubble still renders
- [ ] Selected word has no dictionary entry — "No definition found" state
- [ ] Word selected on a page with heavy CSS (e.g., NYT, Medium) — bubble style is isolated
- [ ] Word selected inside an `<input>` or `<textarea>` — bubble does not appear (skip form fields)
- [ ] Word selected inside an iframe — bubble does not crash (iframes are out of scope for MVP, graceful skip)
- [ ] Very fast repeated selections — no duplicate bubbles, no memory leaks
- [ ] Page scrolled significantly before selection — bubble positions correctly relative to viewport

### 6. Performance Check
- [ ] Bubble appears within ~300ms of word selection on a typical page
- [ ] Popup opens within ~200ms
- [ ] No janky scroll or reflow when bubble is present
- [ ] Content script bundle size is reasonable (< 100KB ideally)
- [ ] No console errors on clean usage flows

### 7. Final Docs

Create or update:
- `README.md` — how to build, load, and test the extension locally
- `docs/firefox-tradeoffs.md` — any Firefox differences found and decisions made
- `docs/decisions.md` — API choices (definition source, auth approach) and rationale
- `docs/post-mvp.md` — features intentionally deferred (multi-word saves, inline deck switch, real-time popup sync after bubble save, etc.)

---

## Acceptance Criteria
- [ ] All interactive elements pass WCAG AA contrast
- [ ] All interactive elements have visible focus states
- [ ] Full keyboard-only flows work for popup and bubble
- [ ] Extension works at 125% zoom without broken layouts
- [ ] Visual consistency audit passes with no regressions
- [ ] Firefox loads and runs the extension (or failures are documented)
- [ ] All edge cases in the regression checklist pass
- [ ] Bubble appears quickly and smoothly on real pages
- [ ] No console errors during normal usage
- [ ] README, decisions.md, and firefox-tradeoffs.md are written

---

## Notes
- This chunk is about verification and polish, not new features
- If a bug found here is significant, create a separate fix task rather than expanding this chunk's scope
- A calm, reliable, and accessible MVP is the goal — do not add any new features in this chunk