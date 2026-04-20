# Chunk 10 — Content Script Infrastructure

## Goal
Set up the full content script plumbing: event listeners, message passing to the background service worker, and `inlineBubbleEnabled` gating. No bubble UI yet — this chunk establishes the architecture that Chunks 11–14 build on top of.

---

## Prerequisite Chunks
- Chunk 01 (shared types, storage helpers, constants)
- Chunk 06 (inlineBubbleEnabled storage key and toggle)

---

## Deliverables

### 1. Content Script Entry Point (`src/content/index.ts`)

#### Initialization sequence
```ts
async function init() {
  const enabled = await getInlineBubbleEnabled();
  if (!enabled) return;

  attachSelectionListener();
  attachStorageListener();
}

init();
```

#### `getInlineBubbleEnabled()`
```ts
async function getInlineBubbleEnabled(): Promise<boolean> {
  const result = await chrome.storage.local.get('inlineBubbleEnabled');
  return result.inlineBubbleEnabled ?? true; // default ON
}
```

#### `attachStorageListener()`
Listen for toggle changes from the popup while a page is open:
```ts
chrome.storage.onChanged.addListener((changes, area) => {
  if (area !== 'local') return;
  if ('inlineBubbleEnabled' in changes) {
    const nowEnabled = changes.inlineBubbleEnabled.newValue;
    if (nowEnabled) {
      attachSelectionListener();
    } else {
      detachSelectionListener();
      dismissBubble(); // no-op until Chunk 11 adds the bubble
    }
  }
});
```

### 2. Selection Listener (`src/content/selection.ts`)

#### `attachSelectionListener()`
```ts
document.addEventListener('mouseup', handleMouseUp);
document.addEventListener('keyup', handleKeyUp);
```

#### `handleMouseUp(event: MouseEvent)`
```ts
function handleMouseUp(event: MouseEvent) {
  const selection = window.getSelection();
  const word = selection?.toString().trim();

  if (!word || word.includes(' ') || word.length > 50) {
    // Not a single word — dismiss any open bubble
    dismissBubble();
    return;
  }

  const range = selection!.getRangeAt(0);
  const rect = range.getBoundingClientRect();

  onWordSelected({ word, rect });
}
```

#### `handleKeyUp(event: KeyboardEvent)`
Handle keyboard-driven text selection (e.g., Shift+Arrow):
```ts
function handleKeyUp(event: KeyboardEvent) {
  if (!event.shiftKey) return;
  // Re-run selection check after keyboard selection
  handleMouseUp(event as unknown as MouseEvent);
}
```

#### Word validation rules
- Single word only (no spaces) — multi-word selections are ignored in MVP
- Min length: 2 characters
- Max length: 50 characters
- Strip punctuation from edges (e.g., `"ephemeral,"` → `"ephemeral"`)

#### `detachSelectionListener()`
```ts
document.removeEventListener('mouseup', handleMouseUp);
document.removeEventListener('keyup', handleKeyUp);
```

### 3. Message Passing (`src/content/messages.ts`)

The content script sends messages to the background service worker to:
- Fetch a word definition
- Save a card

```ts
// Message types
type ContentMessage =
  | { type: 'FETCH_DEFINITION'; word: string }
  | { type: 'SAVE_CARD'; word: string; definition: string; partOfSpeech?: string; sourceUrl: string; sourceContext?: string }

// Send to background
async function sendToBackground<T>(message: ContentMessage): Promise<T> {
  return chrome.runtime.sendMessage(message);
}
```

### 4. Background Service Worker (`src/background/index.ts`)

Set up message listener to handle requests from content scripts:
```ts
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.type === 'FETCH_DEFINITION') {
    handleFetchDefinition(message.word).then(sendResponse);
    return true; // keep channel open for async response
  }

  if (message.type === 'SAVE_CARD') {
    handleSaveCard(message).then(sendResponse);
    return true;
  }
});
```

#### `handleFetchDefinition(word: string)`
```ts
// Stub for now — returns mock data
// Full implementation in Chunk 12
async function handleFetchDefinition(word: string) {
  return { word, definition: '(definition placeholder)', partOfSpeech: 'n.' };
}
```

#### `handleSaveCard(payload)`
```ts
// Stub for now — logs and returns success
// Full implementation in Chunk 13
async function handleSaveCard(payload) {
  console.log('SAVE_CARD stub:', payload);
  return { success: true };
}
```

### 5. Source Context Capture (`src/content/context.ts`)
Utility to extract surrounding text for the `sourceContext` field:
```ts
function getSourceContext(range: Range, charRadius = 100): string {
  // Walk the DOM to get ~100 chars before and after the selection
  // Returns a plain text snippet
}
```

---

## Acceptance Criteria
- [ ] Content script initializes only when `inlineBubbleEnabled` is `true`
- [ ] When toggled OFF in popup, content script detaches listeners on the live page
- [ ] When toggled ON in popup, content script re-attaches listeners without page reload
- [ ] `mouseup` with a valid single word triggers `onWordSelected` (logs to console for now)
- [ ] Multi-word selections do not trigger `onWordSelected`
- [ ] Edge punctuation is stripped from selected word
- [ ] Message passing to background service worker is established
- [ ] Background worker handles `FETCH_DEFINITION` and `SAVE_CARD` messages (stubs)
- [ ] Source context extraction utility works on real pages

---

## Notes
- `onWordSelected` has no visible effect in this chunk (bubble UI is in Chunk 11)
- The `dismissBubble()` calls are no-ops until the bubble component is built — define the function as empty for now so it can be imported cleanly
- Service workers have no persistent state — do not store anything in module-level variables in the background script that needs to survive between calls