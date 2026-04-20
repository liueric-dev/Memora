# Chunk 04 — Deck Page

## Goal
Build the single-deck view. Users can see all cards in a deck, understand its status at a glance, launch study, add cards, and manage individual cards including archiving. This page bridges deck management and study entry.

---

## Prerequisite Chunks
- Chunk 01 (design system, layout shell, shared types)
- Chunk 02 (auth)
- Chunk 03 (home page — deck navigation originates here)

---

## Route
`/decks/[id]`

---

## Deliverables

### 1. Page Layout

```
┌──────────────────────────────────────────────┐
│  AppNav                                      │
├──────────────────────────────────────────────┤
│  ← Home                                      │  ← breadcrumb
│                                              │
│  My Vocabulary                  [Study ▶]   │  ← deck name + primary action
│  Build a broad English vocabulary            │  ← description
│                                              │
│  ┌────┐  ┌────┐  ┌────┐  ┌────┐  ┌──────┐  │  ← stats row
│  │120 │  │ 8  │  │ 3  │  │ 5  │  │ 2d   │  │
│  │All │  │Due │  │New │  │Arch│  │Since │  │
│  └────┘  └────┘  └────┘  └────┘  └──────┘  │
│                                              │
│  [Study due (8)]  [+ Add card]  [Edit] [···] │  ← action row
│                                              │
│  ┌──────────────────────────────────────┐    │
│  │  Filter: [All ▾]  [Show archived ○] │    │  ← filter bar
│  └──────────────────────────────────────┘    │
│                                              │
│  ┌──────────────────────────────────────┐    │
│  │  ephemeral          Lasting a short… │    │  ← card row
│  │  adj.               [Due]   ✏️  📥 🗑│    │
│  ├──────────────────────────────────────┤    │
│  │  sanguine           Optimistic in…   │    │
│  │  adj.               [New]   ✏️  📥 🗑│    │
│  └──────────────────────────────────────┘    │
└──────────────────────────────────────────────┘
```

### 2. Breadcrumb
`← Home` → navigates back to `/`

### 3. Deck Header (`DeckHeader.tsx`)
- Deck name: `--font-size-xl`, `--font-weight-bold`
- Description: `--font-size-sm`, `--color-text-secondary` (optional, omit if empty)
- Primary action (right): "Study ▶" button — navigates to `/study/[id]`

### 4. Deck Stats Row
Five tiles (scroll horizontally on mobile if needed):

| Stat | Value | Notes |
|---|---|---|
| Total cards | totalCards | |
| Due | dueCards | highlight if > 0 with `--color-status-due` |
| New | newCards | highlight if > 0 with `--color-status-new` |
| Archived | archivedCards | muted, `--color-text-tertiary` |
| Last reviewed | relative time | "2 days ago", "Today", "Never" |

API: included in `GET /api/decks/[id]` response.

### 5. Action Row
Left-aligned row of actions below stats:
- **Study due (N)** — secondary button, only shown when dueCards > 0, links to `/study/[id]?mode=due`
- **+ Add card** — secondary button, opens Add Card modal
- **Edit** — ghost button, opens Edit Deck modal (name + description)
- **···** — overflow menu: Delete deck

### 6. Filter Bar (`CardFilterBar.tsx`)
- **Status filter dropdown**: All | New | Due | Learning | Reviewed (excludes Archived by default)
- **Show archived toggle**: off by default; when on, archived cards appear in list with muted styling

Filters are applied client-side if the full card list is loaded, or via query params if paginated.

### 7. Card List (`CardList.tsx` + `CardRow.tsx`)

#### CardRow layout (default)
```
┌───────────────────────────────────────────────────────┐
│  ephemeral              Lasting for a very short time  │
│  adj.                              [Due]  ✏️  📥  🗑   │
└───────────────────────────────────────────────────────┘
```

- Left column (40%): `front` (word) — `--font-weight-medium`; part of speech below in `--color-text-tertiary`
- Right column (60%): `back` truncated to 1 line — `--color-text-secondary`
- Bottom right: status badge + action icons (edit, archive, delete)
- Icons hidden by default, revealed on row hover

#### CardRow — Archived state
- Row opacity reduced (0.6) or text muted
- Status badge shows "Archived" in `--color-status-archived`
- Archive icon replaced with unarchive icon (↑ or similar)

#### Action icons on hover
| Icon | Action |
|---|---|
| ✏️ Edit | Opens inline edit form or edit modal |
| 📥 Archive / ↑ Unarchive | Toggles archived state |
| 🗑 Delete | Soft delete with confirmation |

#### API
`GET /api/decks/[id]/cards` → `Card[]`

### 8. Add Card Modal (`AddCardModal.tsx`)
Fields:
- Front (word) — required, text input
- Back (definition) — required, textarea
- Part of speech — optional, short text input

Submit: `POST /api/cards`
On success: new card appears at top of list with "New" badge.

### 9. Edit Deck Modal (`EditDeckModal.tsx`)
Fields:
- Deck name (pre-filled)
- Description (pre-filled)

Submit: `PATCH /api/decks/[id]`
On success: header updates in place.

### 10. Inline Card Edit
When edit icon is clicked on a card row:
- Row expands into an edit form (same pattern as extension popup Chunk 08)
- Front field, back field, cancel + save
- Submit: `PATCH /api/cards/[id]`
- On success: row updates in place

### 11. Archive Behavior
- Clicking archive on a card: optimistic UI — row moves to archived styling immediately
- API: `PATCH /api/cards/[id]` with `{ archived: true }`
- Archived cards hidden by default — appear when "Show archived" toggle is on
- Unarchive: same flow in reverse
- Archive does NOT delete — card remains in deck and in the database

### 12. Delete Card
- Click delete: show a brief confirmation inline ("Delete this card? Confirm / Cancel")
- On confirm: `DELETE /api/cards/[id]` — hard delete
- Row removed from list on success

### 13. Empty States

#### No cards in deck
```
  This deck has no cards yet.
  [+ Add your first card]
```

#### No cards matching filter
```
  No cards match this filter.
  [Clear filter]
```

### 14. Loading State
- Stats row: 5 skeleton tiles
- Card list: 5 skeleton rows

---

## Acceptance Criteria
- [ ] Page loads for a valid deck ID with correct name, description, stats
- [ ] Invalid deck ID shows a 404 or "not found" state
- [ ] Study button navigates to the study page for this deck
- [ ] "Study due" button is hidden when dueCards = 0
- [ ] Add card modal opens, submits, and adds card to list
- [ ] Edit deck modal opens, submits, and updates header
- [ ] Cards are listed with correct front, back, part of speech, and status
- [ ] Status filter filters the card list correctly
- [ ] Archived cards are hidden by default
- [ ] "Show archived" toggle reveals archived cards with muted styling
- [ ] Edit icon on a card row opens inline edit form
- [ ] Saving inline edit updates the row in place
- [ ] Archive icon toggles archived state with optimistic UI
- [ ] Unarchive restores the card to active status
- [ ] Delete shows confirmation and removes the card on confirm
- [ ] Empty state renders when no cards exist
- [ ] Loading state shows skeletons before data arrives
- [ ] Page is usable on mobile

---

## Notes
- Part of speech is populated by the extension and may be absent on manually created cards — omit the field gracefully if empty
- Source URL and source context from extension saves can be shown as a small metadata line on the card row or in an expanded view — design this as optional detail, not primary
- Deck delete (from overflow menu) should require confirmation and redirect to home on success