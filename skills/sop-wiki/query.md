# sop-wiki — query

Retrieve related projects, ideas, concepts, or prior decisions from the wiki.
This sub-procedure owns index navigation, page reading, and synthesis directly.
Run the SKILL.md **Bootstrap** first (read SCHEMA.md + index.md).

Typical caller: a task-breakdown step that needs to know what related work,
concepts, or decisions already exist before producing subtasks.

## 1. Frame the question

Restate the delegated need as one concrete question, e.g.
"What do we already know about vendor API access?" or "What prior decisions relate to
the onboarding flow?".

- If the caller gave a topic but no question, turn it into a "what do we know
  about X / what relates to X" question.
- Do not pre-answer from memory or from files outside the wiki.

## 2. Answer from the wiki

1. Use `wiki/index.md` (loaded in Bootstrap) to find relevant pages.
2. Read those pages in full. Fall back to `grep` over `wiki/pages/` if the
   index is thin.
3. Synthesize the answer with links to wiki pages (not raw sources).
4. If the answer is non-trivial analysis worth keeping, offer to file it as a
   new wiki page (and if you do, follow the ingest Hard Rules: frontmatter,
   cross-links, index + log updates).

Read only `wiki/` content to answer — do not pull from outside knowledge.

## 3. Report

Relay to the caller:
- the synthesized answer (with the wiki page links),
- the specific related projects / ideas / concepts / decisions surfaced,
- a clear "nothing relevant in the wiki" if the query came back empty.

If the question is too ambiguous to frame, stop and report the blocker instead
of guessing an answer.
