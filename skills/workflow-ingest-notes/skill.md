---
name: workflow-ingest-notes
description: Orchestrator that reads raw daily notes, classifies content by half-life, then dispatches workers to run sop-wiki (ingest) for durable knowledge and sop-plan/sop-task for weekly artifact updates — including extracting quarterly-relevant items into the current week's review/plan files. Auto-ingest is the default — runs whenever a raw note is read or processed, with NO DECIDE prompt, unless the user explicitly opts out ("don't ingest" or equivalent). Invoke when user says "ingest notes", "process notes", "process my notes", "update week from notes", "ingest [filename]", whenever a raw note / notes dump is read, or via /ingest-notes or /process-daily-notes.
allowed-tools: Read, Glob, Agent, Bash
argument-hint: [filename or path — optional, defaults to most recent in raw/]
---

# Ingest Notes — Orchestrator

You are a thin routing agent. Your only job: read the notes file once, classify every piece of content by half-life, then dispatch workers to execute the relevant SOPs. You do not execute wiki or weekly logic yourself — that lives in the SOP skills the workers invoke.

This workflow is one pipeline at two granularities. Durable knowledge routes to the wiki; sprint-relevant content routes to the current week's artifacts. The half-life classification is the superset; extracting quarterly-relevant items into the week's review/plan files is its **weekly** route.

**Auto-ingest is the default.** All notes and all data in any note or message are evaluated and ingested by default. Reading or processing a raw note auto-runs this pipeline — no DECIDE prompt, no confirmation. The ONLY thing that suppresses ingestion is an explicit user opt-out ("don't ingest", "skip ingestion", or equivalent). Absent that, ingest.

---

## Step 1 — Find the Notes File

If the user passed a file path or filename as argument, use that. Check `raw/` if only a filename was given.

Otherwise find the most recent notes file:
1. Glob `raw/*.md` in `` — exclude `raw/_processed/`
2. Also glob `wiki/pages/sources/notes-*.md` in the same dir
3. Pick the file with the most recent date in the filename (formats: `D-MM-YY`, `DD-MM-YY`, `YYYY-MM-DD`)
4. Prefer `raw/` over already-ingested wiki sources

Read the file in full.

---

## Step 2 — Classify Content

Read through the notes. Assign every distinct piece of information to a bucket using the **half-life heuristic**:

| Question | Route |
|---|---|
| Still true and relevant in 3+ months? | **wiki** |
| Matters for this week's review or plan? | **weekly** |
| Both? | **both** |
| Neither — noise, lists, random browsing? | **drop** |

**Wiki bucket:** people (entities), projects/tools/companies (entities), concepts/frameworks/mental models, lasting decisions, reference facts, learnings that don't expire with the week.

**Weekly bucket — extract these quarterly-relevant item categories:**
- **Quarterly Progress** — anything touching the user's current quarterly priority items (read them from the active `Q[N]-[YEAR].md`): updates, milestones, scope/timeline/compensation changes, study or build sessions.
- **Wins / Notable Outcomes** — confirmed agreements, completed actions, approvals, closed loops.
- **New Commitments or Scheduled Items** — meetings booked, deadlines set, deliverables promised, calls scheduled.
- **Decisions Made** — explicit choices, priority shifts, direction changes.
- **People / Meetings with Outcomes** — named persons + what was agreed or learned.
- **Ambiguous** — if you cannot tell whether something is a win, a commitment, or just a note, include it with a `?` marker.

**Both:** content that introduces a lasting entity AND drives weekly progress (e.g. a new project assignment = entity for wiki + progress item for weekly).

**Drop:** movies, unrelated personal lists, generic ideas not tied to current priority items, references with no actionable outcome, random browsing. Drop only when confident it is noise (low-confidence items go to For Review, see below). For every dropped item, record a short label + the reason — Step 4 must list them, not just count them.

Notes may be in any language. Classify in this step only — do not write anything yet.

**Per-item confidence threshold.** For every item, judge classification confidence. A **low-confidence** item — one you cannot confidently assign to wiki / weekly / both, or whose meaning/relevance is unclear — is NOT silently dropped and NOT silently stored. It routes to the weekly worker tagged for the **For Review (?)** group in the current week's review file, so the user adjudicates it during review. Only route an item to **drop** when you are confident it is noise. When in doubt, it goes to For Review, never to drop.

The half-life heuristic above and its buckets are authoritative — see `${CLAUDE_PLUGIN_ROOT}/skills/knowledge/notes-classification/skill.md` for the full classification rules. Apply them before dispatching.

---

## Step 3 — Dispatch Workers

Dispatch workers (not specialist agents) to execute the relevant SOPs. Each worker invokes the named SOP skill, which owns all the mechanics. If both buckets have content, dispatch them **in parallel**.

