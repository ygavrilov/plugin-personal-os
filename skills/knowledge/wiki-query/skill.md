---
name: wiki-query
description: Knowledge skill — rules for querying the wiki to answer a question. Covers index navigation, page reading, synthesis, and filing non-trivial answers as new pages.
type: knowledge
allowed-tools: Read, Write, Bash(grep *)
---

# How to Query the Wiki

Wiki root: `wiki/`

## Query steps

1. Read `wiki/index.md` — find relevant pages by topic, concept, entity
2. Read those pages in full
3. Synthesize answer with links to wiki pages (not raw sources)
4. If the answer is non-trivial analysis not captured anywhere — offer to file it as a new concept or topic page

## Rules

- Link to wiki pages in answers, not to raw source files
- If relevant information exists across multiple pages, synthesize — don't just quote
- If index doesn't surface the right pages, use grep to search `wiki/pages/` for the term
- Contradictory information across pages → surface both, note the conflict
