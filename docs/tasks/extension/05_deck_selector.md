# Chunk 05 — Deck Selector (Live Data)

## Goal
Replace the static mock deck selector from Chunk 04 with a fully functional component. Fetch the user's decks from the API, allow selecting a default deck, persist the selection in extension storage, and provide an action to create a new deck via the web app.

---

## Prerequisite Chunks
- Chunk 01 (API helpers, storage helpers, shared types)
- Chunk 04 (popup shell — deck selector placeholder exists)

---

## Deliverables

### 1. API Call — Fetch Decks (`src/shared/api.ts` addition)
```ts
getDecks(): Promise<Deck[]>
```
- Authenticated request using stored token
- Returns array of `Deck` objects `{ id: string, name: string }`
- Handle empty state (user has no decks yet)

### 2. DeckSelector Component (replace placeholder in `src/popup/components/DeckSelector.tsx`)

#### States

**Loading**
```
┌──────────────────────────────┐
│  Save to deck                │
│  ┌────────────────────────▼┐ │
│  │  Loading...              │ │  ← subtle loading text, no spinner needed
│  └─────────────────────────┘ │
└──────────────────────────────┘
```

**Populated (closed)**
```
┌──────────────────────────────┐
│  Save to deck                │
│  ┌────────────────────────▼┐ │
│  │  My Vocabulary           │ │
│  └─────────────────────────┘ │
└──────────────────────────────┘
```

**Dropdown open**
```
┌──────────────────────────────┐
│  Save to deck                │
│  ┌─────────────────────────┐ │
│  │  My Vocabulary       ✓  │ │  ← selected state
│  ├─────────────────────────┤ │
│  │  Spanish Words           │ │
│  ├─────────────────────────┤ │
│  │  GRE Prep                │ │
│  ├─────────────────────────┤ │
│  │  + Create new deck    ↗  │ │  ← footer action
│  └─────────────────────────┘ │
└──────────────────────────────┘
```

**No decks state**
```
┌──────────────────────────────┐
│  Save to deck                │
│  ┌────────────────────────▼┐ │
│  │  No decks yet            │ │
│  └─────────────────────────┘ │
│  Create your first deck ↗    │  ← link to web app
└──────────────────────────────┘
```

#### Behavior
- On mount: fetch decks from API
- If `defaultDeckId` exists in storage, pre-select matching deck
- If no `defaultDeckId` or stored deck no longer exists, select first deck
- On selection: update `defaultDeckId` in extension storage
- Dropdown closes on selection or outside click
- "Create new deck" → opens web app deck creation page in new tab
- Dropdown is keyboard navigable (arrow keys, Enter to select, Escape to close)

### 3. Storage Updates
Read/write `defaultDeckId` using the storage helpers from Chunk 01.

### 4. Error Handling
- API failure: show "Couldn't load decks" with a retry option
- Network offline: show "Offline" state gracefully

---

## Visual Details
- Dropdown menu: white surface, `--shadow-md`, `--radius-md`, soft border
- Selected deck row: checkmark icon on right, slightly bolder text
- "Create new deck" row: `--color-accent` text, external link icon, slightly separated from deck list by a border
- Chevron icon rotates 180° when dropdown is open (`--transition-fast`)
- Max dropdown height: ~200px with overflow scroll if many decks

---

## Acceptance Criteria
- [ ] Decks load from the API on popup open
- [ ] Currently selected deck name is shown in the trigger
- [ ] All user decks appear in the dropdown
- [ ] Selecting a deck updates extension storage immediately
- [ ] Selection persists on popup close and reopen
- [ ] "Create new deck" opens the correct web app URL in a new tab
- [ ] Empty state renders correctly with a helpful message
- [ ] Loading state is shown while fetching
- [ ] API error state renders with retry option
- [ ] Keyboard navigation works (arrow keys, Enter, Escape)

---

## Notes
- The selected deck is also used by the inline bubble (Chunk 13) — ensure the storage key is consistent
- If a user creates a deck in the web app while the popup is open, they will need to close/reopen the popup to see it — this is acceptable for MVP