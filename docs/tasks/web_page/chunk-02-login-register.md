# Chunk 02 — Login / Register Page

## Goal
Build the authentication entry point. Users can sign in with email/password or Google, and create a new account. This is intentionally the simplest page — the goal is trustworthy, clean, and fast.

---

## Prerequisite Chunks
- Chunk 01 (design system, shared types, API helpers)

---

## Route
`/login` (and `/register` or toggled within the same page — decide below)

---

## Deliverables

### 1. Auth Page Layout
Centered card layout. Not a full marketing page — just the auth surface.

```
┌─────────────────────────────────┐
│                                 │
│         [M]  Memora             │  ← logo, centered
│                                 │
│   Build your vocabulary         │  ← short value prop, text-secondary
│                                 │
│  ┌───────────────────────────┐  │
│  │  [  Login  ] [ Register ] │  │  ← tab toggle between modes
│  ├───────────────────────────┤  │
│  │  Email                    │  │
│  │  ┌─────────────────────┐  │  │
│  │  └─────────────────────┘  │  │
│  │                           │  │
│  │  Password                 │  │
│  │  ┌─────────────────────┐  │  │
│  │  └─────────────────────┘  │  │
│  │                           │  │
│  │  [error message if any]   │  │
│  │                           │  │
│  │  ┌─────────────────────┐  │  │
│  │  │     Sign In         │  │  │  ← btn-primary, full width
│  │  └─────────────────────┘  │  │
│  │                           │  │
│  │  ─────────── or ───────── │  │
│  │                           │  │
│  │  ┌─────────────────────┐  │  │
│  │  │  G  Continue w/     │  │  │  ← btn-secondary, full width
│  │  │     Google          │  │  │
│  │  └─────────────────────┘  │  │
│  └───────────────────────────┘  │
│                                 │
└─────────────────────────────────┘
```

Card width: 400px max, centered horizontally and vertically on the page.
Page background: `--color-bg`.
Card background: `--color-surface`, subtle border, `--shadow-md`, `--radius-xl`.

### 2. Login Mode Fields
- Email (type="email", autocomplete="email")
- Password (type="password", autocomplete="current-password")
- Sign In button (primary, full width)
- Error message area (shown below button on failure)
- Divider
- Continue with Google button

### 3. Register Mode Fields
Same layout, with additions:
- Display name field (optional — can be skipped)
- Password confirmation field
- Button label: "Create account"
- Error states: email already exists, password too short, passwords don't match

### 4. Mode Toggle
- Tab-style toggle at the top of the card: "Login" | "Register"
- Switching clears form state and errors
- URL updates: `/login` ↔ `/register` (or use query param `?mode=register`)

### 5. Auth API Wiring (`src/lib/api.ts`)
```ts
signIn(email: string, password: string): Promise<{ token: string; user: User }>
signUp(email: string, password: string, displayName?: string): Promise<{ token: string; user: User }>
signInWithGoogle(): Promise<{ token: string; user: User }>
```

On success:
- Store token (httpOnly cookie preferred, or localStorage with awareness of XSS tradeoff)
- Redirect to `/` (home page)

On failure:
- Show inline error — keep messages simple and non-technical
- Do not clear the email field on failure

### 6. Auth State
Implement a lightweight auth context or hook (`useAuth`) that:
- Reads current user on app load
- Provides `user`, `signOut`, `isLoading`
- Redirects unauthenticated users from protected routes to `/login`
- Redirects authenticated users away from `/login` to `/`

### 7. Google OAuth
Initiate via backend redirect or frontend OAuth popup — confirm approach with team.
Callback route: `/auth/callback` — handles token exchange and redirects to `/`.

---

## Visual Details
- Logo: centered, top of card, `--font-size-xl`, `--font-weight-semibold`
- Value prop: `--font-size-sm`, `--color-text-secondary`, centered below logo
- Card padding: `--space-8` all sides
- Field spacing: `--space-4` between fields
- Button: full width, `--radius-md`, `--space-4` vertical padding
- Google button: Google icon (SVG) left-aligned, label centered
- Error text: `--font-size-sm`, `--color-destructive`
- Divider: "or" centered in muted text between buttons

---

## Acceptance Criteria
- [ ] Login and register modes render correctly
- [ ] Toggle between modes clears the form
- [ ] Email/password sign-in calls the API and redirects on success
- [ ] Sign-in failure shows an inline error
- [ ] Register creates an account and redirects on success
- [ ] Register shows field-level validation errors
- [ ] Google button initiates the OAuth flow
- [ ] Authenticated users are redirected away from this page
- [ ] Unauthenticated users are redirected here from protected routes
- [ ] Form is keyboard navigable (Tab through fields, Enter to submit)
- [ ] Page is centered and readable on mobile and desktop

---

## Notes
- This page has no app navigation — it's a standalone auth surface (no AppNav)
- Keep the value proposition copy to one short line — this is not a marketing page
- Password show/hide toggle is a nice-to-have but not required for MVP