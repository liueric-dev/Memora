# Chunk 05 — Study Page

## Goal
Build the distraction-free card review experience. This is the core product loop — the page a user spends the most time on. It must feel calm, focused, and satisfying. The FSRS grading flow must be clear and easy to use.

---

## Prerequisite Chunks
- Chunk 01 (design system, shared types)
- Chunk 02 (auth)
- Chunk 03 (home page — entry points to study)
- Chunk 04 (deck page — entry points to study)

---

## Routes
- `/study/[deckId]` — study a specific deck
- `/study/[deckId]?mode=due` — study only due cards in a deck
- `/study/all` — study due cards across all decks (from home banner)

---

## Deliverables

### 1. Page Layout Philosophy
- Minimal header only — no AppNav sidebar or heavy chrome
- All attention on the card
- Constrained max width (~560px) centered on desktop
- Generous vertical whitespace around the card
- Mobile: full-width card, well-padded

```
┌──────────────────────────────────────┐
│  ← My Vocabulary         3 / 12     │  ← minimal header
├──────────────────────────────────────┤
│                                      │
│                                      │
│  ┌────────────────────────────────┐  │
│  │                                │  │
│  │                                │  │
│  │         ephemeral              │  │  ← front of card
│  │                                │  │
│  │                                │  │
│  └────────────────────────────────┘  │
│                                      │
│         [Show answer]                │  ← single CTA
│                                      │
└──────────────────────────────────────┘
```

### 2. Study Header (`StudyHeader.tsx`)
- Left: "← [Deck name]" — back link to `/decks/[id]` or `/` for all-decks session
- Right: progress indicator — "3 / 12" cards reviewed this session
- No other navigation — keep it minimal

### 3. Session Initialization

On mount, fetch the study session:
```ts
GET /api/study/[deckId]?mode=due|all
→ StudySession { cards: Card[], totalDue, totalNew }
```

Cards are ordered by the FSRS algorithm (backend responsibility).
If no cards are available, skip directly to the Session Complete state.

### 4. Card Area (`StudyCard.tsx`)

The card is the dominant visual element.

#### Card styling
- White surface, `--shadow-md`, `--radius-xl`
- Large comfortable padding: `--space-10` or more
- Minimum height: 200px (grows with content)
- Front text: `--font-size-xl`, `--font-weight-medium`, centered
- Back text: `--font-size-md`, `--color-text-secondary`, centered, revealed after flip

#### Front state
```
┌─────────────────────────────────┐
│                                 │
│                                 │
│          ephemeral              │  ← front (word)
│                                 │
│                                 │
└─────────────────────────────────┘

           [Show answer]           ← primary button, centered below card
```

#### Revealed state (after "Show answer")
```
┌─────────────────────────────────┐
│                                 │
│          ephemeral              │  ← front stays visible
│  ─────────────────────────────  │  ← subtle divider
│  adj. Lasting for a very short  │  ← back (definition)
│  time; transient.               │
│                                 │
└─────────────────────────────────┘

  [Again]   [Hard]   [Good]   [Easy]   ← grade buttons
```

### 5. Show Answer Interaction
- Button: "Show answer" — primary, centered below card
- Clicking reveals the back of the card with a subtle fade or slide transition
- Back content fades in: `opacity 0 → 1`, `--transition-medium`
- Grade buttons replace the "Show answer" button after reveal

### 6. Grade Buttons (`GradeButtons.tsx`)

Four buttons shown after reveal:

| Label | Meaning | Style |
|---|---|---|
| Again | Failed — reset | Subtle rose, `--color-destructive` tint |
| Hard | Correct with difficulty | Muted secondary |
| Good | Correct | Secondary |
| Easy | Effortless | Subtle green, `--color-success` tint |

Layout: 4 equal-width buttons in a row, gap between them.

On click:
1. Submit grade: `POST /api/study/review` `{ cardId, grade, reviewedAt }`
2. Advance to next card
3. If last card: show Session Complete state

Keyboard shortcuts (optional but good):
- `1` = Again, `2` = Hard, `3` = Good, `4` = Easy
- `Space` = Show answer

### 7. Card Transition
When advancing to the next card after grading:
- Current card slides out left or fades out
- Next card fades in
- Keep transition fast and calm: `--transition-medium` (150ms)
- Do not use dramatic flip animations

### 8. Progress Indicator
- Text format: "3 / 12" in the header
- Optionally: a thin progress bar below the header (`width: 3/12 * 100%`)
- Progress bar: `--color-accent`, `--transition-medium` on width change

### 9. Session Complete State (`SessionComplete.tsx`)

Shown after the last card is graded (or if session starts with 0 cards).

```
┌──────────────────────────────────────┐
│  ← My Vocabulary                     │
├──────────────────────────────────────┤
│                                      │
│                                      │
│          ✓ Session complete          │  ← calm, not flashy
│                                      │
│       You reviewed 12 cards.         │
│                                      │
│                                      │
│  [Back to deck]   [Study again]      │
│                                      │
│  Or open another deck:               │
│  My Vocabulary · GRE Prep · ...      │  ← other deck links, subtle
│                                      │
└──────────────────────────────────────┘
```

#### Completion state details
- Checkmark icon: large, `--color-success`, not animated or bouncy
- Message: calm, single sentence — "You reviewed 12 cards."
- "Back to deck" → `/decks/[id]`
- "Study again" → re-initializes session for same deck
- "Open another deck" → list of other decks as subtle text links
- If 0 cards (nothing to study): "You're all caught up — nothing due right now."

#### API call for "Study again"
Re-fetch the session: `GET /api/study/[deckId]`

### 10. Empty Session (No Cards Due)
If the session fetch returns 0 cards immediately:
- Go straight to Session Complete state
- Message: "Nothing due right now — great work." or "No cards to study in this deck yet."
- Offer "Add cards" link if the deck is empty

---

## State Machine

```
LOADING
  ↓ (session fetch success, cards > 0)
FRONT_VISIBLE
  ↓ (click "Show answer")
BACK_REVEALED
  ↓ (click grade button)
GRADING (brief — submit review to API)
  ↓ (if more cards)
FRONT_VISIBLE (next card)
  ↓ (if no more cards)
SESSION_COMPLETE
```

Track in component state:
```ts
type StudyState = 'loading' | 'front' | 'revealed' | 'grading' | 'complete';
currentCardIndex: number;
session: StudySession | null;
reviewedCount: number;
```

---

## Acceptance Criteria
- [ ] Study page loads the correct session for the given deck ID
- [ ] Front of card is shown first
- [ ] "Show answer" reveals the back with a smooth transition
- [ ] All four grade buttons appear after reveal
- [ ] Clicking a grade button submits the review and advances to the next card
- [ ] Progress indicator updates after each card
- [ ] Card transition is smooth and calm (no jarring animations)
- [ ] Session Complete state appears after the last card
- [ ] "Study again" re-initializes the session
- [ ] "Back to deck" navigates correctly
- [ ] Other deck links appear on the completion screen
- [ ] Empty session (0 due cards) goes directly to completion with appropriate message
- [ ] Page is minimal — no nav clutter during review
- [ ] Keyboard shortcuts work (Space, 1–4) — if implemented
- [ ] Page is usable and readable on mobile

---

## Notes
- The FSRS algorithm runs on the backend — the frontend only submits the grade and receives the next scheduled date in the response
- Do not show the next review date to the user during study — this is a distraction
- The card flip/reveal is not a literal 3D flip animation — a simple fade-in of the back content is cleaner and faster
- "Study again" for a session where all cards were graded Good/Easy will likely return fewer or no due cards — handle gracefully