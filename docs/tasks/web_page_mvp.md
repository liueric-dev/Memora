# Task: Build Memora Web App MVP Pages

## Objective
Design and implement the core web app MVP pages for Memora, a calm, modern flashcard study app focused on long-term retention.

This MVP is strictly flashcard-focused. Do not include notes, article reading, document annotation, complex analytics, or non-core learning workflows.

---

## Product Scope
Memora helps users:
- create flashcard decks
- manage cards inside decks
- review cards over time
- quickly resume daily studying

## The product should feel:
- calm
- minimal
- warm
- modern
- premium but simple
- focused on studying

## Avoid:
- noisy gamification
- childish visuals
- cluttered dashboards
- enterprise-heavy admin interfaces
- unnecessary complexity

---

## Routes to Create

### 1. Home Page
**Purpose:** Daily overview and primary entry point into studying.

#### Must include
- top navigation or app header
- Memora branding
- profile/menu area
- welcome title or dashboard heading
- subtle streak/progress module near the top
- lightweight stats:
  - due cards
  - new cards
  - total decks
  - total cards
- primary actions:
  - Study due cards
  - Study all
  - Create deck
- deck list as the main content area

#### Each deck item should include
- deck name
- optional short description
- total cards
- due count
- new count
- last reviewed or updated
- Study action
- Open/View action
- overflow menu

#### Also design/support
- empty state for no decks
- empty state for no due cards

---

### 2. Login / Register Page
**Purpose:** Authentication entry point.

#### Must include
- Memora brand mark/name
- short value proposition
- email field
- password field
- sign in action
- create account action
- toggle or link between login and register
- optional social sign-in only if it fits naturally

#### Requirements
- centered auth card layout
- simple and trustworthy
- no marketing page complexity

---

### 3. Deck Page
**Purpose:** View one deck, manage its cards, and enter study mode.

#### Must include
- breadcrumb or back navigation
- deck title
- optional short description
- compact stats row:
  - total cards
  - due cards
  - new cards
  - last reviewed
- primary actions:
  - Study deck
  - Study due
- secondary actions:
  - Add card
  - Edit deck
  - More menu

#### Main content
Card list as primary surface.

#### Each card row should include
- front/prompt preview
- back/answer snippet
- status such as due, new, learning, reviewed
- optional tags
- quick actions like edit and delete

#### Also design/support
- empty state for no cards in deck

---

### 4. Study Page
**Purpose:** Distraction-free flashcard review experience.

#### Must include
- minimal header with deck name
- session progress indicator
- current card count / progress
- central flashcard area
- front of card first
- reveal answer interaction
- review grading actions after reveal:
  - Again
  - Hard
  - Good
  - Easy

#### Also design/support these states
- front of card
- revealed answer
- session complete state
- Session complete state should include

    calm positive completion message
    cards reviewed count
    optional streak reinforcement
    actions:
        Back to Home
        Study again
        Open another deck

Growth / Streak Module

Include a subtle growth-based visual on the Home page tied to study consistency.
Requirements

    should feel calm and elegant
    should not dominate the interface
    should not feel like loud gamification
    can use a small garden / plant / bloom metaphor
    should work as a secondary motivational layer

Include

    streak count
    short supporting copy
    tasteful illustration or visual module

Design System Direction
Visual style

Use a design language that feels:

    calm
    warm
    minimal
    polished
    modern
    trustworthy

Inspiration

    Readwise for atmosphere
    Linear for structure
    Notion for spacing and simplicity

Colors

    warm off-white or soft neutral page background
    white or lightly tinted surfaces
    near-black primary text
    muted gray secondary text
    one restrained accent color like indigo or soft blue
    subtle green only where useful for positive states

Typography

    Inter or similar modern sans-serif
    readable hierarchy
    concise labels
    clean spacing

Components

    soft rounded corners
    subtle borders
    minimal shadows
    clean buttons
    simple chips and badges
    refined list and card styling
    light iconography

Responsive Requirements

Design mobile-first, but ensure layouts also work cleanly on desktop.
Mobile

    single-column layouts
    stacked controls
    touch-friendly tap targets
    compact but readable cards and lists

Desktop

    more spacious layout
    optional side navigation or top navigation
    wider deck/content layouts
    centered study experience with constrained width

Deliverables

Create or implement the following:

    Home page
    Login / Register page
    Deck page
    Study page

Also include:

    no decks empty state
    no cards in deck empty state
    no due cards empty state
    study session complete state

Acceptance Criteria
General

    all pages share a consistent design system
    layouts feel calm, modern, and focused
    navigation between core routes is clear
    primary study actions are visually prominent
    management actions remain secondary

Home page

    user can quickly understand what to study next
    deck list is easy to scan
    growth/streak area adds warmth without distracting

Login / Register page

    auth flow feels simple and trustworthy
    layout is clean and centered

Deck page

    user can understand deck status at a glance
    user can launch study quickly
    card management is clear but not overly dense

Study page

    study experience is visually focused and distraction-free
    reveal-answer flow is clear
    grading actions are easy to use
    completion state feels satisfying but calm

Notes

Keep the MVP intentionally small. Prefer clarity and polish over feature breadth. If implementation tradeoffs arise, prioritize:

    study flow clarity
    deck overview clarity
    calm visual quality
    responsive usability

