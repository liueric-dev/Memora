---
name: Documentation consistency issues
description: Tracks contradictions and out-of-place content found across docs directory
type: feedback
---

# Documentation Consistency Issues

## Critical Issue Found

**File:** `docs/web_page_mvp.md` contains a completely wrong product specification

The document describes a study notes/flashcard generation product with Topics, Sections, and AI-generated notes instead of Memora's vocabulary capture product with Decks and Word Entries.

**Why this matters:** Implementing from this document would build an entirely wrong product.

**Action:** This file needs to be rewritten to match Memora's actual product scope as defined in `product_overview.md`.

## Minor Issues

1. **`docs/design_docs.md`** - Title mismatch (only covers extension popup design)
2. **Inline bubble docs scattered** across multiple files without clear cross-references

See `docs/CONSISTENCY_ISSUES.md` for full details.
