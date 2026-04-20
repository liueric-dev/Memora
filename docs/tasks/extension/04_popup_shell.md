# Chunk 04 — Popup Shell & Signed-In Layout (State 1.2 Skeleton)

## Goal
Build the full signed-in popup layout with static/mock data. All sections are present and styled correctly — deck selector, inline bubble toggle, recent saves list, header, and footer — but no live API data yet. Live data is wired up in Chunks 05–09.

---

## Prerequisite Chunks
- Chunk 01 (scaffold)
- Chunk 02 (design tokens)
- Chunk 03 (auth — needed to reach this screen)

---

## Deliverables

### 1. PopupShell Component (`src/popup/screens/PopupScreen.tsx`)
Top-level signed-in layout. Renders fixed sections in this order:

```
┌──────────────────────────────┐  ← 360px
│  HEADER                      │
├──────────────────────────────┤
│  DECK SELECTOR               │
├──────────────────────────────┤
│  INLINE BUBBLE TOGGLE        │
├──────────────────────────────┤
│  RECENT SAVES                │
├──────────────────────────────┤
│  FOOTER                      │
└──────────────────────────────┘
```

No scroll — the popup content should fit within a reasonable fixed height (~520–580px). If content overflows, allow scroll within the recent saves section only.

---

### 2. Header (`src/popup/components/PopupHeader.tsx`)

```
┌──────────────────────────────┐
│  [M]  Memora       Open app ↗│
└──────────────────────────────┘
```

- Left: logo mark (SVG icon) + "Memora" wordmark, font-semibold
- Right: "Open app" text button → `chrome.tabs.create({ url: WEB_APP_URL })`
- Padding: `--space-4` horizontal, `--space-3` vertical
- Bottom border: `1px solid var(--color-border)`

---

### 3. Deck Selector Placeholder (`src/popup/components/DeckSelector.tsx`)
Static mock for now. Replace with live data in Chunk 05.

```
┌──────────────────────────────┐
│  Save to deck                │
│  ┌────────────────────────▼┐ │
│  │  My Vocabulary           │ │  ← mock selected deck name
│  └─────────────────────────┘ │
└──────────────────────────────┘
```

- Label: "Save to deck" (text-sm, text-secondary)
- Dropdown trigger: shows selected deck name + chevron icon
- Clicking opens a dropdown menu (static list of mock deck names for now)
- Section padding: `--space-4`
- Bottom border

---

### 4. Inline Bubble Toggle (`src/popup/components/BubbleToggle.tsx`)
Static for now. Wired to storage in Chunk 06.

```
┌──────────────────────────────┐
│  Inline definition bubble    │  ← text-base, font-medium
│  Show definitions when you   │  ← text-sm, text-secondary
│  highlight words on the page │
│                        [● ]  │  ← toggle, right-aligned (on state)
└──────────────────────────────┘
```

- Label and description on the left, toggle on the right
- Toggle uses the base `.toggle` styles from Chunk 02
- Renders in an on state by default (static)
- Section padding: `--space-4`
- Bottom border

---

### 5. Recent Saves Section (`src/popup/components/RecentSaves.tsx`)
Static mock for now. Live data + interactions in Chunks 07–09.

```
┌──────────────────────────────┐
│  Recent saves                │  ← section label
├──────────────────────────────┤
│  ephemeral     adv.          │
│  Lasting for a short time    │
├──────────────────────────────┤
│  sanguine      adj.          │
│  Optimistic in bad times     │
├──────────────────────────────┤
│  mellifluous   adj.          │
│  Sweet-sounding              │
└──────────────────────────────┘
```

- Section heading: "Recent saves" (text-sm, text-secondary, uppercase tracking)
- 3 mock word rows
- Each row: word (font-medium) + part of speech (text-xs, text-tertiary) on top line; short definition (text-sm, text-secondary) below
- Row padding: `--space-3` vertical, `--space-4` horizontal
- Rows separated by subtle border

---

### 6. Footer (`src/popup/components/PopupFooter.tsx`)

```
┌──────────────────────────────┐
│  Open Memora for full library│  ← text-sm, text-accent, centered
└──────────────────────────────┘
```

- Single centered link: "Open Memora for full library →"
- Opens web app in new tab
- Top border
- Padding: `--space-3`

---

### 7. App Router (`src/popup/App.tsx`)
Simple state-based router (no library needed):
```ts
type Screen = 'loading' | 'login' | 'home';
```
- `loading` — show nothing or minimal spinner while validating token
- `login` — render `LoginScreen`
- `home` — render `PopupScreen`

---

## Acceptance Criteria
- [ ] Signed-in popup renders all 5 sections at 360px width
- [ ] "Open app" in header opens web app URL in new tab
- [ ] Footer link opens web app URL in new tab
- [ ] All sections are visually separated with correct borders and spacing
- [ ] Popup height feels compact and natural (no excessive blank space)
- [ ] Mock data renders cleanly in all section placeholders
- [ ] App router correctly shows login vs home based on auth state
- [ ] Loading state prevents flash of wrong screen on popup open

---

## Notes
- This chunk is about structure and polish, not live data
- Avoid building any interaction logic here beyond navigation — that comes in Chunks 05–09
- The popup should feel complete and professional even with mock data