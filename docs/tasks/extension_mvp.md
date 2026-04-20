# Task: Build Memora Browser Extension MVP

## Objective
Build the first Memora browser extension experience for fast vocabulary capture while reading on the web.

The extension is a companion surface to the web app. It should stay small, focused, and utility-oriented. It helps users understand and save words quickly without pulling them into a heavy interface.

This task covers the extension popup, the inline definition bubble, and the content script infrastructure that connects them.

---

## Product Scope

### The extension is for
- quick vocabulary capture while reading
- quick confirmation of recent activity
- lightweight controls and settings
- fast corrective actions for recent saves
- inline definitions on the page

### The extension is not for
- full library management
- deep editing workflows
- long review sessions
- complex deck administration
- replacing the web app

If a flow feels too large for a popup it should move to the web app.

---

## Core Demo Flow

## The extension MVP should support this end-to-end workflow:

1. user is signed in
2. user is reading a webpage
3. user highlights a word
4. Memora shows an inline definition bubble near the selection
5. user saves the word to a deck in seconds
6. user opens the popup
7. user sees the 3 most recent saves
8. user can edit or soft delete a recent save
9. user can undo deletion
10. user can open the web app for deeper management or review

---

## Browser Support
- primary target: Chrome
- secondary target: Firefox if feasible within a clean shared architecture
- if browser differences create significant complexity document the tradeoff and propose the cleanest first milestone

---

## Features

### 1. Extension Popup
### 2. Inline Definition Bubble

---

## Feature 1: Extension Popup

### Purpose
Compact control center for the extension. Quick access to settings, recent saves, and the web app.

### Popup Width
360px fixed width.

---

### Popup States

#### 1.1 Login Screen
**Purpose:** authenticate before using the extension.

##### Must include
- centered Memora logo
- heading and subtitle
- email field
- password field
- sign in button
- divider
- Google sign-in button
- footer link to create account

##### Requirements
- simple centered layout
- clean and trustworthy
- compact for popup context

---

#### 1.2 Default Signed-In State
**Purpose:** main control center after authentication.

##### Must include in this order
1. Header
2. Deck selector
3. Inline bubble toggle
4. Recent saves section
5. Footer

##### Header
- Memora logo mark
- app name
- action to open full web app

##### Deck Selector
- dropdown to choose default deck for new saves
- shows currently selected deck
- dropdown menu listing all decks
- footer action inside dropdown to create new deck

##### Inline Bubble Toggle
- label: Inline highlight definition bubble
- short helper description
- toggle switch
- persisted on/off state across sessions

##### Recent Saves
- last 3 saved words
- each row shows:
  - word
  - part of speech
  - short definition
  - hidden edit and delete actions revealed on hover

##### Footer
- action to open full web app

---

1.3 Recent Save Hover State

Purpose: reveal actions for a recent word row.
Behavior

On hover:

    row gets soft background highlight
    edit and delete icon buttons appear
    actions remain compact and secondary

1.4 Inline Edit State

Purpose: quick editing of a saved word directly in the popup.
Must include

    editable word field
    editable definition field
    field labels
    cancel action
    save action

Requirements

    inline within the recent saves list
    compact form layout
    calm styling
    editing should be intentionally minimal
    if a change requires too much space or complexity direct the user to the web app

1.5 Delete Undo State

Purpose: feedback after deleting a word.
Must include

    confirmation text
    deleted word name
    undo action

Requirements

    temporary banner
    subtle and non-disruptive
    auto-dismiss after a few seconds
    uses soft delete
    consistent with web app deletion model

Feature 2: Inline Definition Bubble
Purpose

A small floating UI surface that appears near text on a webpage to show a definition and allow quick saving while reading.

The bubble supports lightweight vocabulary learning without leaving the reading context. It should feel like a natural extension of the reading experience.
User Flow
From popup

User can toggle inline bubble on or off.
When on:

    extension may show a definition bubble near selected or highlighted words on supported pages

When off:

    no inline bubble appears on any page

Trigger

For MVP use a clear trigger:

    user selects a word
    user clicks a highlighted saved word

Preferred MVP approach:

    click or text selection trigger
    avoid hover-only dependence

Bubble Content

The bubble should include:

    word
    part of speech if available
    short definition
    save button or saved state
    close / dismiss action

Optional:

    deck name if saving into a default deck

Bubble Actions

Support:

    save to default deck
    dismiss / close

If already saved:

    show passive Saved state instead of duplicate action

Bubble States
2.1 Default State

    word visible
    definition visible
    save action available

2.2 Saved State

    save action replaced by Saved label
    optional subtle confirmation icon

2.3 Dismissed State

    bubble closes cleanly
    easy to reopen by retriggering selection or click

2.4 Disabled State

    when inline bubble is toggled off the feature does not appear at all

Bubble Positioning

    anchor bubble near selected or clicked text
    avoid covering the selected word when possible
    keep within viewport bounds
    prefer simple placement for MVP:
        above selection if space exists
        otherwise below

Bubble Dismiss Behavior

Dismiss when:

    user clicks close
    user clicks outside the bubble
    user presses Escape
    selection context is cleared

Bubble Save Behavior

When user clicks Save:

    save word to the selected default deck
    update bubble UI to Saved state
    do not require popup interaction to complete save

