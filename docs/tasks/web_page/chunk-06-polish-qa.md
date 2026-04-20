# Chunk 06 — Polish, Responsive Design & Cross-Cutting QA

## Goal
Final pass across all four pages. Audit visual consistency, responsive behavior, accessibility, navigation flows, and empty/error states. Ensure the product feels complete, calm, and polished as a whole — not just page by page.

---

## Prerequisite Chunks
- All previous chunks (01–05 complete)

---

## Deliverables

### 1. Responsive Audit

Test every page at these breakpoints:

| Breakpoint | Width | Target |
|---|---|---|
| Mobile S | 375px | iPhone SE |
| Mobile L | 430px | iPhone Pro Max |
| Tablet | 768px | iPad / landscape phone |
| Desktop | 1280px | Standard laptop |
| Wide | 1440px | Large monitor |

#### Home page
- [ ] Stats row: 2×2 grid on mobile, single row on desktop
- [ ] Deck list: full-width rows on mobile, max-width constrained on desktop
- [ ] Study banner: stacked on mobile (text above button)
- [ ] Create deck button: accessible tap target on mobile

#### Login page
- [ ] Auth card: full-width with margin on mobile, max 400px centered on desktop
- [ ] Fields: full-width in both contexts

#### Deck page
- [ ] Stats row: 3-column or scroll on mobile
- [ ] Action row: wraps or scrolls on narrow screens
- [ ] Card rows: front/back truncate gracefully on mobile
- [ ] Filter bar: compact on mobile

#### Study page
- [ ] Card: full-width minus padding on mobile
- [ ] Grade buttons: full-width stacked or 2×2 grid on narrow screens
- [ ] Header: deck name truncates if long

### 2. Accessibility Audit

#### Contrast (WCAG AA minimum)
Check all text/background pairs using a contrast tool:

| Element | Required ratio |
|---|---|
| Primary text on surface | 4.5:1 |
| Secondary text on surface | 4.5:1 (adjust token if failing) |
| Tertiary text on surface | 4.5:1 (adjust or avoid using for essential info) |
| Accent button text (white on indigo) | 4.5:1 |
| Status badge text on subtle backgrounds | 4.5:1 |
| Destructive text | 4.5:1 |

#### Focus states
Every interactive element must have a visible `:focus-visible` ring:
- [ ] All buttons
- [ ] All inputs
- [ ] Toggle
- [ ] Dropdown items
- [ ] Card rows (when keyboard-navigable)
- [ ] Nav links
- [ ] Breadcrumb links

#### Keyboard navigation flows
Test these without touching a mouse:
1. Login → sign in → land on home
2. Home → Tab to deck → Enter to open deck page
3. Deck page → Tab to Study button → Enter → study page loads
4. Study page → Space to reveal → 1–4 to grade → reach completion
5. Completion → Tab to "Back to deck" → Enter → return to deck page

#### Screen reader smoke test (VoiceOver or NVDA)
- [ ] Page headings (`h1`, `h2`) create logical outline
- [ ] Stats tiles announce label + value
- [ ] Card rows in deck page are navigable and announce front + back
- [ ] Study card announces current card front
- [ ] Grade buttons announce their label and purpose
- [ ] Modals (Add card, Edit deck) trap focus correctly and are dismissible with Escape

### 3. Navigation & Routing Audit

Verify all navigation links work correctly:

| From | Action | Expected destination |
|---|---|---|
| Home | Click deck name | `/decks/[id]` |
| Home | Click Study on deck row | `/study/[id]` |
| Home | Click Study banner | `/study/all` |
| Deck page | Click ← Home breadcrumb | `/` |
| Deck page | Click Study | `/study/[id]` |
| Study page | Click ← [Deck name] | `/decks/[id]` |
| Study complete | Click Back to deck | `/decks/[id]` |
| Study complete | Click Study again | Re-load `/study/[id]` |
| Any page | Sign out from nav | `/login` |
| `/login` (authenticated) | Any visit | Redirect to `/` |
| Protected route (unauthenticated) | Any visit | Redirect to `/login` |

