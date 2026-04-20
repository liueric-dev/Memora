Memora helps users organize flashcard decks and review cards over time. This version is purely flashcard-focused. Do not design notes pages, article reading pages, long-form learning content, or heavy analytics dashboards. The product should feel thoughtful, lightweight, and study-oriented.

IMPORTANT PAGES / ROUTES TO DESIGN
Create designs for these key routes:

1. Home page
2. Login / Register page
3. Deck page
4. Study page

## Also include key built-in states within those pages where useful:
- empty state for no decks
- empty state for no due cards
- study session complete state

CORE UX MODEL
- Home page = overview and launch point
- Deck page = one deck’s cards, deck stats, and study entry
- Study page = distraction-free card review flow
- Review actions should always feel primary
- Management actions should be visible but secondary
- The app should feel calm and focused, not gamified or noisy

VISUAL STYLE
Style the UI as:
- calm
- minimal
- warm
- polished
- modern
- trustworthy

## Inspired by:
- Readwise for study atmosphere
- Linear for structure and cleanliness
- Notion for spacing and clarity

COLOR DIRECTION
- warm off-white or soft neutral app background
- white or very light surface cards
- near-black text
- muted gray secondary text
- one restrained accent color such as indigo or soft blue
- subtle green only for positive progress if needed
- avoid bright, saturated, playful colors

TYPOGRAPHY
- clean modern sans-serif like Inter
- strong hierarchy
- highly readable
- concise dashboard labels
- clean study typography with good spacing

COMPONENT STYLE
- subtle borders
- minimal or no shadows
- rounded corners
- simple line icons
- compact stat pills or chips
- clear primary buttons
- quiet secondary buttons
- clean list rows and cards
- refined spacing, not cramped and not overly airy

HOME PAGE
Purpose: daily overview and fastest route into studying.

## Include:
- top app header with Memora branding and profile/menu
- welcome area or simple page title
- a subtle progress/growth module tied to streaks

GROWTH / STREAK MODULE
Include a calm illustrated visual on the home page that evolves with user consistency, like a small garden, plant bed, or flowers blooming over time. This should feel subtle, elegant, and motivating rather than childish or heavily gamified. It should be a secondary emotional layer, not the main focus of the interface.

## For example:
- early streak = sprouts
- growing streak = more leaves and small flowers
- long streak = fuller blooming garden

## This module should sit near the top of the Home page and accompany simple streak copy like:
- “7 day streak”
- “Your garden is growing”
- “Study today to keep it blooming”

## Also include lightweight stats:
- total decks
- total cards
- due cards
- new cards

## Primary actions:
- Study due cards
- Study all
- Create deck

## Main content:
- deck list as the core surface
- each deck row/card should show:
  - deck name
  - optional short description
  - total cards
  - due count
  - new count
  - last reviewed or updated
  - Study action
  - Open/View action
  - overflow menu

## Important:
- keep the home page highly scannable
- this should feel like a study dashboard, not an analytics product
- the streak garden should add warmth without distracting from core actions

LOGIN / REGISTER PAGE
Purpose: simple authentication flow.
Include:

    Memora brand mark/name
    short value proposition
    email and password fields
    sign in and create account actions
    a clean toggle or link between login and register modes
    optional social sign-in only if it fits naturally

Important:

    keep this page extremely simple
    centered auth card layout
    lots of clarity and trust
    avoid marketing-page complexity

DECK PAGE Purpose: focused page for one deck, showing deck status, cards, and study entry.
Include:

    breadcrumb or back navigation
    deck title
    optional short description
    compact stats row:
        total cards
        due cards
        new cards
        last reviewed
    primary actions:
        Study deck
        Study due
    secondary actions:
        Add card
        Edit deck
        More menu

Main content:

    card list as the primary content area
    each card row should show:
        front/prompt preview
        back/answer preview snippet
        status such as due, new, learning, reviewed
        optional tags
        quick actions like edit and delete
    allow this page to feel structured and easy to scan

Important:

    this page should clarify why the deck exists and what to do next
    it should feel like both a card management surface and a launch point into review
    do not turn it into a dense admin table

STUDY PAGE Purpose: distraction-free flashcard review flow.
Include:

    minimal header with deck name and progress
    current card count / session progress
    central flashcard area
    front of card first
    reveal answer interaction
    review grading actions after reveal, such as:
        Again
        Hard
        Good
        Easy

Layout goals:

    keep attention on the card
    strong visual focus
    minimal surrounding UI
    clear progression through the session

Also design these study states:

    front of card
    revealed answer
    session complete state

Session complete state should include:

    positive but calm completion message
    cards reviewed count
    optional streak reinforcement
    actions such as:
        Back to Home
        Study again
        Open another deck

EMPTY STATES Also include thoughtful empty states for:

    no decks yet on home page
    no cards in a deck
    no due cards today

These should feel encouraging, clean, and actionable.

RESPONSIVE BEHAVIOR Design mobile-first but make the screens work cleanly on desktop as well.
Mobile:

    single-column layouts
    stacked controls
    easy tap targets
    compact but readable dashboard cards

Desktop:

    more spacious layout
    optional left navigation or simple top navigation
    wider deck lists
    centered study experience with constrained width

OVERALL FEEL The product should feel:

    serious but warm
    focused
    intelligent
    calm
    habit-forming
    premium but simple

Avoid:

    noisy gamification
    childish visuals
    cluttered analytics
    overly playful illustrations
    overly corporate enterprise styling

Generate polished high-fidelity mockups with a consistent design system for all key routes and states