# Chunk 01 — Project Scaffold & Manifest

## Goal
Set up the full extension folder structure, build tooling, and manifest. No UI is built in this chunk. This is the foundation every subsequent chunk builds on.

---

## Deliverables

### 1. Build Tooling
- Initialize a project with **Vite** (recommended) or webpack
- TypeScript enabled
- Support multiple entry points: popup, content script, background service worker
- Output to `dist/` with correct file names for manifest references
- Hot reload for popup development (via `vite-plugin-web-extension` or equivalent)

### 2. Folder Structure
```
memora-extension/
├── src/
│   ├── popup/
│   │   ├── index.html
│   │   ├── main.tsx
│   │   └── App.tsx
│   ├── content/
│   │   └── index.ts
│   ├── background/
│   │   └── index.ts
│   ├── shared/
│   │   ├── types.ts         # shared TypeScript types (Card, Deck, User, etc.)
│   │   ├── storage.ts       # typed wrappers around chrome.storage.local
│   │   ├── api.ts           # shared fetch helpers for backend API
│   │   └── constants.ts     # WEB_APP_URL, API_BASE_URL, storage keys
│   └── assets/
│       └── logo.svg
├── public/
│   └── icons/
│       ├── icon-16.png
│       ├── icon-32.png
│       ├── icon-48.png
│       └── icon-128.png
├── manifest.json
├── vite.config.ts
├── tsconfig.json
└── package.json
```

### 3. manifest.json (Chrome MV3)
```json
{
  "manifest_version": 3,
  "name": "Memora",
  "version": "0.1.0",
  "description": "Fast vocabulary capture while reading on the web.",
  "icons": {
    "16": "icons/icon-16.png",
    "32": "icons/icon-32.png",
    "48": "icons/icon-48.png",
    "128": "icons/icon-128.png"
  },
  "action": {
    "default_popup": "popup/index.html",
    "default_icon": {
      "16": "icons/icon-16.png",
      "32": "icons/icon-32.png"
    }
  },
  "background": {
    "service_worker": "background/index.js",
    "type": "module"
  },
  "content_scripts": [
    {
      "matches": ["<all_urls>"],
      "js": ["content/index.js"],
      "run_at": "document_idle"
    }
  ],
  "permissions": [
    "storage",
    "activeTab",
    "identity"
  ],
  "host_permissions": [
    "<all_urls>"
  ]
}
```

### 4. Shared Types (`src/shared/types.ts`)
Define the core types aligned with the web app data model:
```ts
export interface User {
  id: string;
  email: string;
  displayName?: string;
}

export interface Deck {
  id: string;
  name: string;
}

export interface Card {
  id: string;
  front: string;           // word
  back: string;            // definition
  partOfSpeech?: string;
  sourceUrl?: string;
  sourceContext?: string;
  deckId: string;
  createdAt: string;
}

export interface ExtensionStorage {
  authToken?: string;
  user?: User;
  defaultDeckId?: string;
  inlineBubbleEnabled: boolean;
  recentSaves?: Card[];
}
```

### 5. Storage Helpers (`src/shared/storage.ts`)
Typed wrappers for `chrome.storage.local` — `get`, `set`, `clear` operations keyed to `ExtensionStorage` fields.

### 6. API Helpers (`src/shared/api.ts`)
Base fetch wrapper that:
- Reads auth token from extension storage
- Attaches `Authorization: Bearer <token>` header
- Throws typed errors on 4xx/5xx

### 7. Constants (`src/shared/constants.ts`)
```ts
export const WEB_APP_URL = 'https://app.memora.so';
export const API_BASE_URL = 'https://api.memora.so';
export const STORAGE_KEYS = { ... };
```

---

## Acceptance Criteria
- [ ] `npm run dev` starts a development build with hot reload for the popup
- [ ] `npm run build` produces a valid `dist/` folder loadable in Chrome via "Load unpacked"
- [ ] Extension loads in Chrome without manifest errors
- [ ] All entry points (popup, content, background) resolve correctly
- [ ] TypeScript compiles without errors
- [ ] Shared types, storage helpers, and API helpers are importable from both popup and content script

---

## Notes
- Do not start any UI work here
- Firefox compatibility note: MV3 is supported in Firefox 109+. The main divergence is `browser.*` vs `chrome.*` namespace. Use a thin compatibility shim (`webextension-polyfill`) from the start to keep cross-browser clean.
- Keep `shared/` strictly free of DOM or browser-UI dependencies so it's usable in all contexts