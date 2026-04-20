# Memora Web App

A calm, lightweight vocabulary learning tool built with Next.js, TypeScript, and Tailwind CSS.

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS with design tokens
- **Authentication**: httpOnly cookies (Supabase Auth compatible)
- **Backend**: Supabase/Postgres (backend API to be implemented)

## Getting Started

### Prerequisites

- Node.js 18+
- npm or pnpm

### Installation

1. Copy the environment template and configure:
   ```bash
   cp .env.example .env.local
   ```

2. Set your backend API URL:
   ```
   NEXT_PUBLIC_API_BASE_URL=http://localhost:3001
   ```

3. Install dependencies:
   ```bash
   npm install
   ```

4. Run the development server:
   ```bash
   npm run dev
   ```

5. Open [http://localhost:3000](http://localhost:3000)

## Project Structure

```
memora/
├── src/
│   ├── app/                 # Next.js App Router pages
│   │   ├── dev/            # Component playground (dev only)
│   │   ├── layout.tsx      # Root layout
│   │   └── page.tsx        # Home page
│   ├── components/
│   │   ├── ui/             # Primitive UI components
│   │   └── layout/         # Layout components (Nav, Shell)
│   ├── lib/                # Utilities, types, API client
│   └── styles/             # Design tokens, base styles
├── docs/
│   └── tasks/
│       └── web_page/       # Task documentation
└── package.json
```

## Design Tokens

All design tokens are defined in `src/styles/tokens.css` and mapped to Tailwind config. These tokens are shared with the browser extension for visual consistency.

Key tokens:
- Colors: `--color-*` (surfaces, text, accents, semantic)
- Spacing: `--space-*` (8pt base grid)
- Typography: `--font-size-*`, `--font-weight-*`, `--line-height-*`
- Radius: `--radius-*` (4px to 20px)
- Shadows: `--shadow-sm/md/lg`

## Current Implementation Status

### Chunk 01: Scaffold & Design System - COMPLETE

All UI primitives and layout components are implemented:
- Button (4 variants, 3 sizes)
- Input (with error/helper states)
- Badge (5 status variants)
- Chip, IconButton, Menu, Toggle, Divider, Skeleton, Modal
- AppNav, PageShell, PageHeader

Visit `/dev` to see all components in the playground.

### Chunk 02-06: TODO

See `docs/web_page/implementation_status.md` for detailed progress tracking.

## Backend API

The web app expects a backend API at the URL specified in `NEXT_PUBLIC_API_BASE_URL`. See `src/lib/api.ts` for the expected API contract.

### Required Endpoints

See `docs/tasks/web_page/` for detailed endpoint specifications per chunk.

### FSRS Integration

Chunk 05 will integrate `ts-fsrs` for spaced repetition scheduling.

## Environment Variables

| Variable | Description |
|----------|-------------|
| `NEXT_PUBLIC_API_BASE_URL` | Backend API URL (required) |
| `NEXT_PUBLIC_GOOGLE_CLIENT_ID` | Google OAuth client ID (optional) |

## Development

### Running the Dev Server

```bash
npm run dev
```

### Building for Production

```bash
npm run build
npm run start
```

### Linting

```bash
npm run lint
```

## Project Philosophy

Memora is designed to be:
- **Minimal**: Clean, calm interface without visual noise
- **Focused**: Captures vocabulary without breaking reading flow
- **Accessible**: WCAG AA compliant, keyboard navigable
- **Consistent**: Shared design tokens across web and extension

## Contributing

This is an active implementation. See `docs/tasks/web_page/` for the implementation roadmap and task-specific documentation.
