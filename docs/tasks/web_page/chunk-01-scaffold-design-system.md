# Chunk 01 — Project Scaffold & Design System

## Goal
Set up the web app project structure, routing shell, and complete design system. No page content is built in this chunk. Every subsequent chunk imports from this foundation.

---

## Deliverables

### 1. Project Setup
- Framework: **Next.js** (App Router) or **Vite + React** — confirm with team
- TypeScript enabled
- CSS approach: CSS Modules with custom properties, or Tailwind configured to the token set below
- Folder structure:

```
src/
├── app/                   # or pages/ depending on framework
│   ├── layout.tsx         # root layout with nav shell
│   ├── page.tsx           # home route
│   ├── login/page.tsx
│   ├── decks/[id]/page.tsx
│   └── study/[id]/page.tsx
├── components/
│   ├── ui/                # primitive components (Button, Input, Badge, Toggle, etc.)
│   └── layout/            # nav, page shell, breadcrumbs
├── lib/
│   ├── api.ts             # fetch helpers
│   ├── types.ts           # shared TypeScript types
│   └── constants.ts
└── styles/
    ├── tokens.css
    ├── base.css
    └── index.css
```

---

### 2. Design Tokens (`src/styles/tokens.css`)

```css
:root {
  /* Surfaces */
  --color-bg:           #FAF9F7;   /* warm off-white page background */
  --color-surface:      #FFFFFF;
  --color-surface-alt:  #F4F3F0;   /* alternate row / hover background */
  --color-border:       #E8E6E1;

  /* Text */
  --color-text-primary:   #1C1B19;
  --color-text-secondary: #6B6760;
  --color-text-tertiary:  #9E9A94;

  /* Accent */
  --color-accent:         #5B5BD6;  /* restrained indigo */
  --color-accent-hover:   #4747C2;
  --color-accent-subtle:  #EDEDFB;  /* tinted accent bg for badges */

  /* Semantic */
  --color-success:        #3E9B4F;
  --color-success-subtle: #EBF7EC;
  --color-destructive:    #D14444;
  --color-destructive-subtle: #FBEAEA;
  --color-warning-subtle: #FEF3E2;

  /* Card status colors */
  --color-status-new:      #5B5BD6;  /* indigo */
  --color-status-due:      #D97706;  /* amber */
  --color-status-learning: #7C3AED;  /* violet */
  --color-status-reviewed: #3E9B4F;  /* green */
  --color-status-archived: #9E9A94;  /* muted */

  /* Radius */
  --radius-sm:   4px;
  --radius-md:   8px;
  --radius-lg:   12px;
  --radius-xl:   16px;
  --radius-2xl:  20px;
  --radius-full: 9999px;

  /* Shadow */
  --shadow-sm:   0 1px 2px rgba(0,0,0,0.05);
  --shadow-md:   0 2px 8px rgba(0,0,0,0.07), 0 1px 2px rgba(0,0,0,0.04);
  --shadow-lg:   0 4px 16px rgba(0,0,0,0.08), 0 2px 4px rgba(0,0,0,0.04);

  /* Spacing (8pt base) */
  --space-1:  4px;
  --space-2:  8px;
  --space-3:  12px;
  --space-4:  16px;
  --space-5:  20px;
  --space-6:  24px;
  --space-8:  32px;
  --space-10: 40px;
  --space-12: 48px;

  /* Typography */
  --font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;

  --font-size-xs:   11px;
  --font-size-sm:   13px;
  --font-size-base: 14px;
  --font-size-md:   15px;
  --font-size-lg:   18px;
  --font-size-xl:   22px;
  --font-size-2xl:  28px;

  --font-weight-regular:  400;
  --font-weight-medium:   500;
  --font-weight-semibold: 600;
  --font-weight-bold:     700;

  --line-height-tight:  1.3;
  --line-height-normal: 1.5;
  --line-height-loose:  1.7;

  /* Transitions */
  --transition-fast:   80ms ease;
  --transition-medium: 150ms ease;
  --transition-slow:   250ms ease;

  /* Layout */
  --content-max-width: 720px;
  --nav-height: 56px;
}
```

---

### 3. Base Styles (`src/styles/base.css`)
- Box-sizing reset
- Remove default margin/padding
- Apply font-family, color, and background globally
- Smooth font rendering
- Link base styles
- Focus ring: `outline: 2px solid var(--color-accent); outline-offset: 2px` via `:focus-visible`

---

### 4. Primitive UI Components (`src/components/ui/`)

