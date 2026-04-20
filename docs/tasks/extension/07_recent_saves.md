# Chunk 07 — Recent Saves: Display & Hover State (States 1.2 + 1.3)

## Goal
Replace the static mock recent saves list with live data fetched from the API. Implement hover state revealing edit and delete icon buttons per row. No edit or delete functionality yet — those come in Chunks 08 and 09.

---

## Prerequisite Chunks
- Chunk 01 (API helpers, shared types)
- Chunk 04 (recent saves section placeholder exists)

---

## Deliverables

### 1. API Call — Fetch Recent Saves (`src/shared/api.ts` addition)
```ts
getRecentCards(limit: number): Promise<Card[]>
```
- Authenticated request
- Returns most recent `limit` cards for the current user, sorted descending by `createdAt`
- For the popup, always call with `limit: 3`

### 2. RecentSaves Component (replace placeholder in `src/popup/components/RecentSaves.tsx`)

#### Default row (no hover)
```
┌──────────────────────────────┐
│  Recent saves                │  ← section header
├──────────────────────────────┤
│  ephemeral    adv.           │  ← word (font-medium) + POS (text-xs, tertiary)
│  Lasting for a short time    │  ← definition (text-sm, secondary)
├──────────────────────────────┤
│  sanguine     adj.           │
│  Optimistic in difficult...  │
├──────────────────────────────┤
│  mellifluous  adj.           │
│  Sweet or musical sounding   │
└──────────────────────────────┘
```

#### Row on hover (State 1.3)
```
├──────────────────────────────┤
│  ephemeral    adv.    ✏️ 🗑️  │  ← soft bg, edit + delete icons appear
│  Lasting for a short time    │
├──────────────────────────────┤
```
- Soft background: `--color-surface-alt`
- Edit icon: pencil, `--color-text-secondary`
- Delete icon: trash, `--color-destructive`
- Icons fade in: `opacity: 0 → 1`, `--transition-fast`
- Icons are `btn-ghost` with tight padding, icon-only (no label)
- Icons are keyboard reachable via Tab when row is focused

### 3. Loading State
While fetching:
- Show 3 placeholder skeleton rows (gray animated shimmer blocks)
- Skeleton matches the height of a real row

### 4. Empty State
If no saves yet:
```
┌──────────────────────────────┐
│  Recent saves                │
│                              │
│  No saves yet.               │  ← text-sm, text-secondary, centered
│  Highlight a word to start.  │
│                              │
└──────────────────────────────┘
```

### 5. Error State
If API call fails:
```
│  Couldn't load recent saves. │
│  Retry                       │  ← text-accent link
```

### 6. Truncation
- Word: truncate at ~20 chars (rare, but handle gracefully)
- Definition: truncate to 1 line with ellipsis on small definitions
- Part of speech: show as-is, it's short by nature

---

## Acceptance Criteria
- [ ] Recent saves fetch from API on popup open
- [ ] Up to 3 most recent cards are shown
- [ ] Each row shows: word, part of speech, short definition
- [ ] Loading state shows skeleton rows during fetch
- [ ] Empty state renders correctly
- [ ] Error state renders with retry option
- [ ] Hovering a row shows soft background highlight
- [ ] Edit and delete icons appear on hover
- [ ] Icons fade in smoothly
- [ ] Icons are keyboard accessible
- [ ] Long words and definitions are truncated cleanly

---

## Notes
- Edit and delete icons are visible on hover but **non-functional** in this chunk — clicking them does nothing yet
- Wire up edit in Chunk 08, delete/undo in Chunk 09
- Part of speech may be `undefined` for older cards — handle gracefully (omit the field, don't show "undefined")