### 4. Error & Edge State Audit

#### Network / API failures
Every page that fetches data should have a handled error state:
- [ ] Home: stats fail → show dashes or "–"
- [ ] Home: deck list fails → show error message + retry
- [ ] Deck page: deck not found → show 404 state ("This deck doesn't exist")
- [ ] Deck page: card list fails → show error + retry
- [ ] Study page: session fetch fails → show error + "Go back" link
- [ ] Study page: review submit fails → show inline error, allow retry (do not lose card)
- [ ] Add card modal: submit fails → show error, keep modal open

#### Empty states (verify all render)
- [ ] Home: no decks
- [ ] Home: no due cards ("all caught up")
- [ ] Deck page: no cards in deck
- [ ] Deck page: no cards matching filter
- [ ] Study page: 0 cards due (goes to complete immediately)

#### Long content
- [ ] Very long deck name: truncates in nav, header, deck row
- [ ] Very long card front: wraps gracefully in card row and study card
- [ ] Very long card back: truncates in deck page row; wraps in study card
- [ ] Deck with 0 cards: stats show 0s without broken layout
- [ ] Deck with 100+ cards: card list handles without layout break (pagination or scroll)

### 5. Visual Consistency Audit

Walk every page and check:
- [ ] Consistent use of `--space-*` tokens (no magic numbers)
- [ ] Consistent border radius across cards, modals, buttons
- [ ] Consistent shadow usage — pages use `--shadow-sm` or none; modals use `--shadow-lg`
- [ ] Status badges look identical on home (deck row) and deck page (card row)
- [ ] Buttons have consistent sizing and padding at each variant/size
- [ ] Typography scale is used consistently — no ad-hoc font sizes
- [ ] Color usage is restrained — accent only on interactive elements, not decoration
- [ ] All transitions are calm — no bouncy easing, nothing over 250ms

### 6. Design Language Alignment with Extension

Verify the web app and browser extension share the same visual foundation:
- [ ] Same token values (compare `tokens.css` in both codebases)
- [ ] Same Inter font at comparable sizes
- [ ] Same button styles at comparable sizes
- [ ] Same badge/chip styles for card status
- [ ] Same toggle component appearance

If any tokens have diverged, reconcile them and update both codebases.

### 7. Performance Spot Check
- [ ] Home page loads in < 2s on a simulated 4G connection
- [ ] Study page first card is visible in < 1.5s
- [ ] No layout shift (CLS) on page load
- [ ] Images/icons are not blocking render
- [ ] No console errors on any page during normal usage flows

### 8. Final Documentation

Create or update:
- `README.md` — how to run locally, env vars needed, API base URL config
- `docs/design-tokens.md` — token reference shared with extension team
- `docs/routes.md` — route map with auth requirements noted
- `docs/post-mvp.md` — intentionally deferred features:
  - Card tagging
  - Deck sharing
  - Study stats / history charts
  - Bulk card operations
  - Import (Anki, CSV)
  - Dark mode

---

## Acceptance Criteria
- [ ] All pages render without layout breaks at 375px and 1280px
- [ ] All text passes WCAG AA contrast
- [ ] All interactive elements have visible focus states
- [ ] Full keyboard-only navigation works across all core flows
- [ ] All navigation links route correctly
- [ ] All error states are handled and render cleanly
- [ ] All empty states render with helpful messages and actions
- [ ] Long content doesn't break any layout
- [ ] Visual consistency audit passes with no regressions
- [ ] Token values match browser extension (or divergences are intentional and documented)
- [ ] No console errors on clean usage flows
- [ ] README and docs are updated

---

## Notes
- This chunk is verification and polish only — no new features
- If a significant bug is found, create a separate fix task rather than expanding this chunk
- The product should feel like a single coherent thing, not four separate pages stitched together