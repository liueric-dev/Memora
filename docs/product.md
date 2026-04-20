# Memora Product Overview

## Summary

Memora is a vocabulary learning product designed around real reading behavior on the web. It helps users capture unfamiliar words in context without breaking focus, then organize and review those words later.

## The core experience begins while reading: a user highlights a word on a webpage, sees a lightweight inline definition bubble, and can save the word as a flashcard. The browser extension supports this capture workflow and provides a compact popup for quick controls and recent activity. The web app is the fuller surface for managing saved vocabulary, organizing decks, and reviewing cards.

Memora is intended to feel calm, minimal, premium, and highly usable. It should reduce friction in the moment of reading and make vocabulary capture feel natural rather than disruptive.

---

## Target Users

Memora is for people who encounter new vocabulary while reading online and want a lightweight way to retain it.

## Primary users include:
- language learners
- students
- researchers
- knowledge workers
- curious readers who regularly read essays, articles, newsletters, and long-form content online

These users are often willing to save useful words, but many existing tools interrupt their reading flow or require too much effort at the moment of capture.

---

## Problem Statement

People frequently encounter unfamiliar or interesting words while reading on the web, but existing vocabulary workflows are awkward.

## Common pain points:
- looking up a word disrupts reading momentum
- saving vocabulary often requires switching apps or tabs
- many flashcard workflows feel too heavy for quick capture
- vocabulary tools often feel disconnected from the original reading context
- browser-based reading and later review are not well linked

Memora solves this by making vocabulary capture happen directly inside the reading experience, then providing a clean path to organize and review saved words afterward.

---

## Core Product Promise

Memora turns real web reading into a lightweight vocabulary capture and review workflow.

## The product promise is:
- capture words without breaking focus
- preserve useful context from real reading
- make saving vocabulary feel fast and natural
- provide a calmer, cleaner alternative to bloated study tools
- separate quick capture from deeper review in the right surfaces

---

## Product Surfaces

Memora has three main product surfaces.

### 1. Inline Definition Bubble
This is the primary capture surface.

## When a user highlights a single word on a webpage, Memora can show a small inline bubble near the selection. The bubble should provide:
- the selected word
- a concise definition
- optional supporting context
- a clear action to save the word

This interaction should be fast, lightweight, and minimally disruptive. It exists to support reading, not replace it.

### 2. Browser Extension Popup
The extension popup is a compact control center for the reading workflow.

## It is not the primary place where users create flashcards. Instead, it supports quick control and recent activity. It should allow users to:
- choose a default deck
- turn the inline definition bubble on or off
- view the last 3 saved words
- quickly edit or delete recent saves
- open the full web app
- sign in when needed

The popup should be optimized for a small browser extension surface and feel calm, compact, and efficient.

### 3. Web App
The web app is the fuller product surface for management and review. It also works as a standalone product — users can create and manage cards directly without the extension.

## It should provide a clean place to:
- view saved vocabulary
- create new cards manually (front/back with optional metadata)
- manage decks
- edit and archive saved cards
- review vocabulary over time using FSRS scheduling
- view lightweight study stats including streak
- access account and settings

The web app should feel consistent with the extension and inline bubble, while allowing more depth and flexibility.

---

## Core User Workflows

### Workflow 1: Save a word while reading
1. User is reading a webpage.
2. User highlights a single word.
3. Memora shows an inline definition bubble.
4. User reviews the definition.
5. User saves the word to a default or selected deck.

This is the primary workflow and should be extremely fast and low-friction.

### Workflow 2: Manage quick settings in the extension
1. User opens the browser extension popup.
2. User checks or changes the default deck.
3. User enables or disables the inline definition bubble.
4. User glances at recent saved words.
5. User optionally edits or deletes a recent save.

This workflow should feel compact, fast to scan, and optimized for a small popup.

### Workflow 3: Continue in the web app
1. User opens the full web app from the extension or directly.
2. User browses saved words and decks.
3. User edits entries in more detail if needed.
4. User reviews vocabulary over time.

