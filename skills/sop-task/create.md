# sop-task → create

Create a new tracked task in `tasks/open/` from the template, score it via the framework, and link cross-references.

## 1. Parse the task description
Extract: what the work is, the desired outcome, any due date, the source (manual | inbox | notes-<file> | session).

## 2. Generate the id
Format: `tsk-<today YYYY-MM-DD>-NNN`.
- NNN = next zero-padded sequence for today's date, starting `001`.
- Find existing same-date ids across `tasks/**`:
  `find tasks -name 'tsk-<today>-*.md'` (or `grep -rl 'id: tsk-<today>'`).
- Pick the next free NNN.

## 3. Copy the template
`cp tasks/_template.md tasks/open/<id>.md`.

## 4. Fill frontmatter
- `id`, `title` (concise, from the work).
- `created` / `updated` = ISO now (UTC, `YYYY-MM-DDTHH:MM:SSZ`).
- `source`, `created_by` (pa | me | <worker>).
- `due` if a deadline is known, else leave null.
- `status: open` (matches tasks/open/ folder).

## 5. Score priority
Read framework.md / the CLAUDE.md **## Config** section for the active dimensions and weights (defined during the user's first planning session — if none are set, capture the task unscored and flag that planning is needed).
- Rate the task 0–3 on each dim.
- `priority = Σ(weight × rating)`.
- `priority_band`: now ≥18, next 9–17, later <9.
- Apply the framework matrix gate: if self-benefit is low across the board, still create the task but force `priority_band: later`.

## 6. Fill cross-references
- Use the current week file and any obvious matching pages.
- Populate `linked_wiki_concepts`, `linked_wiki_entities`, `linked_wiki_topics`, `linked_sources`, `linked_weeks`, `linked_framework` (dims this task moves).
- Mirror those links into the "Context one click away" bullets — arrays and bullets must stay in sync. Delete bullets that don't apply.
- Set `exec_sop` if an existing `sop-*` fits execution (e.g. sop-schedule, sop-draft-reply); else null.

> Wiki context is gathered when the task is **worked**, not created — see the CONTEXT step of the **work** cycle ([work-cycle.md](work-cycle.md)). Creation only links what is already obvious.

## 7. Write body
- Fill "## What this is" and specific, observable "## Success criteria".
- First "## Updates" line: `- YYYY-MM-DD HH:MM (<actor>) — created`.

## 8. Rebuild index
Run the **reindex** sub-procedure ([reindex.md](reindex.md)) now. Do not skip it.

## 9. Report
Return: id, title, path, priority + band, exec_sop.