Build these as clean, composable components. No page-specific logic.

#### Button (`Button.tsx`)
Variants: `primary`, `secondary`, `ghost`, `destructive`
Sizes: `sm`, `md`, `lg`
States: default, hover, active, disabled, loading (spinner)

#### Input (`Input.tsx`)
- Text input with label, optional helper text, error state
- Consistent border, radius, focus ring

#### Badge (`Badge.tsx`)
Variants mapped to card statuses: `new`, `due`, `learning`, `reviewed`, `archived`
Each uses the corresponding `--color-status-*` token.

#### Chip (`Chip.tsx`)
Small inline label for counts or tags. Variants: `default`, `accent`, `subtle`.

#### IconButton (`IconButton.tsx`)
Square button for icon-only actions. Variants: `ghost`, `subtle`.
Sizes: `sm`, `md`.

#### Dropdown / Menu (`Menu.tsx`)
Trigger + floating menu list. Used for overflow menus on deck rows and card rows.
- Soft shadow, rounded, border
- Keyboard navigable

#### Toggle (`Toggle.tsx`)
On/off switch. Used in settings and filters.
- Smooth thumb transition
- `role="switch"` + `aria-checked`

#### Divider (`Divider.tsx`)
Horizontal rule using `--color-border`.

#### Skeleton (`Skeleton.tsx`)
Animated shimmer block for loading states. Configurable width/height.

---

### 5. Shared Types (`src/lib/types.ts`)

```ts
export interface User {
  id: string;
  email: string;
  displayName?: string;
}

export interface Deck {
  id: string;
  name: string;
  description?: string;
  totalCards: number;
  dueCards: number;
  newCards: number;
  archivedCards: number;
  lastReviewedAt?: string;
  updatedAt: string;
}

export interface Card {
  id: string;
  deckId: string;
  front: string;
  back: string;
  partOfSpeech?: string;
  sourceUrl?: string;
  sourceContext?: string;
  status: 'new' | 'learning' | 'reviewed' | 'due' | 'archived';
  dueAt?: string;
  createdAt: string;
  updatedAt: string;
}

export interface StudySession {
  deckId: string;
  cards: Card[];
  totalDue: number;
  totalNew: number;
}

export interface ReviewGrade {
  cardId: string;
  grade: 'again' | 'hard' | 'good' | 'easy';
  reviewedAt: string;
}

export interface Stats {
  dueToday: number;
  newToday: number;
  totalDecks: number;
  totalCards: number;
  currentStreak: number;
}
```

---

### 6. Layout Shell (`src/components/layout/`)

#### AppNav (`AppNav.tsx`)
Top navigation bar, height `--nav-height`:
- Left: Memora logo mark + wordmark
- Right: profile avatar or initials + dropdown (Settings, Sign out)
- Mobile: hamburger or condensed nav

#### PageShell (`PageShell.tsx`)
Wrapper that applies max-width centering and consistent horizontal padding:
```tsx
<main style={{ maxWidth: 'var(--content-max-width)', margin: '0 auto', padding: '0 var(--space-4)' }}>
  {children}
</main>
```

#### PageHeader (`PageHeader.tsx`)
Reusable page title area:
- Optional breadcrumb
- Heading (h1)
- Optional subtitle
- Optional action slot (right-aligned button area)

---

### 7. API Helpers (`src/lib/api.ts`)
Base fetch wrapper:
- Reads auth token from cookie or localStorage
- Attaches `Authorization: Bearer` header
- Throws typed errors

Stub functions (to be filled in per chunk):
```ts
export const api = {
  auth: { signIn, signUp, signOut, me },
  decks: { list, get, create, update, delete: deleteDeck },
  cards: { list, get, create, update, archive, delete: deleteCard },
  study: { getSession, submitReview },
  stats: { get },
}
```

---

## Acceptance Criteria
- [ ] Project runs with `npm run dev` and opens in browser
- [ ] All token values defined and applied globally
- [ ] Inter font loads correctly
- [ ] All primitive components render in isolation (add a `/dev` route or Storybook if helpful)
- [ ] Shared types compile without errors
- [ ] AppNav renders on all pages via root layout
- [ ] PageShell applies consistent centering and padding
- [ ] Focus rings visible on all interactive primitives
- [ ] Mobile viewport renders without horizontal overflow

---

## Notes
- Share the token set with the browser extension team — values should match `tokens.css` in the extension
- Do not build any page content in this chunk
- If using Tailwind, map the design tokens to the Tailwind config rather than maintaining two separate systems