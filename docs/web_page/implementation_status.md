# Memora Web App Implementation Status

## Overview

This document tracks the implementation progress of the Memora web app.

---

## Chunk 01: Project Scaffold & Design System - COMPLETE

### Completed Files

#### Configuration
- `package.json` - Project dependencies (Next.js, Tailwind, Supabase)
- `tailwind.config.ts` - Tailwind config with design token theme extension
- `next.config.ts` - Next.js configuration with API base URL env
- `.env.example` - Environment variables template
- `src/styles/tokens.css` - All design tokens (60+ CSS custom properties)
- `src/styles/base.css` - Base styles, reset, typography, focus rings
- `src/styles/index.css` - Combined styles import

#### Types & API
- `src/lib/types.ts` - Shared TypeScript interfaces (User, Deck, Card, etc.)
- `src/lib/api.ts` - API client with httpOnly cookie authentication

#### UI Components
- `src/components/ui/Button.tsx` - Primary, secondary, ghost, destructive variants
- `src/components/ui/Input.tsx` - Text input with label, error, helper text
- `src/components/ui/Badge.tsx` - Status badges (new, due, learning, reviewed, archived)
- `src/components/ui/Chip.tsx` - Small inline labels
- `src/components/ui/IconButton.tsx` - Icon-only buttons
- `src/components/ui/Menu.tsx` - Dropdown menu with keyboard support
- `src/components/ui/Toggle.tsx` - On/off switch with accessibility
- `src/components/ui/Divider.tsx` - Horizontal divider
- `src/components/ui/Skeleton.tsx` - Loading skeleton variants
- `src/components/ui/Modal.tsx` - Accessible modal with focus trap

#### Layout Components
- `src/components/layout/AppNav.tsx` - Top navigation with profile menu
- `src/components/layout/PageShell.tsx` - Centered page wrapper with max-width
- `src/components/layout/PageHeader.tsx` - Reusable page header with breadcrumb

#### Routes
- `src/app/page.tsx` - Home page (redirects to /dev)
- `src/app/dev/page.tsx` - Component playground for testing primitives
- `src/app/layout.tsx` - Root layout with Inter font
- `src/app/globals.css` - Global styles

### Verification

Run `npm run dev` and visit http://localhost:3000/dev to see all components rendered and testable.

---

## Chunk 02: Login/Register - TODO

### Planned Files

- `src/app/login/page.tsx` - Login form
- `src/app/register/page.tsx` - Register form
- `src/lib/auth.ts` - Auth context/hook (useAuth)
- `src/app/api/auth/signin/route.ts` - Email/password sign in
- `src/app/api/auth/signup/route.ts` - Email/password sign up
- `src/app/api/auth/google/route.ts` - Google OAuth initiation
- `src/app/api/auth/callback/route.ts` - Google OAuth callback

### Backend Endpoints Needed

- `POST /api/auth/signin` - Verify credentials, set httpOnly cookie
- `POST /api/auth/signup` - Create user, set httpOnly cookie
- `GET /api/auth/google` - Google OAuth redirect URL
- `GET /api/auth/callback` - Handle Google OAuth callback
- `POST /api/auth/signout` - Clear httpOnly cookie
- `GET /api/auth/me` - Return current user or null

---

## Chunk 03: Home Page - TODO

### Planned Files

- `src/components/home/StatsRow.tsx`
- `src/components/home/StudyBanner.tsx`
- `src/components/home/DeckList.tsx`
- `src/components/home/DeckRow.tsx`
- `src/components/home/CreateDeckModal.tsx`

### Backend Endpoints Needed

- `GET /api/stats` - Return user stats
- `GET /api/decks` - List user's decks
- `POST /api/decks` - Create new deck

---

## Chunk 04: Deck Page - TODO

### Planned Files

- `src/app/decks/[id]/page.tsx`
- `src/components/deck/DeckHeader.tsx`
- `src/components/deck/DeckStats.tsx`
- `src/components/deck/CardFilterBar.tsx`
- `src/components/deck/CardList.tsx`
- `src/components/deck/CardRow.tsx`
- `src/components/deck/AddCardModal.tsx`
- `src/components/deck/EditDeckModal.tsx`

### Backend Endpoints Needed

- `GET /api/decks/[id]` - Deck detail
- `PATCH /api/decks/[id]` - Update deck
- `DELETE /api/decks/[id]` - Delete deck
- `GET /api/decks/[id]/cards` - List cards in deck
- `POST /api/decks/[id]/cards` - Create card
- `PATCH /api/cards/[id]` - Update card (edit/archive)
- `DELETE /api/cards/[id]` - Delete card

---

## Chunk 05: Study Page - TODO

### Planned Files

- `src/app/study/[deckId]/page.tsx`
- `src/app/study/all/page.tsx`
- `src/components/study/StudyHeader.tsx`
- `src/components/study/StudyCard.tsx`
- `src/components/study/GradeButtons.tsx`
- `src/components/study/SessionComplete.tsx`

### Backend Endpoints Needed

- `GET /api/study/[deckId]` - Get study session for deck
- `GET /api/study/all` - Get study session across all decks
- `POST /api/study/review` - Submit review grade (FSRS calculation)

### Dependencies

- Install `ts-fsrs` library
- Implement FSRS scheduling logic

---

## Chunk 06: Polish & QA - TODO

No new files. Verification and fixes only:
- Responsive audit (375px, 430px, 768px, 1280px, 1440px)
- Accessibility audit (WCAG AA contrast, focus states, keyboard nav)
- Navigation flows
- Error states
- Visual consistency

---

## Next Steps

1. **Chunk 02 (Login/Register)**: Implement auth with httpOnly cookies and Google OAuth
2. **Backend API**: Implement all authentication and CRUD endpoints
3. **Chunk 03-05**: Build pages in sequence once auth is stable

---

## Environment Setup

1. Copy `.env.example` to `.env.local`
2. Set `NEXT_PUBLIC_API_BASE_URL` to your backend URL
3. For Google OAuth, add `NEXT_PUBLIC_GOOGLE_CLIENT_ID`
4. Run `npm run dev` to start
