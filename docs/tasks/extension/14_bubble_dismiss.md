# Chunk 14 — Inline Bubble: Dismiss Behavior & Disabled State (2.3 + 2.4)

## Goal
Implement all dismiss triggers, the disabled state when the toggle is off, and the fade-out animation. This chunk completes the inline bubble's interaction model and connects the popup toggle to live page behavior.

---

## Prerequisite Chunks
- Chunk 06 (toggle wired to storage, content script storage listener in place)
- Chunk 11 (bubble renders and positions)
- Chunk 13 (save flow complete)

---

## Deliverables

### 1. Dismiss Triggers

Implement all four dismiss triggers:

#### a) Close button click
Already rendered in Chunk 11. Wire `onDismiss` callback:
```ts
closeButton.addEventListener('click', () => dismissBubble());
```

#### b) Outside click
```ts
function handleOutsideClick(event: MouseEvent) {
  const bubbleEl = shadow.querySelector('.memora-bubble');
  if (bubbleEl && !bubbleEl.contains(event.target as Node)) {
    dismissBubble();
  }
}

// Attach on bubble show, detach on dismiss
document.addEventListener('mousedown', handleOutsideClick);
```
Use `mousedown` (not `click`) to catch clicks that start outside the bubble.

#### c) Escape key
```ts
function handleKeyDown(event: KeyboardEvent) {
  if (event.key === 'Escape') {
    dismissBubble();
  }
}

document.addEventListener('keydown', handleKeyDown);
```

#### d) Selection cleared
```ts
document.addEventListener('selectionchange', () => {
  const selection = window.getSelection();
  if (!selection || selection.isCollapsed) {
    // Only dismiss if bubble is not in a saved/saving state
    // (user may have clicked inside the bubble, clearing selection)
    if (!isBubbleSaved() && !isBubbleFocused()) {
      dismissBubble();
    }
  }
});
```

**Important:** Do not dismiss if the user's click lands inside the bubble itself — the `selectionchange` + focus check handles this.

### 2. `dismissBubble()` Implementation

```ts
function dismissBubble() {
  const bubble = shadow.querySelector<HTMLElement>('.memora-bubble');
  if (!bubble) return;

  // Fade out
  bubble.classList.remove('memora-bubble--visible');

  // Remove after transition
  bubble.addEventListener('transitionend', () => {
    bubble.remove();
  }, { once: true });

  // Detach dismiss listeners
  document.removeEventListener('mousedown', handleOutsideClick);
  document.removeEventListener('keydown', handleKeyDown);

  currentWord = null;
  currentRange = null;
}
```

### 3. Bubble Focus Guard
Prevent selection-based dismiss from firing when the user is interacting with the bubble:

```ts
function isBubbleFocused(): boolean {
  const bubble = shadow.querySelector('.memora-bubble');
  return bubble?.contains(shadow.activeElement) ?? false;
}
```

### 4. Disabled State (State 2.4)

When `inlineBubbleEnabled` is `false`, the content script must:
1. Not attach any selection listeners
2. Not show any bubble on the page
3. Remove any currently visible bubble immediately

This is already stubbed in Chunk 06's `storage.onChanged` listener. Complete the implementation:

```ts
chrome.storage.onChanged.addListener((changes, area) => {
  if (area !== 'local') return;

  if ('inlineBubbleEnabled' in changes) {
    const nowEnabled = changes.inlineBubbleEnabled.newValue;

    if (nowEnabled) {
      attachSelectionListener();
    } else {
      detachSelectionListener();
      dismissBubble();      // remove any visible bubble immediately
    }
  }
});
```

### 5. State 2.3 — Dismissed State
After dismissal:
- Bubble element is removed from the Shadow DOM
- All event listeners are detached
- Internal state (`currentWord`, `currentRange`) is cleared
- Re-triggering the same word shows a fresh bubble in default state

### 6. Transition Completeness

Verify the full transition set is working:

| Trigger | Animation |
|---|---|
| Word selected | Bubble fades in (opacity 0→1, translateY 4px→0) |
| Close / outside / Escape | Bubble fades out (opacity 1→0) |
| Toggle turned OFF | Bubble fades out immediately if visible |
| Toggle turned ON | No animation — bubble only appears on next selection |

All transitions use `--transition-fast` (80ms). No spring, bounce, or elastic easing.

### 7. Accessibility Completions

- `role="dialog"` on bubble (already in Chunk 11)
- On bubble open: move focus to the Save button (or close button if already saved)
- On bubble close: return focus to the previously focused element or document body
- Escape key works from any focused element within the bubble
- Tab cycles through: Save/Saved → Close button (2 focusable elements)

```ts
function openBubble() {
  previouslyFocused = document.activeElement as HTMLElement;
  // ... show bubble ...
  bubbleSaveButton.focus();
}

function dismissBubble() {
  // ... fade out ...
  previouslyFocused?.focus();
}
```

---

## Acceptance Criteria
- [ ] Close button dismisses the bubble with fade-out animation
- [ ] Clicking outside the bubble dismisses it
- [ ] Pressing Escape dismisses the bubble from any focus position within it
- [ ] Clearing the text selection dismisses the bubble (unless bubble is focused)
- [ ] Clicking inside the bubble does NOT dismiss it when selection clears
- [ ] Toggling bubble OFF in popup immediately removes any visible bubble
- [ ] Toggling bubble ON re-enables selection listening without page reload
- [ ] Focus moves into the bubble on open
- [ ] Focus returns to previous element on close
- [ ] Tab cycles through focusable elements within the bubble
- [ ] All event listeners are cleaned up after dismiss (no memory leaks)
- [ ] Re-selecting a word after dismiss shows a fresh bubble correctly

---

## Notes
- This chunk completes the inline bubble MVP — all 4 states (default, saved, dismissed, disabled) are fully implemented
- After this chunk, run a full manual end-to-end test: toggle → select word → see bubble → view definition → save → see saved state → dismiss → reselect → toggle off
- Known edge case: very fast re-selections while a bubble is fading out — handle by calling `dismissBubble()` synchronously (skip the fade if a new word is selected before the previous fade completes)