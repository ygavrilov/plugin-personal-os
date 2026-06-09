# sop-wiki — ingest

Store / persist durable knowledge into the wiki. This sub-procedure owns the full
ingest mechanic — page structure, naming, cross-references, index + log updates.
Run the SKILL.md **Bootstrap** first (read SCHEMA.md + index.md).

## 1. Parse the input

Identify the durable knowledge or reference to store and where it lives:

- **Already a file** in `raw/` (or any path the caller gave) → note the path.
- **Inline content** in the delegated task (message body, note, decision) →
  it needs staging (step 2).

Do not summarize, restructure, or split the content here — preserve it faithfully.

## 2. Stage a source if needed

The ingest operation expects a source file.

- If the knowledge is already at a path → skip to step 3 with that path.
- If it is inline → write it verbatim to a new kebab-case file under
  `raw/`.
  - Filename: short, descriptive, `kebab-case.md` (e.g. `vendor-access-decision.md`).
  - Add a one-line `# Title` heading if the content has none.
  - Never modify existing files in `raw/` — it is the immutable source layer.

## 3. Ingest the source

Source file lives in `raw/` or at the path the caller provided.

1. Read the source file.
2. Discuss key takeaways with the user — UNLESS the request says `batch` or
   `silent` (worker runs are silent by default; append `batch` when delegating).
3. Write `wiki/pages/sources/<slug>.md`.
4. Write or update `wiki/pages/concepts/` pages — one per distinct concept.
5. Write or update `wiki/pages/entities/` pages — one per person / project / tool.

   **New-vs-update self-decides via the stable slug** (see SCHEMA.md → Naming Conventions → "Stable slug = dedup key"): derive each entity/concept slug deterministically from its canonical name, then check `index.md` / the page dir for that slug. Slug exists → UPDATE in place; slug absent → CREATE. One real-world thing = one slug = one page; never mint a duplicate (`vendor-2.md`) for something already covered.
6. Write or update `wiki/pages/topics/` pages — hub pages for subject areas.
7. **MANDATORY: Update `wiki/index.md`** — add every new page, update summaries.
8. **MANDATORY: Append to `wiki/log.md`** — format exactly: `## [YYYY-MM-DD] ingest | <Title>`.

One source commonly touches 5–15 wiki pages. That is expected.

Enforce the Hard Rules and Page Types from SKILL.md: frontmatter on every page,
source→topic link, concept→source link, contradictions preserved in both places,
`kebab-case.md` filenames, `raw/` untouched.

## 4. Report

One line back to the caller:
- what was stored,
- the source path,
- the page-touch summary (pages created/updated, index + log confirmed).

If anything blocked the ingest (ambiguous content, unreadable source), stop and
report the blocker rather than guessing.
