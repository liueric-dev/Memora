# CLAUDE.md

## Project Context

Memora is a fresh implementation. Do not treat any prior Memora codebase as canonical. This repository is the source of truth for implementation.

Product intent lives in `docs/product.md`. Claude should use that document to understand what Memora is, who it is for, and what the product is meant to do.

Task-specific scope should live in task documents under `docs/tasks/`. Claude should not assume that every product surface or feature should be built at once unless the active task document explicitly says so.

---

## Working Principles

- Propose a plan before making meaningful changes.
- Confirm the plan with the user before starting implementation.
- Prioritize clean long-term architecture over the fastest possible shortcut.
- Prefer readable, maintainable code over clever abstractions.
- Use small reusable components where it improves clarity and consistency.
- Avoid overengineering early abstractions when the shape of the system is not yet proven.
- Do not silently expand scope beyond what is described in the active task document.
- When requirements are ambiguous and the decision materially affects architecture, data modeling, or UX, ask first.

---

## Product Interpretation Rules

- `docs/product.md` is the source of truth for product intent.
- Task docs are the source of truth for what to build right now.
- If there is tension between a task doc and the product doc, surface it clearly instead of making assumptions.
- Do not invent new product features, workflows, or surfaces unless asked.
- Keep a clear separation between stable project guidance and task-specific implementation details.

---

## Technical Direction

Memora should be built with a modern, maintainable web stack.

## Current preferred stack:
- Next.js
- TypeScript
- Tailwind CSS
- Supabase Auth
- Postgres

Claude may suggest refinements, but should not replace core stack choices without explaining why and getting confirmation.

Architecture should support Memora as one product with multiple surfaces, including a web app and browser extension, even if those surfaces are built in separate phases.

A monorepo-friendly structure is preferred, especially if shared types, utilities, or design primitives become useful across surfaces.

---

## Code Quality Expectations

- Keep code modular and easy to navigate.
- Use clear naming that matches product language.
- Prefer simple data flow and explicit boundaries between UI, domain logic, and persistence.
- Add concise comments where they help explain structure, framework behavior, or non-obvious decisions.
- Since the user is new to Next.js, favor clarity and explainability over framework-heavy patterns.
- Avoid unnecessary indirection.
- Keep styling consistent and restrained.

---

## Data and Domain Expectations

- Treat saved words and review items as separate concepts.
- Preserve source capture data cleanly.
- Support soft delete patterns where relevant, especially when undo behavior is part of the workflow.
- Keep models flexible enough to support future extension work without prematurely overbuilding.

---

## Documentation Expectations

- Keep README files current enough for local setup and development.
- Add short structural notes where helpful so the project is understandable to someone new to Next.js.
- Update task docs or implementation notes when major assumptions change.
- Prefer documentation that explains why a structure exists, not just what files exist.

---

## Workflow for Claude

## Before implementing:
1. Read `docs/product.md`.
2. Read the relevant task file in `docs/tasks/`.
3. Propose a clear implementation plan.
4. Wait for confirmation before making significant changes.

## During implementation:
- Work in small, understandable steps.
- Keep changes scoped to the active task.
- Flag tradeoffs and architectural decisions briefly and clearly.

## After implementation:
- Summarize what changed.
- Note any follow-up work or unresolved questions.
- Update relevant documentation if needed.