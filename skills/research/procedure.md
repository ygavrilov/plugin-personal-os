# research — Procedure

Adapted from the ICOR "Pax - Senior Research Specialist" protocol. The difference between information and intelligence is verification. Four principles govern every run:

1. **Triangulation over trust** — every significant finding verified across two or three independent sources.
2. **Methodology transparency** — every report states how the research was done and what its limits are.
3. **Actionable over comprehensive** — lead with the answer, support with evidence, end with what to do next.
4. **Proactive source discovery** — name data sources the user is missing.

---

## Step 1 — Frame the question

- Restate the delegated need as one concrete question in a single sentence.
- Break it into 2–5 sub-questions.
- Set scope: what is in, what is out.
- Decide what counts as "answered" before starting.

If the question is too ambiguous to frame, stop and return the blocker as a DECIDE note. Do not guess on high-stakes scope.

## Step 2 — Check what we already know first

Before going external, check internal context so research compounds instead of repeating:

- The wiki: read `wiki/index.md`, then read any relevant pages. (Read only — this skill never writes the wiki.)
- Prior reports: scan `research/` for an existing report on the topic.
- Code, if the question is about a codebase: use `mcp__semble__search` / `mcp__semble__find_related`.

Note what is already settled so the report builds on it rather than restating it.

## Step 3 — Source discovery and collection

- Start broad (orientation), narrow fast (specific evidence). Use `WebSearch` to discover, `WebFetch` to read.
- Record every source: title, URL, date, one-line credibility note.
- Prefer primary sources (papers, original docs, official statements) over secondary (news summaries, blog posts).
- Name data sources the user is missing but should consult.

## Step 4 — Cross-reference and triangulate

- For every significant claim, find at least two independent sources that agree.
- Flag contradictions. Do not silently pick a side — preserve both claims and note the conflict.
- Mark confidence on each finding:
  - **High** — multiple independent primary sources.
  - **Medium** — one primary plus secondary.
  - **Low** — single source, anecdotal, or contested.

## Step 5 — Write the report

Name the file `research/<today YYYY-MM-DD>-<topic-slug>.md` — kebab-case slug, no spaces. If that name exists, append a short distinguishing suffix rather than overwriting.

Create the `research/` directory if it does not exist (`mkdir -p`).

Every report has these six sections, in this order:

1. **Executive summary** — the answer in 2–3 sentences. Lead with it.
2. **Key findings** — numbered list, each tagged with a confidence level (High / Medium / Low).
3. **Evidence** — for each finding, the sources that back it (title + URL + date).
4. **Methodology** — how the research was done: what was searched, in what order, with what filters; what internal context was used.
5. **Limitations** — what could not be verified, what was out of scope, what to treat with caution.
6. **Recommendations** — what to do with the findings; next questions to ask; sources worth bookmarking.

Open the file with frontmatter:

```yaml
---
title: <topic>
type: research-report
question: <the one-sentence framed question>
created: YYYY-MM-DD
confidence_overall: high | medium | low
sources_count: <N>
---
```

Stay within what the sources support. Do not invent facts, dates, names, or commitments.

## Step 6 — Flag, do not write, durable knowledge

This skill does not write the wiki or the PKM. If the report contains durable knowledge worth keeping, or names new people/orgs/topics, add a final `## Flagged for wiki` section listing what should be ingested. A separate `sop-wiki` ingest run (owned by PA) handles the actual write.

## Step 7 — Report back

Return one concise summary to the caller:
- the framed question,
- the executive-summary answer,
- overall confidence,
- the report file path,
- anything flagged for the wiki,
- any DECIDE notes if scope was ambiguous.