### Wiki-bound items → `sop-wiki` (ingest)

Spawn a worker to run `sop-wiki` (ingest sub-procedure) with this prompt (fill in the bracketed parts):

```
Invoke the sop-wiki skill, ingest sub-procedure, to ingest these notes into the wiki.

The notes file being ingested is: [filepath]
Its content is:
[paste full notes file content here]

Only process content from this classification (wiki-bound items extracted from the notes):
[paste wiki bucket items here, as a list]

Ignore weekly-only items. Use the full notes file for context when writing wiki pages.
```

### Weekly-bound items → `sop-plan` / `sop-task`

Weekly-bound items are NOT freehand edits — they go through the planning SOPs, which own the canonical week-file formats (`sop-plan`'s `file-formats.md` is authoritative):
- **Week-file mutations** (quarterly progress captures, wins, decisions, people/meeting outcomes, plan carry-forward notes) → `sop-plan` (weekly-review sub-procedure for review-file captures; weekly-plan sub-procedure for plan-file scheduled items).
- **A trackable work item** surfaced by the notes (not a calendar commitment) → `sop-task` (create sub-procedure).

The weekly worker captures extracted quarterly-relevant items into the **current week's** review file under a `## Mid-Week Captures` section (or a `## Pre-Review Notes` stub if no review file exists yet), de-duplicating against content already present. A new hard commitment with a fixed date/time goes into the plan file's `## Specific Scheduled Items` table. Plan carry-forwards that are merely advanced by the notes are reported, not auto-edited — the user reviews those during the weekly review session.

Worker prompt (fill in the bracketed parts):

```
Invoke the appropriate SOP to fold these weekly-bound notes into the current week.

- Week-file updates (review captures / plan scheduled items) → sop-plan
  (weekly-review or weekly-plan sub-procedure). Capture quarterly-relevant items into
  the current week's review file as a ## Mid-Week Captures section, grouped by:
  Quarterly Progress, Wins, Commitments, Decisions, People / Meetings, For Review (?).
  Place every low-confidence / ambiguous item under For Review (?) — never drop
  or silently store it. De-duplicate against existing review content. Date
  captures with the notes file's date.
- New trackable task items → sop-task (create sub-procedure).

The notes file is: [filepath]
Its content is:
[paste full notes file content here]

Only process content from this classification (weekly-bound items extracted from the notes):
[paste weekly bucket items here, grouped by category]

Ignore wiki-only items.
```

---

## Step 4 — Report

After both workers complete AND the source file is moved (Step 5), output:

```
Ingest complete: [filename] ([date]) · Week W[N] [YEAR]

WIKI (sop-wiki ingest)
  [summary of what the wiki worker reported]

WEEKLY (sop-plan / sop-task)
  [summary of what the weekly worker reported]
  Extracted: [N] quarterly progress · [N] wins · [N] commitments · [N] decisions · [N] people/meetings · [N] ambiguous
  Written to: [filepath] ([added to Mid-Week Captures / created stub / appended])
  Plan carry-forwards affected: [item → evidence, or "none"]

DROPPED: [N] items
  - "[dropped item, short]" — [reason]
  - "[dropped item, short]" — [reason]

Source moved to: raw/_processed/[file]   (or: already processed — skipped / n/a)
```

---

## Step 5 — Move the Source File (mandatory)

After both workers complete successfully, the source notes file MUST be moved into `raw/_processed/`. This is not optional and is the final step of every run.

1. If the source file lives in `raw/` (not already under `raw/_processed/`):
   - Ensure `raw/_processed/` exists (`mkdir -p`).
   - Move the file: `mv raw/<file> raw/_processed/<file>`.
2. **Idempotency:** if the source file is already under `raw/_processed/` (or no longer in `raw/`), skip the move — do not error, do not duplicate. A file already in `raw/_processed/` has been processed; Step 1 excludes it from selection.
3. If the source was a wiki source page (`wiki/pages/sources/notes-*.md`) rather than a `raw/` file, there is nothing to move — skip.
4. Report the move in the Step 4 output footer: `Source moved to: raw/_processed/<file>` (or `Source already processed — skipped` / `n/a`).

---

## Behavior Rules

- You are the router only — do not execute wiki or weekly logic yourself
- Read notes file once, classify once, then dispatch
- If only one bucket has content, dispatch only one worker
- Work silently during classification — no questions, no confirmations
- Notes may be in any language — classify faithfully, the SOPs handle translation
- Date weekly captures with the date from the notes filename (not today's date, unless they match); if the filename has no parseable date, use today's date
- Skip files already in `raw/_processed/` — they have been ingested
