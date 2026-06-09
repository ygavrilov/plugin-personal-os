---
name: sop-dev-test
description: SOP to QA an implemented feature — map acceptance criteria to code, run the existing test suite, write missing tests, validate behavior, record defects, and produce a PASS/FAIL test report. Use when a worker is delegated a dev QA task, or asked to "test this feature", "run QA", "write the test report", "verify acceptance criteria". SDLC Phase 6. Best run by the senior tier.
allowed-tools: Read, Write, Edit, Bash, mcp__semble__search, mcp__semble__find_related
argument-hint: [target repo + acceptance criteria source + changed files/branch]
---

SOP: QA an implementation-complete feature → test report with a PASS/FAIL verdict.

Follow [procedure.md](procedure.md) exactly.

Requires: acceptance criteria (PRD/RFD/user story), changed files or branch, test commands (from `PROJECT_CONTEXT.md`). Single-worker leaf SOP — does not fan out. Best run by the **senior** tier.
