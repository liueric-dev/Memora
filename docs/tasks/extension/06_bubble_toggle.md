# Chunk 06 — Inline Bubble Toggle (Wired to Storage)

## Goal
Wire the inline bubble toggle from Chunk 04 to `chrome.storage.local`. The toggle state must persist across sessions and be readable by the content script so it knows whether to show the bubble.

---

## Prerequisite Chunks
- Chunk 01 (storage helpers)
- Chunk 04 (toggle UI exists as a static component)

---

## Deliverables

### 1. Update BubbleToggle Component (`src/popup/components/BubbleToggle.tsx`)

#### Behavior
- On mount: read `inlineBubbleEnabled` from extension storage
- Default value if not yet set: `true` (on by default)
- Toggling updates storage immediately
- Toggle reflects current state from storage, not local React state alone (source of truth is storage)
- Use `chrome.storage.onChanged` or re-read on mount to stay in sync if popup is reopened

#### Toggle States
```
ON:
  [●───] ← thumb right, track filled with --color-accent

OFF:
  [───○] ← thumb left, track --color-border
```
- Transition: `--transition-medium` on track color and thumb position
- Toggle is focusable and operable via Space/Enter
- `role="switch"` and `aria-checked` set correctly

### 2. Storage Key
Use the `inlineBubbleEnabled` key from `STORAGE_KEYS` (Chunk 01).

```ts
// Read
const { inlineBubbleEnabled } = await storage.get('inlineBubbleEnabled');

// Write on toggle
await storage.set('inlineBubbleEnabled', !currentValue);
```

### 3. Content Script Read (infrastructure only — bubble UI is in Chunk 10+)
The content script will read `inlineBubbleEnabled` before doing anything. Add the read call to `src/content/index.ts` now so the pattern is established:

```ts
const { inlineBubbleEnabled } = await chrome.storage.local.get('inlineBubbleEnabled');
if (!inlineBubbleEnabled) return; // do nothing
```

Also listen for storage changes so toggling in the popup takes effect on the current page without requiring a refresh:

```ts
chrome.storage.onChanged.addListener((changes) => {
  if ('inlineBubbleEnabled' in changes) {
    const enabled = changes.inlineBubbleEnabled.newValue;
    // enable or disable bubble behavior on the live page
  }
});
```

### 4. End-to-End Verification
Manual test:
1. Open popup — toggle is ON
2. Close popup
3. Reopen popup — toggle is still ON
4. Toggle OFF
5. Close popup
6. Reopen popup — toggle is OFF
7. Verify content script reads the updated state

---

## Acceptance Criteria
- [ ] Toggle reads initial state from extension storage on mount
- [ ] Default state is ON if no value is stored yet
- [ ] Toggling persists immediately to extension storage
- [ ] Reopening the popup shows the last set state
- [ ] Toggle has correct ARIA attributes (`role="switch"`, `aria-checked`)
- [ ] Toggle is keyboard operable (Space/Enter)
- [ ] Content script reads the persisted toggle state on page load
- [ ] Changing toggle in popup is detectable by content script on the same page via `onChanged`
- [ ] Transition animation is smooth and calm

---

## Notes
- This chunk has no visible change to the bubble behavior (no bubble UI yet) — just the persistence and the content script read stub
- The interaction between popup toggle and live content script behavior will be fully demonstrated in Chunk 14