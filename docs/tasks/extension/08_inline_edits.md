# Chunk 08 — Recent Saves: Inline Edit (State 1.4)

## Goal
Wire up the edit icon from Chunk 07 to expand the row into an inline edit form. Allow the user to update the word and definition, then save or cancel. Changes are persisted to the API.

---

## Prerequisite Chunks
- Chunk 07 (hover state with edit icon rendered)

---

## Deliverables

### 1. API Call — Update Card (`src/shared/api.ts` addition)
```ts
updateCard(cardId: string, updates: Partial<Pick<Card, 'front' | 'back'>>): Promise<Card>
```
- Authenticated PATCH request
- Returns updated card
- Only `front` (word) and `back` (definition) are editable in the popup — other fields are read-only here

### 2. Inline Edit Form (within `RecentSaves.tsx`)
When the user clicks the edit icon on a row, that row expands into an edit form **in place** (no modal, no navigation).

#### Edit form layout
```
├──────────────────────────────┤
│  Word                        │  ← label, text-xs, text-secondary
│  ┌────────────────────────┐  │
│  │  ephemeral             │  │  ← pre-filled, editable input
│  └────────────────────────┘  │
│                              │
│  Definition                  │  ← label
│  ┌────────────────────────┐  │
│  │  Lasting for a short   │  │  ← pre-filled, textarea (2 rows)
│  │  time                  │  │
│  └────────────────────────┘  │
│                              │
│  [Cancel]        [Save]      │  ← right-aligned, Save is btn-primary
├──────────────────────────────┤
```

#### Behavior
- Clicking edit icon: row transitions to edit form, word field is auto-focused
- Cancel: discard changes, return to row display state (`--transition-fast`)
- Save: 
  - Disable inputs and show loading state on Save button
  - Call `updateCard` API
  - On success: update local state, return to row display with new values
  - On failure: show inline error ("Couldn't save — try again"), keep form open
- Pressing Escape while editing: cancel (same as Cancel button)
- Only one row can be in edit state at a time — opening a second cancels the first

#### Validation
- Word field: required, non-empty
- Definition field: required, non-empty
- If either is empty, disable Save button

### 3. State Management
Track `editingCardId: string | null` in `RecentSaves` component state. When a row's ID matches `editingCardId`, render the edit form instead of the display row.

---

## Visual Details
- Form background: `--color-surface-alt` to distinguish from display rows
- Input and textarea: use base `.input` styles from Chunk 02
- Textarea: `resize: none`, 2 visible rows
- Cancel button: `btn-ghost`
- Save button: `btn-primary`, compact sizing
- Error message: text-sm, `--color-destructive`, below the Save button
- Form padding: `--space-3` vertical, `--space-4` horizontal
- Row-to-form transition: height expands smoothly (`--transition-medium`)

---

## Acceptance Criteria
- [ ] Clicking the edit icon expands the row into an edit form
- [ ] Word and definition fields are pre-filled with current values
- [ ] Word field receives focus automatically
- [ ] Cancel discards changes and returns to display state
- [ ] Escape key cancels edit
- [ ] Save button is disabled when either field is empty
- [ ] Clicking Save calls the update API
- [ ] Save button shows loading state during request
- [ ] Successful save updates the row display with new values
- [ ] API failure shows an inline error without closing the form
- [ ] Only one row can be in edit state at a time
- [ ] Edit form is keyboard navigable (Tab between fields, Enter to save)

---

## Notes
- If a desired change is complex (e.g., changing the deck, editing metadata), the form should not try to accommodate it — instead show a "More options →" link that opens the card in the web app
- Keep the form intentionally minimal: word and definition only
- This form is not a replacement for the full edit experience in the web app