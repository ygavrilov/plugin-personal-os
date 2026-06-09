---
name: sop-wiki
description: SOP for the full personal-os wiki lifecycle — store durable knowledge, retrieve related projects/ideas/concepts, or check consistency. Self-contained — owns all mechanics (bootstrap, page creation, index, log, cross-links, synthesis) directly; no delegation to a separate skill. Use when a worker is delegated a STORE task, needs to QUERY the wiki for related context (e.g. task breakdown), must LINT the wiki for issues, or the user invokes /wiki, "wiki mode", "ingest [file]", "query wiki", or "lint wiki".
allowed-tools: Read, Write, Edit, Bash(grep *), Bash(find *)
argument-hint: [ingest <source> | query <question> | lint]
---

SOP for the personal-os wiki lifecycle. This SOP is **self-contained**: it owns every wiki mechanic directly — bootstrap, page creation, `index.md` + `log.md` updates, cross-links, synthesis. It does NOT delegate to any other skill.

Pick exactly one sub-procedure based on the delegated work, then follow that file exactly.

## Repo paths

- Wiki root: `wiki/`
- Raw sources (immutable): `raw/`

## Bootstrap (run on every wiki invocation, before any sub-procedure)

1. Read `wiki/SCHEMA.md` — internalize all rules.
2. Read `wiki/index.md` — load the content catalog.
3. If invoked interactively (user-facing `/wiki`), announce wiki status in this format:
   > **Wiki loaded.** `[N]` sources · `[N]` concepts · `[N]` entities · `[N]` topics
   > Ready: `ingest <source>` · `query <question>` · `lint wiki`

   Count entries from each index section to populate the N values. In silent/batch worker runs, skip the announcement.

## Select the sub-procedure

| Want | Sub-procedure | File |
|------|---------------|------|
| Store / persist durable knowledge or reference material | **ingest** | [ingest.md](ingest.md) |
| Retrieve related projects, ideas, concepts, or prior decisions | **query** | [query.md](query.md) |
| Check the wiki for contradictions, orphans, missing links | **lint** | [lint.md](lint.md) |

If the delegated task names a sub-procedure, use it. Otherwise infer from intent:
something to remember → **ingest**; a question or a need for related context (e.g. task breakdown) → **query**; a health/consistency check → **lint**.

## Canonical placement rule

Durable docs and knowledge produced by any task or worker belong here — in `wiki/`. Workers must NOT create new top-level repo directories to store output. When in doubt, ingest into the wiki.

## Hard Rules (enforced every session)

- Every ingest → update `index.md` + append `log.md`. No exceptions.
- All pages need frontmatter: `title, type, tags, sources, created, updated`.
- Every source page → links to ≥1 topic page.
- Every concept page → links back to ≥1 source page.
- Contradictions → preserve both claims, note in source AND concept page.
- Filenames → `kebab-case.md` only, no spaces, no special chars.
- Do NOT modify files in `raw/` — immutable source layer.

## Page Types Quick Ref

| Type | Path | Contains |
|------|------|----------|
| source | `pages/sources/` | Summary, key concepts, key entities, contradicts |
| concept | `pages/concepts/` | Definition, how it works, related concepts, appears in sources |
| entity | `pages/entities/` | What it is, relevance, key facts, sources |
| topic | `pages/topics/` | Overview, key concepts, key entities, sources, synthesis |

## Worked examples

See [examples.md](examples.md) for one worked example per sub-procedure.