This workflow supports deeper organization and study beyond the quick capture moment.

---

## MVP Scope

The initial version of Memora should focus on the smallest useful end-to-end product that validates the core reading-to-saving workflow.

### MVP includes
- user authentication
- browser extension popup
- inline word highlight interaction
- inline definition bubble
- ability to save a highlighted word
- default deck selection
- toggle for enabling/disabling the inline bubble
- recent saves list in the extension popup
- quick edit for recent saves
- quick delete for recent saves
- undo after deletion
- link to open the full web app
- web app for viewing and managing saved vocabulary
- manual card creation in the web app (front/back with optional metadata)
- deck management (create, edit, delete)
- card archiving (remove from review rotation without deleting)
- review flow using FSRS (Free Spaced Repetition Scheduler) with grading
- lightweight study stats including streak tracking
- settings needed for the extension workflow

### MVP goal
A user should be able to install Memora, sign in, highlight a word while reading, save it in seconds, and later find, manage, and review that word in the web app. The web app also works as a standalone product — users can create and study cards directly without the extension.

---

## Non-Goals for MVP

The first version should avoid expanding into broader study-tool complexity too early.

### Not in MVP
- mobile apps
- collaborative decks
- social features
- heavy gamification (points, leaderboards, badges, rewards)
- rich analytics dashboards
- complex onboarding flows
- bulk import/export tools
- AI-generated lesson plans
- multi-language grammar tooling
- deep annotation systems
- browser-independent desktop apps

These can be explored later if the core capture-and-review workflow proves valuable.

---

## UX Principles

### 1. Capture should not break focus
The act of saving a word should feel like a natural part of reading, not a disruptive task switch.

### 2. Small surfaces should stay small
The extension popup should remain compact and utility-focused. It should not try to become a full application.

### 3. The web app provides depth
More detailed organization, editing, and review should happen in the web app, where there is more space and more user attention.

### 4. Calm over noisy
The product should feel restrained, quiet, and premium. It should avoid visual clutter, unnecessary decoration, and feature overload.

### 5. Clarity over cleverness
Interactions should be obvious, readable, and predictable. Speed and understanding matter more than novelty.

### 6. Real reading context matters
Memora should preserve the sense that vocabulary comes from actual reading, not from isolated study lists alone.

---

## Experience Goals

## Memora should feel:
- minimal
- calm
- focused
- efficient
- premium
- modern
- production-ready

## It should not feel:
- playful
- heavily gamified
- noisy
- overly colorful
- academic in a rigid or institutional way
- bloated like a large study platform
- marketing-heavy

---

## Success Criteria for MVP

## The MVP is successful if it enables the following clearly and reliably:

### User success
- a user can sign in and begin using the product without confusion
- a user can highlight a word on a webpage and understand what Memora does
- a user can save a word in a few seconds without leaving the page
- a user can quickly check recent saves in the extension
- a user can edit or delete a recent save without friction
- a user can open the web app and find saved vocabulary organized clearly

### Product success
- the inline definition bubble feels lightweight and useful
- the extension feels like a companion utility rather than a cramped mini-app
- the web app complements the extension instead of duplicating it
- the capture-to-review workflow feels coherent across surfaces
- the overall experience feels polished enough to trust and reuse regularly

---

## Product Boundaries

To keep the product focused, Memora should maintain a clear separation between surfaces:

- the inline bubble is for immediate understanding and saving
- the extension popup is for quick controls and recent activity
- the web app is for deeper management and review

This separation helps the product stay simple and avoids overloading the browser extension with too many responsibilities.

---

## Future Opportunities

## If the MVP proves useful, future areas to explore may include:
- stronger context capture
- better deck organization tools
- improved definition sources
- reading history and resurfacing
- onboarding for different learner types
- deeper review experiences in the web app
- optional AI-assisted enrichment for saved words

These should only be explored after the core reading capture workflow is working well.

---

## One-Sentence Product Definition

Memora is a calm, lightweight vocabulary tool that helps users save words while reading on the web and review them later through a connected browser extension and web app.