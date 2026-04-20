# Memora Data Model

This document defines the shared data model used by both the web app and browser extension. Both surfaces hit the same Supabase/Postgres backend.

---

## Core Entities

### User
| Field | Type | Notes |
|-------|------|-------|
| id | uuid | primary key |
| email | string | unique |
| created_at | timestamp | |
| updated_at | timestamp | |

Authentication is handled by Supabase Auth.

---

### Deck
| Field | Type | Notes |
|-------|------|-------|
| id | uuid | primary key |
| user_id | uuid | foreign key to User |
| name | string | required |
| description | string | optional |
| created_at | timestamp | |
| updated_at | timestamp | |
| deleted_at | timestamp | nullable, soft delete |

---

### Card
| Field | Type | Notes |
|-------|------|-------|
| id | uuid | primary key |
| deck_id | uuid | foreign key to Deck |
| user_id | uuid | foreign key to User |
| front | text | required — the prompt (word, term, question) |
| back | text | required — the answer (definition, explanation) |
| source_url | string | optional — page URL where the word was captured |
| source_context | text | optional — surrounding text from the capture |
| part_of_speech | string | optional — e.g. noun, verb, adjective |
| archived | boolean | default false — excluded from review when true |
| created_at | timestamp | |
| updated_at | timestamp | |
| deleted_at | timestamp | nullable, soft delete |

**Notes:**
- `front` and `back` are the only required content fields. The web app uses these for manual card creation.
- `source_url`, `source_context`, and `part_of_speech` are populated by the browser extension during capture. The web app displays them when present but does not require them.
- `archived` cards remain in the deck and are visible in management views but are excluded from review scheduling.
- Soft delete (`deleted_at`) supports undo behavior. Soft-deleted cards are hidden from all views.

---

### ReviewLog
| Field | Type | Notes |
|-------|------|-------|
| id | uuid | primary key |
| card_id | uuid | foreign key to Card |
| user_id | uuid | foreign key to User |
| rating | integer | 1=Again, 2=Hard, 3=Good, 4=Easy |
| reviewed_at | timestamp | when the review happened |
| scheduled_for | timestamp | when this review was originally due |
| review_duration_ms | integer | optional — time spent on the card |

---

### CardSchedule
Stores FSRS scheduling state per card. See `docs/review_system.md` for how these fields are used.

| Field | Type | Notes |
|-------|------|-------|
| card_id | uuid | primary key, foreign key to Card |
| stability | float | FSRS stability parameter |
| difficulty | float | FSRS difficulty parameter |
| due | timestamp | next scheduled review time |
| state | string | new, learning, review, relearning |
| last_review | timestamp | nullable |
| reps | integer | total number of reviews |
| lapses | integer | number of times the card was forgotten |

**Notes:**
- Created when a card is first scheduled for review.
- Updated after each review based on FSRS calculations.
- Archived cards retain their schedule state so it can resume if unarchived.

---

## Relationships

```
User
├── Deck (one-to-many)
│   └── Card (one-to-many)
│       ├── CardSchedule (one-to-one)
│       └── ReviewLog (one-to-many)
```

---

## Key Behaviors

### Soft Delete
- Decks and cards support soft delete via `deleted_at`.
- Soft-deleted items are hidden from all user-facing views.
- Supports undo behavior in both the web app and extension.

### Archive
- Archive is distinct from delete — archived cards are visible but excluded from review.
- Archiving preserves the card's schedule state for potential unarchiving.
- Archive is a web app feature; the extension does not archive cards.

### Card Creation Sources
- **Web app:** User fills in front and back. Metadata fields are optional.
- **Extension:** Front is the captured word, back is the definition. Source URL, context, and part of speech are populated automatically.
- Both sources create the same Card entity in the same table.
