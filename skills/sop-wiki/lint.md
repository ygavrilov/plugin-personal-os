# sop-wiki — lint

Run a consistency / health check over the wiki. This sub-procedure owns the full
scan, the report, and the mandatory `log.md` append directly. Run the SKILL.md
**Bootstrap** first (read SCHEMA.md + index.md).

## 1. Scan the wiki

1. Read all pages under `wiki/pages/`.
2. Report:
   - Contradictions between pages.
   - Orphan pages (no inbound links).
   - Concepts mentioned inline but lacking their own page.
   - Missing cross-references.
   - Stale claims flagged `<!-- stale -->`.
3. Suggest new sources to find and new questions to investigate.
4. **MANDATORY: Append** `## [YYYY-MM-DD] lint | Wiki health check` to `wiki/log.md`.

Do NOT fix issues during a lint — fixing is a separate **ingest**/edit pass the
caller decides on after seeing the report. The only write a lint performs is the
`log.md` append.

## 2. Report

Relay the findings in this structure:
- contradictions,
- orphans,
- missing pages / cross-references,
- stale claims,
- suggested follow-ups.

Confirm the `log.md` append. If the wiki cannot be read, stop and report the
blocker.
