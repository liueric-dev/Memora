# Chunk 09 — Recent Saves: Soft Delete & Undo (State 1.5)

## Goal
Wire up the delete icon from Chunk 07. Implement soft delete with a temporary undo banner. Deletion is reversible within a short window before being committed to the backend.

---

## Prerequisite Chunks
- Chunk 07 (hover state with delete icon rendered)

---

## Deliverables

### 1. API Calls (`src/shared/api.ts` additions)
```ts
// Soft delete — marks card as deleted but does not permanently remove
deleteCard(cardId: string): Promise<void>

// Undo soft delete — restores a recently deleted card
restoreCard(cardId: string): Promise<Card>
```

### 2. Delete Flow

#### Step 1 — Immediate UI removal
When the user clicks the delete icon:
- Remove the row from the visible list immediately (optimistic UI)
- Store the deleted card in local state (`deletedCard: Card | null`)
- Show the undo banner (see below)
- Start a 5-second countdown timer

#### Step 2 — Commit or restore
- If timer expires without undo: call `deleteCard` API, clear `deletedCard` from state
- If user clicks Undo before timer: call `restoreCard` API, re-insert the card at its original position in the list, dismiss the banner

#### Step 3 — Error handling
- If `deleteCard` fails: silently log (the card is already gone from the user's view — do not re-show it or alarm the user at this stage)
- If `restoreCard` fails: show brief error in the banner area ("Couldn't undo — check the web app"), then dismiss

### 3. Undo Banner (`src/popup/components/UndoBanner.tsx`)

```
┌──────────────────────────────┐
│  "ephemeral" removed   Undo  │
└──────────────────────────────┘
```

- Full-width banner
- Anchored to the bottom of the recent saves section (or top of footer)
- Left: `"[word]" removed` — text-sm
- Right: `Undo` — text-sm, text-accent, clickable
- Auto-dismisses after 5 seconds
- Subtle fade-in on appear, fade-out on dismiss (`--transition-medium`)
- Background: `--color-surface-alt`, border-top: `1px solid var(--color-border)`
- Do not use red/destructive color — keep it calm and informational

#### Timer behavior
- Banner shows a passive progress indicator (optional: thin line along the bottom edge depleting over 5 seconds)
- Timer resets if another delete happens while one banner is showing (only one delete at a time in MVP)
- Clicking Undo halts the timer and dismisses the banner

### 4. State Management
Track in `RecentSaves` component:
```ts
deletedCard: Card | null;      // the card pending commit
deleteTimer: ReturnType<typeof setTimeout> | null;
```
Clean up timer in `useEffect` cleanup to prevent memory leaks.

### 5. List Behavior During Deletion
- With 3 cards: deleting one leaves 2 rows (do not auto-fetch a 4th card to fill the gap in MVP)
- After undo: card re-appears at its original position
- After confirmed delete: list shows 2 (or fewer) rows with correct empty state if all are deleted

---

## Acceptance Criteria
- [ ] Clicking delete immediately removes the row from the visible list
- [ ] Undo banner appears with the deleted word's name
- [ ] Banner auto-dismisses after 5 seconds
- [ ] Clicking Undo restores the card to its original position
- [ ] After the timer expires, `deleteCard` is called on the API
- [ ] Undo after timer expiry is no longer possible (banner is gone)
- [ ] Banner appearance and dismissal are animated smoothly
- [ ] Only one pending deletion can exist at a time
- [ ] Restore failure shows a brief, calm error message
- [ ] Timer is cleaned up properly on component unmount

---

## Notes
- "Soft delete" means the card is flagged as deleted server-side but not permanently purged — consistent with the web app deletion model
- The 5-second window is a UX convention, not a strict requirement — adjust if backend constraints differ
- Do not implement multi-undo or a deletion history in this MVP