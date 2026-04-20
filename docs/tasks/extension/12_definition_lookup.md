# Chunk 12 — Inline Bubble: Definition Lookup

## Goal
Wire the inline bubble to a real definition API. When the user selects a word, fetch its definition, part of speech, and populate the bubble. Handle loading, missing definitions, and network failures gracefully.

---

## Prerequisite Chunks
- Chunk 10 (content script message passing to background)
- Chunk 11 (bubble renders with placeholder/loading state)

---

## Deliverables

### 1. Definition API Decision

Choose **one** of the following approaches (confirm with team before implementing):

#### Option A — Internal API (preferred)
The Memora backend provides a definition endpoint that normalizes results from a dictionary source:
```
GET /api/definitions?word=ephemeral
→ { word, definition, partOfSpeech, examples? }
```
Advantages: consistent data shape, single auth model, backend can cache and rate-limit.

#### Option B — Free Dictionary API (fallback if internal unavailable)
```
GET https://api.dictionaryapi.dev/api/v2/entries/en/{word}
```
No API key required. Normalize the response to the shared `Definition` type (see below).

**Document which option is used and why in a `decisions.md` file.**

### 2. Shared Definition Type (`src/shared/types.ts` addition)
```ts
export interface Definition {
  word: string;
  partOfSpeech?: string;  // "noun", "verb", "adjective", etc.
  definition: string;     // short definition, 1 sentence
  example?: string;       // usage example if available
}
```

### 3. Background Service Worker — `handleFetchDefinition` (replace stub from Chunk 10)

```ts
async function handleFetchDefinition(word: string): Promise<Definition | null> {
  try {
    // Get auth token from storage
    const { authToken } = await chrome.storage.local.get('authToken');

    const response = await fetch(`${API_BASE_URL}/definitions?word=${encodeURIComponent(word)}`, {
      headers: { Authorization: `Bearer ${authToken}` }
    });

    if (response.status === 404) return null; // word not found
    if (!response.ok) throw new Error(`API error: ${response.status}`);

    const data = await response.json();
    return normalizeDefinition(data);
  } catch (err) {
    console.error('Definition fetch failed:', err);
    return null;
  }
}
```

### 4. `normalizeDefinition(raw: unknown): Definition`
Map the API response shape to the shared `Definition` type. Truncate definition to ~120 chars if longer. Handle missing fields gracefully.

### 5. Content Script — Wire Definition to Bubble

Update `onWordSelected` in `src/content/index.ts`:

```ts
async function onWordSelected({ word, rect }: { word: string; rect: DOMRect }) {
  // Show loading bubble immediately
  showBubble({
    word,
    anchorRect: rect,
    isLoading: true,
    onSave: () => {},
    onDismiss: dismissBubble,
  });

  // Fetch definition via background
  const definition = await sendToBackground<Definition | null>({
    type: 'FETCH_DEFINITION',
    word,
  });

  if (definition) {
    updateBubble({
      word: definition.word,
      partOfSpeech: definition.partOfSpeech,
      definition: definition.definition,
      isLoading: false,
    });
  } else {
    updateBubble({
      word,
      definition: 'No definition found.',
      isLoading: false,
      canSave: false, // disable Save if no definition
    });
  }
}
```

### 6. Bubble Update Method (`src/content/bubble/Bubble.ts` addition)
```ts
function updateBubble(props: Partial<BubbleProps>): void {
  // Update the rendered bubble DOM in place without re-creating the element
}
```

### 7. Edge Cases

| Scenario | Behavior |
|---|---|
| Word not in dictionary | Show "No definition found" — disable Save button |
| Network offline | Show "Couldn't connect" — offer retry button |
| API error (5xx) | Show "Couldn't load definition" — offer retry |
| Very long definition | Truncate to ~120 chars with "…" |
| Word already saved by user | Surface this in Chunk 13 — not in scope here |

### 8. Caching (optional, lightweight)
Cache definitions in memory (module-level Map in the background worker) during the browser session. Same word in the same session should not trigger a second network request. Cache is cleared when the service worker restarts.

```ts
const definitionCache = new Map<string, Definition | null>();
```

---

## Acceptance Criteria
- [ ] Selecting a valid word shows real definition data in the bubble
- [ ] Bubble shows loading/skeleton state while fetching
- [ ] Part of speech is displayed when available
- [ ] Unknown words show "No definition found" with Save disabled
- [ ] Network failure shows a clear error with retry option
- [ ] Long definitions are truncated cleanly
- [ ] Retry button triggers a new fetch
- [ ] Same word selected twice in a session does not make a second API call (if caching implemented)
- [ ] Definition API choice is documented in `decisions.md`

---

## Notes
- The definition shown in the bubble becomes the `back` field of the saved card — keep it short and clean
- Do not show multiple definitions (e.g., noun vs verb variants) in the MVP — show the first/primary definition only
- Coordinate with the backend team on the definition API endpoint before building