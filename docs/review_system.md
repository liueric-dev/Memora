# Memora Review System

Memora uses FSRS (Free Spaced Repetition Scheduler) to schedule card reviews. FSRS is a modern, evidence-based algorithm that adapts to individual learning patterns.

---

## Why FSRS

FSRS offers better retention prediction than older algorithms like SM-2. It uses a smaller set of parameters, adapts to user behavior, and is well-documented with open-source implementations available.

---

## Card States

Each card moves through these states based on review activity:

| State | Description |
|-------|-------------|
| **new** | Card has never been reviewed. No schedule exists yet. |
| **learning** | Card is being learned for the first time. Short intervals. |
| **review** | Card has graduated from learning. Intervals grow with stability. |
| **relearning** | Card was forgotten (lapsed). Returns to short intervals before graduating back to review. |

---

## Grading

After revealing the answer, the user grades their recall:

| Grade | Value | Meaning |
|-------|-------|---------|
| Again | 1 | Did not remember. Card lapses. |
| Hard | 2 | Remembered with significant difficulty. |
| Good | 3 | Remembered with acceptable effort. |
| Easy | 4 | Remembered effortlessly. |

---

## FSRS Parameters

Each card tracks the following scheduling state (stored in `CardSchedule`):

- **stability** — how long the memory is expected to last (in days). Higher stability means longer intervals.
- **difficulty** — how inherently hard the card is for this user. Ranges from 0 to 10.
- **due** — the next scheduled review timestamp.
- **state** — current card state (new, learning, review, relearning).
- **reps** — total number of reviews completed.
- **lapses** — number of times the card was graded "Again" after reaching review state.

FSRS uses these parameters along with the grade to calculate the next interval and update stability/difficulty.

---

## Study Session Flow

1. Collect due cards (`CardSchedule.due <= now` and `Card.archived = false` and `Card.deleted_at IS NULL`).
2. Optionally include new cards (cards with no `CardSchedule` entry).
3. Present cards one at a time: show front, user reveals back, user grades.
4. After grading, FSRS calculates the next interval and updates `CardSchedule`.
5. Log the review in `ReviewLog`.
6. Continue until all session cards are reviewed.
7. Show session complete state.

---

## New Card Introduction

- New cards are introduced during study sessions alongside due cards.
- A reasonable default limit for new cards per session can be set (e.g., 20 per day).
- New cards enter the `learning` state after their first review.

---

## Archive Interaction

- Archived cards are excluded from study sessions entirely.
- Archived cards retain their `CardSchedule` state.
- When a card is unarchived, it re-enters the review pool. If its `due` date has passed, it becomes immediately due.

---

## Lapse Handling

When a card in `review` state is graded "Again":
- It counts as a lapse (`lapses` increments).
- The card moves to `relearning` state with short intervals.
- After successful relearning reviews, it returns to `review` state with reduced stability.

---

## Implementation Notes

- Use an existing FSRS library (e.g., `ts-fsrs`) rather than implementing the algorithm from scratch.
- FSRS default parameters work well out of the box. Per-user parameter optimization is a future enhancement, not MVP.
- Store all review history in `ReviewLog` — this data is needed if per-user optimization is added later.
- All scheduling logic should live in a shared utility so both the web app and extension (if it ever does quick reviews) use the same calculations.

---

## Stats Derived from Review Data

The following lightweight stats should be available on the home page:

- **Due cards** — cards with `due <= now`
- **New cards** — cards with no `CardSchedule`
- **Current streak** — consecutive days with at least one review (derived from `ReviewLog`)
- **Total cards** — count of non-deleted cards
- **Total decks** — count of non-deleted decks

These stats should be minimal and informative. No heavy analytics dashboards for MVP.
