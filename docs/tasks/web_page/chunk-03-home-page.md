# Chunk 03 — Home Page

## Goal
Build the daily overview and primary entry point. Users land here after signing in and can immediately see what to study, navigate into decks, and create new decks. The page should be fast to scan and action-oriented without being overwhelming.

---

## Prerequisite Chunks
- Chunk 01 (design system, layout shell, shared types)
- Chunk 02 (auth — user must be signed in to reach this page)

---

## Route
`/` (root, authenticated)

---

## Deliverables

### 1. Page Layout

```
┌──────────────────────────────────────────┐
│  AppNav                                  │
├──────────────────────────────────────────┤
│                                          │
│  Good morning, Alex           [+ Deck]   │  ← PageHeader
│                                          │
│  ┌──────┐ ┌──────┐ ┌──────┐ ┌────────┐  │  ← Stats row
│  │  12  │ │   4  │ │   3  │ │  🔥 5  │  │
│  │ Due  │ │ New  │ │Decks │ │ Streak │  │
│  └──────┘ └──────┘ └──────┘ └────────┘  │
│                                          │
│  ┌──────────────────────────────────┐    │
│  │  Study 12 due cards     [Study]  │    │  ← Primary action banner
│  └──────────────────────────────────┘    │
│                                          │
│  Your decks                              │  ← Section heading
│                                          │
│  ┌──────────────────────────────────┐    │
│  │  My Vocabulary          [Study]  │    │
│  │  120 cards · 8 due · 3 new  ··· │    │
│  ├──────────────────────────────────┤    │
│  │  GRE Prep               [Study]  │    │
│  │  45 cards · 0 due · 12 new  ··· │    │
│  └──────────────────────────────────┘    │
│                                          │
└──────────────────────────────────────────┘
```

### 2. AppNav
Uses the `AppNav` component from Chunk 01. Active route indicator on home if nav has multiple links.

### 3. Page Header
- Greeting: "Good morning, [first name]" — time-aware (morning / afternoon / evening)
- Right action: "+ Create deck" button (secondary)

### 4. Stats Row (`StatsRow.tsx`)
Four stat tiles in a horizontal row (2×2 grid on mobile):

| Stat | Label | Notes |
|---|---|---|
| Due cards | "Due today" | Count of cards due for review |
| New cards | "New" | Cards not yet studied |
| Total decks | "Decks" | |
| Current streak | "Day streak" | Fire emoji or icon prefix |

- Each tile: white surface, subtle border, `--radius-lg`, `--space-4` padding
- Stat number: `--font-size-2xl`, `--font-weight-bold`, `--color-text-primary`
- Label: `--font-size-sm`, `--color-text-secondary`
- Zero states: render "0" without alarm — just muted

API: `GET /api/stats` → `Stats` type from Chunk 01.

### 5. Primary Action Banner (`StudyBanner.tsx`)
Shown only when there are due cards:

```
┌──────────────────────────────────────────────────┐
│  You have 12 cards due today.     [Start review] │
└──────────────────────────────────────────────────┘
```

- Background: `--color-accent-subtle`
- Border: 1px `--color-accent` at 30% opacity
- Text: `--color-text-primary`
- "Start review" button links to the study page for all due cards (`/study/all` or a composite session)
- Hidden when due count is 0

### 6. Deck List (`DeckList.tsx` + `DeckRow.tsx`)

#### DeckRow layout
```
┌───────────────────────────────────────────────────┐
│  My Vocabulary                          [Study ▶] │
│  Build a broad English vocabulary                 │  ← description (optional)
│  120 cards  ·  8 due  ·  3 new  ·  Last: 2d ago  │  ← meta row
└───────────────────────────────────────────────────┘
                                               [···]  ← overflow menu, appears on hover
```

- Name: `--font-size-md`, `--font-weight-semibold`
- Description: `--font-size-sm`, `--color-text-secondary`, 1 line truncated
- Meta row: `--font-size-sm`, `--color-text-tertiary`, inline with `·` separators
- Due count highlighted if > 0: `--color-status-due` colored
- Study button: secondary, right-aligned, links to `/study/[id]`
- Deck row is itself clickable → navigates to `/decks/[id]`
- Overflow menu (···): Edit deck, Archive deck, Delete deck

#### Overflow Menu items
- Edit deck → opens inline rename or navigates to deck settings
- Delete deck → confirmation before deleting

#### API
`GET /api/decks` → `Deck[]`

### 7. Empty States

#### No decks
```
┌───────────────────────────────────────┐
│                                       │
│     You don't have any decks yet.     │
│     Create your first deck to start   │
│     building your vocabulary.         │
│                                       │
│          [+ Create first deck]        │
│                                       │
└───────────────────────────────────────┘
```
Centered, calm, no heavy illustration needed.

#### No due cards (all caught up)
Replace the study banner with:
```
  ✓  You're all caught up for today.
```
Short, quiet, positive — `--color-text-secondary`, no banner box needed.

### 8. Create Deck Flow
"+ Create deck" opens a small modal or inline drawer:
- Deck name field (required)
- Description field (optional)
- Create button

On success: new deck appears at top of list.

API: `POST /api/decks` → `Deck`

### 9. Loading State
While fetching stats and decks:
- Stats row: 4 skeleton tiles
- Deck list: 3 skeleton rows

---

## Acceptance Criteria
- [ ] Page loads and shows correct stats for the signed-in user
- [ ] Greeting is time-aware
- [ ] Study banner appears when due cards > 0 and links to the study page
- [ ] Study banner is absent when no due cards — replaced with "all caught up" message
- [ ] All user decks are listed
- [ ] Each deck row shows name, description, card counts, last reviewed
- [ ] Due count is visually highlighted when > 0
- [ ] Study button on each row navigates to the correct study route
- [ ] Clicking the deck row navigates to the deck page
- [ ] Overflow menu works for each deck row
- [ ] Create deck modal opens, submits, and adds the deck to the list
- [ ] Empty (no decks) state renders with a create action
- [ ] Loading state shows skeletons before data arrives
- [ ] Page is readable and usable on mobile

---

## Notes
- Sort decks by: decks with due cards first, then by most recently reviewed, then alphabetically
- Deck count in stats is the total, not just decks with due cards
- "All due cards" study session (Study banner) is a session aggregated across all decks — confirm API design with backend