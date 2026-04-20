# Chunk 11 — Inline Bubble: Rendering & Positioning

## Goal
Build and inject the inline definition bubble UI into the page. Implement viewport-aware positioning anchored near the selected text. No live definition data yet — use placeholder content. The bubble should render, position correctly, and dismiss cleanly on real third-party pages.

---

## Prerequisite Chunks
- Chunk 02 (design tokens)
- Chunk 10 (content script infrastructure, `onWordSelected` trigger)

---

## Deliverables

### 1. Bubble Host (`src/content/bubble/host.ts`)

The bubble must not be affected by third-party page CSS. Use a **Shadow DOM** host:

```ts
function createBubbleHost(): ShadowRoot {
  const container = document.createElement('div');
  container.id = 'memora-bubble-host';

  // Prevent host element from affecting page layout
  Object.assign(container.style, {
    position: 'fixed',
    top: '0',
    left: '0',
    width: '0',
    height: '0',
    overflow: 'visible',
    zIndex: '2147483647',  // max z-index
    pointerEvents: 'none',
  });

  document.body.appendChild(container);
  const shadow = container.attachShadow({ mode: 'open' });

  // Inject shared tokens into shadow root
  const style = document.createElement('style');
  style.textContent = TOKENS_CSS; // inlined at build time
  shadow.appendChild(style);

  return shadow;
}
```

Build tooling must inline `tokens.css` and `bubble.css` as string literals during the content script build step.

### 2. Bubble Component (`src/content/bubble/Bubble.ts`)

Vanilla TypeScript (no React — content scripts should be lightweight):

```ts
interface BubbleProps {
  word: string;
  partOfSpeech?: string;
  definition: string;
  anchorRect: DOMRect;
  onSave: () => void;
  onDismiss: () => void;
  isSaved?: boolean;
  isLoading?: boolean;
}
```

#### DOM structure
```html
<div class="memora-bubble" role="dialog" aria-label="Memora definition">
  <div class="memora-bubble__header">
    <span class="memora-bubble__word">ephemeral</span>
    <span class="memora-bubble__pos">adj.</span>
    <button class="memora-bubble__close" aria-label="Dismiss">✕</button>
  </div>
  <div class="memora-bubble__definition">
    Lasting for a very short time.
  </div>
  <div class="memora-bubble__footer">
    <button class="memora-bubble__save">Save to deck</button>
    <!-- OR when saved: -->
    <span class="memora-bubble__saved">✓ Saved</span>
  </div>
</div>
```

#### Loading state (while definition fetches)
```html
<div class="memora-bubble memora-bubble--loading">
  <div class="memora-bubble__header">
    <span class="memora-bubble__word">ephemeral</span>
    <button class="memora-bubble__close" aria-label="Dismiss">✕</button>
  </div>
  <div class="memora-bubble__skeleton"></div>  ← shimmer placeholder
</div>
```

### 3. Bubble Styles (`src/content/bubble/bubble.css`)

```css
.memora-bubble {
  position: fixed;         /* positioned by JS */
  width: 260px;
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-bubble);
  padding: var(--space-3) var(--space-4);
  font-family: var(--font-family);
  pointer-events: all;     /* re-enable within bubble */
  opacity: 0;
  transform: translateY(4px);
  transition: opacity var(--transition-fast), transform var(--transition-fast);
  z-index: 1;
}

.memora-bubble--visible {
  opacity: 1;
  transform: translateY(0);
}

.memora-bubble__header {
  display: flex;
  align-items: center;
  gap: var(--space-2);
  margin-bottom: var(--space-2);
}

.memora-bubble__word {
  font-size: var(--font-size-md);
  font-weight: var(--font-weight-semibold);
  color: var(--color-text-primary);
}

.memora-bubble__pos {
  font-size: var(--font-size-xs);
  color: var(--color-text-tertiary);
  flex: 1;
}

.memora-bubble__close {
  margin-left: auto;
  background: none;
  border: none;
  cursor: pointer;
  color: var(--color-text-tertiary);
  font-size: var(--font-size-sm);
  padding: 2px 4px;
  border-radius: var(--radius-sm);
  line-height: 1;
}

.memora-bubble__definition {
  font-size: var(--font-size-sm);
  color: var(--color-text-secondary);
  line-height: var(--line-height-normal);
  margin-bottom: var(--space-3);
}

.memora-bubble__footer {
  display: flex;
  justify-content: flex-end;
}

.memora-bubble__save {
  font-size: var(--font-size-sm);
  font-weight: var(--font-weight-medium);
  color: var(--color-surface);
  background: var(--color-accent);
  border: none;
  border-radius: var(--radius-md);
  padding: var(--space-1) var(--space-3);
  cursor: pointer;
  transition: background var(--transition-fast);
}

.memora-bubble__saved {
  font-size: var(--font-size-sm);
  color: var(--color-success);
  font-weight: var(--font-weight-medium);
}

.memora-bubble__skeleton {
  height: 32px;
  background: linear-gradient(90deg, var(--color-surface-alt) 25%, var(--color-border) 50%, var(--color-surface-alt) 75%);
  background-size: 200% 100%;
  animation: shimmer 1.2s infinite;
  border-radius: var(--radius-sm);
}

@keyframes shimmer {
  0% { background-position: 200% 0; }
  100% { background-position: -200% 0; }
}
```

### 4. Positioning Logic (`src/content/bubble/position.ts`)

```ts
interface Position { top: number; left: number; }

function calculateBubblePosition(anchorRect: DOMRect, bubbleWidth = 260, bubbleHeight = 120): Position {
  const OFFSET = 8; // px gap between selection and bubble
  const viewport = { width: window.innerWidth, height: window.innerHeight };

  // Try above first
  let top = anchorRect.top + window.scrollY - bubbleHeight - OFFSET;
  let left = anchorRect.left + window.scrollX + (anchorRect.width / 2) - (bubbleWidth / 2);

  // Fall back to below if not enough space above
  if (anchorRect.top < bubbleHeight + OFFSET) {
    top = anchorRect.bottom + window.scrollY + OFFSET;
  }

  // Clamp left to viewport
  const margin = 8;
  left = Math.max(margin, Math.min(left, viewport.width - bubbleWidth - margin));

  return { top, left };
}
```

### 5. Wire to Content Script (`src/content/index.ts`)
Update `onWordSelected`:
```ts
function onWordSelected({ word, rect }: { word: string; rect: DOMRect }) {
  showBubble({
    word,
    anchorRect: rect,
    definition: '(loading...)',
    isLoading: true,
    onSave: () => {/* Chunk 13 */},
    onDismiss: dismissBubble,
  });
}
```

---

## Acceptance Criteria
- [ ] Bubble injects into a Shadow DOM host — not directly into page body
- [ ] Host element has zero layout impact on the page
- [ ] Bubble appears near the selected word (above preferred, below fallback)
- [ ] Bubble is horizontally clamped to stay within the viewport
- [ ] Bubble fades in smoothly on appear
- [ ] Bubble shows loading/skeleton state while definition is pending
- [ ] Bubble shows word, part of speech (when available), and definition
- [ ] Close button is present and visible
- [ ] Bubble styles are fully isolated — host page CSS does not bleed in
- [ ] No page reflow or layout shift when bubble appears

---

## Notes
- Real definition data is wired in Chunk 12 — use hardcoded placeholder text here
- Save functionality is wired in Chunk 13 — the Save button renders but does not function yet
- Dismiss behavior is fully implemented in Chunk 14
- Test on at least 3 real content-heavy pages (e.g., Wikipedia, a news article, a blog) to verify positioning and isolation