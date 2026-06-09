---
name: wiki-ingest
description: Knowledge skill — rules and standards for ingesting a source file into the wiki. Covers page types, frontmatter, mandatory index and log updates.
type: knowledge
allowed-tools: Read, Write, Edit, Bash(grep *), Bash(find *)
---

# How to Ingest a Source into the Wiki

Wiki root: `wiki/`
Raw sources: `raw/`

## Before ingesting

1. Read `wiki/SCHEMA.md` — internalize all rules
2. Read `wiki/index.md` — check what already exists (avoid re-ingesting)

## Ingest steps

1. Read source file
2. Write `wiki/pages/sources/<slug>.md`
3. Write or update `wiki/pages/concepts/` — one page per distinct concept
4. Write or update `wiki/pages/entities/` — one page per person/project/tool/company
5. Write or update `wiki/pages/topics/` — hub pages for subject areas
6. **MANDATORY: Update `wiki/index.md`** — add every new page, update summaries
7. **MANDATORY: Append to `wiki/log.md`** — format: `## [YYYY-MM-DD] ingest | <Title>`

One source commonly touches 5–15 wiki pages. That is expected.

## Page types

| Type | Path | Contains |
|------|------|----------|
| source | `pages/sources/` | Summary, key concepts, key entities, contradicts |
| concept | `pages/concepts/` | Definition, how it works, related concepts, appears in sources |
| entity | `pages/entities/` | What it is, relevance, key facts, sources |
| topic | `pages/topics/` | Overview, key concepts, key entities, sources, synthesis |

## Frontmatter (required on all pages)

```yaml
---
title: ...
type: source | concept | entity | topic
tags: [...]
sources: [...]
created: YYYY-MM-DD
updated: YYYY-MM-DD
---
```

## Hard rules

- Every ingest → update `index.md` + append `log.md`. No exceptions.
- Every source page → links to ≥1 topic page
- Every concept page → links back to ≥1 source page
- Contradictions → preserve both claims, note in source AND concept page
- Filenames → `kebab-case.md` only, no spaces, no special chars
- Do NOT modify files in `raw/` — immutable source layer