Bubble Performance

    bubble should appear quickly
    interaction should feel lightweight
    no jarring reflow or page disruption

Bubble Suggested Structure

    top row: word + optional part of speech + close button
    middle: short definition
    bottom row: save action or saved status

Save Data Model
When a word is saved from the inline bubble:

    it should be associated with the current user
    it should be saved to the default deck unless the user chooses another
    relevant capture data should be stored when available:
        selected word
        surrounding context or example text
        source URL
        timestamps

Saved word data should align with the web app data model.

The extension should not create a parallel or inconsistent storage model unless there is a deliberate offline strategy later.
Sign-In and Data Access

The extension should use the same user account and product data as the web app.
Prefer an architecture that keeps:

    auth consistent across extension and web app
    API contracts shared where practical
    data models aligned across surfaces

If extension auth requires product-specific tradeoffs surface them clearly before implementation.
Design Requirements
Shared Visual Language

Both the popup and inline bubble should share the same design language as the web app.
Tone

    calm
    lightweight
    premium
    unobtrusive
    readable
    fast
    trustworthy

Should not feel like

    an ad tooltip
    an aggressive educational overlay
    a browser notification
    a chat widget
    a dashboard crammed into a popup

Colors

    warm off-white or soft neutral backgrounds
    white or lightly tinted surfaces
    near-black primary text
    muted gray secondary text
    one restrained accent color
    subtle rose for destructive actions
    subtle green only for positive confirmation

Typography

    Inter or similar modern sans-serif
    readable hierarchy
    concise labels
    clean spacing
    compact sizing appropriate for extension context

Components

    soft rounded corners
    subtle borders
    minimal shadows
    clean buttons
    refined list styling
    light iconography

Popup Specific Style

    fixed width 360px
    white background
    soft border
    rounded corners
    subtle layered shadow
    compact vertical sections separated by light borders

Inline Bubble Specific Style

    compact tooltip-like size
    white or lightly tinted surface
    soft border
    compact shadow
    rounded corners
    dark text
    muted secondary text
    restrained accent use

Interaction Guidelines
Hover behavior

    reveal row actions on hover
    subtle background shift
    no dramatic motion

Dropdown behavior

    compact menu
    soft shadow
    clear selected state

Transitions

Use restrained transitions:

    fast for icon and opacity changes
    medium for buttons and toggles
    overall calm not playful

Inline bubble transitions

    fade in quickly on trigger
    fade out on dismiss
    no bouncy or dramatic animation

Accessibility
General

    clear contrast between text and background
    visible focus states
    readable small text
    keyboard-friendly controls
    hover actions also accessible by keyboard

Inline bubble

    dismissible by Escape key
    focusable save and close actions
    readable at common browser zoom levels
    does not trap focus on the page

Technical Expectations
Architecture

The extension should be built with clean boundaries between:

    popup UI
    content script logic
    background script
    API and data access

Popup architecture

    popup manages user preferences
    preferences stored in extension storage
    popup communicates with background script as needed

Inline bubble architecture

    popup manages inline bubble enabled preference
    preference stored in extension storage
    content script reads this preference
    content script is responsible for:
        detecting trigger interaction
        rendering bubble
        handling dismiss
        initiating save action

Suggested implementation pieces

    inlineBubbleEnabled
    setting in extension storage
    content script bubble component
    shared API or utility for saving word to deck
    simple positioning utility
    event listeners for:
        text selection
        click
        outside click
        escape key

Storage

    selected default deck
    inline bubble enabled state
    authentication state
    recent saves cache if appropriate

Shared with web app

    reuse shared types or utilities with the web app where useful
    maintain consistent API contracts
    align data models across surfaces
    do not duplicate complex management flows that belong in the web app

Acceptance Criteria
Sign-in

    user can sign in from the popup
    auth state is consistent with the web app

Popup

    user can select a default deck
    user can toggle inline bubble on and off
    toggle state persists correctly across sessions
    user can view the 3 most recent saves
    user can edit a recent save inline in the popup
    user can soft delete a recent save
    user can undo a deletion
    user can open the full web app from the popup

Inline bubble

    bubble appears only when the feature is enabled
    bubble appears near the relevant text on the page
    bubble shows word and short definition
    user can save from the bubble
    saved state is clearly shown after saving
    user can dismiss the bubble easily
    bubble does not feel visually noisy or obstructive
    bubble does not disrupt page layout or reflow

Save data

    saved data is reflected in the shared product backend
    saved data aligns with the web app data model
    capture metadata is stored when available

Design

    popup and bubble share consistent visual language
    all surfaces feel calm modern and premium
    interactions feel lightweight and responsive
    compact and readable at common sizes

Notes

Keep this as an MVP. Prefer a narrow reliable interaction model over a clever but fragile one.
Prioritize:

    clear enable and disable control for the inline bubble
    stable bubble rendering on real webpages
    quick save flow from bubble to backend
    unobtrusive page behavior
    calm popup experience
    consistent styling across popup and bubble
    reliable data flow to shared backend

If implementation tradeoffs arise prefer:

    reliability over cleverness
    simplicity over feature breadth
    polish over quantity
    calm interactions over flashy ones
    shared architecture over duplicated logic
