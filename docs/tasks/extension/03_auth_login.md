# Chunk 03 — Auth: Login Screen (Popup State 1.1)

## Goal
Build the popup login screen and wire it up to the shared backend auth. After successful sign-in, auth state is persisted in extension storage and the popup transitions to the signed-in state (built in Chunk 04).

---

## Prerequisite Chunks
- Chunk 01 (scaffold, shared types, storage helpers, API helpers)
- Chunk 02 (design tokens, base styles)

---

## Deliverables

### 1. LoginScreen Component (`src/popup/screens/LoginScreen.tsx`)

#### Layout (top to bottom, centered)
1. Memora logo mark + wordmark
2. Heading: **"Welcome back"**
3. Subtitle: **"Sign in to continue capturing vocabulary"**
4. Email input field (label: "Email")
5. Password input field (label: "Password", type password)
6. Sign In button (primary, full width)
7. Error message area (shown only on failure)
8. Divider with "or" label
9. Continue with Google button (secondary, full width, Google icon)
10. Footer text: "Don't have an account?" + "Create one" link → opens web app signup in new tab

#### Behavior
- Pressing Enter in either field submits the form
- Sign In button shows loading state during request
- On success: store auth token and user in extension storage → trigger navigation to signed-in state
- On failure: show inline error message below the sign-in button ("Invalid email or password")
- Google button: initiate OAuth flow via `chrome.identity.launchWebAuthFlow`

### 2. Auth API (`src/shared/api.ts` additions)
```ts
// Email/password sign-in
signIn(email: string, password: string): Promise<{ token: string; user: User }>

// Google OAuth — returns auth token after redirect
signInWithGoogle(): Promise<{ token: string; user: User }>

// Validate existing token (called on popup open)
validateToken(token: string): Promise<User | null>
```

### 3. Auth State Management
On popup open (`src/popup/App.tsx`):
1. Read `authToken` from extension storage
2. If token exists, call `validateToken`
   - Valid → render signed-in state
   - Invalid/expired → clear storage → render login screen
3. If no token → render login screen

### 4. Storage Updates
After successful sign-in, write to extension storage:
```ts
{
  authToken: string,
  user: User
}
```

On sign-out (used in later chunks): clear both fields.

---

## Visual Spec

```
┌──────────────────────────────┐  ← 360px wide
│                              │
│         [M] Memora           │  ← logo, centered, top padding 32px
│                              │
│      Welcome back            │  ← text-lg, font-semibold
│  Sign in to continue...      │  ← text-sm, text-secondary
│                              │
│  Email                       │
│  ┌────────────────────────┐  │
│  │                        │  │
│  └────────────────────────┘  │
│                              │
│  Password                    │
│  ┌────────────────────────┐  │
│  │                        │  │
│  └────────────────────────┘  │
│                              │
│  ┌────────────────────────┐  │
│  │       Sign In          │  │  ← btn-primary
│  └────────────────────────┘  │
│                              │
│  [error message if any]      │  ← text-sm, color-destructive
│                              │
│  ─────────── or ─────────    │  ← divider
│                              │
│  ┌────────────────────────┐  │
│  │  G  Continue w/ Google │  │  ← btn-ghost w/ border
│  └────────────────────────┘  │
│                              │
│  Don't have an account?      │
│  Create one ↗               │  ← text-accent, opens new tab
│                              │
└──────────────────────────────┘
```

---

## Acceptance Criteria
- [ ] Login screen renders correctly at 360px width
- [ ] Email/password fields are functional and submit on Enter
- [ ] Sign in button shows loading spinner during request
- [ ] Successful sign-in persists token and user in extension storage
- [ ] Failed sign-in shows clear inline error message
- [ ] Google OAuth button initiates the correct flow
- [ ] "Create one" link opens the web app signup page in a new tab
- [ ] On subsequent popup opens with a valid token, login screen is skipped
- [ ] Expired/invalid token clears storage and shows login screen
- [ ] All interactive elements have visible focus states

---

## Notes
- `chrome.identity.launchWebAuthFlow` requires the web app to redirect back to `chrome-extension://<id>/...` — coordinate the redirect URI with the backend/web app team
- Keep error messages short and non-technical
- Do not show the password in plain text; include a show/hide toggle if practical, but skip if it adds significant scope