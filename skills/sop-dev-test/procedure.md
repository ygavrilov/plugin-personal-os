# sop-dev-test → procedure

## Inputs

| Input | Source | Required |
|-------|--------|----------|
| Acceptance criteria | PRD / RFD / user story | Yes |
| Changed files / branch | implementation task or git | Yes |
| Test commands | `PROJECT_CONTEXT.md` | Yes |
| Test suite location | `PROJECT_CONTEXT.md` | Yes |

## Steps

1. **Load context** — read `PROJECT_CONTEXT.md` (stack, test commands, test paths). Read acceptance criteria. List changed files (`git diff main...<branch> --name-only` if a branch is given).
2. **Map criteria to code** — per criterion: find the responsible code path, check existing coverage. Mark `covered` / `partial` / `missing`.
3. **Run existing suite** — run the project test command. Capture total / passed / failed / skipped + full failure output.
4. **Write missing tests** — for each `partial`/`missing`: minimal test, follow existing conventions, run + verify pass.
5. **Behavior validation** — for criteria not unit-testable: describe manual/script validation, record actual vs expected.
6. **Record defects** —
   ```
   DEFECT-<n>
   - Criterion: [exact text]
   - Expected: […]
   - Actual: […]
   - Steps to reproduce: [numbered or failing test name]
   - Severity: critical | high | medium | low
   ```
7. **Produce test report** —
   ```markdown
   ## Test Report
   **Feature**: … **Date**: … **Verdict**: PASS | FAIL
   ### Coverage Summary
   | Criterion | Status | Test |
   ### Test Suite Results
   - Total: X | Passed: X | Failed: X | Skipped: X
   ### Defects
   [DEFECT-n list, or "None"]
   ### New Tests Added
   [list, or "None"]
   ```

## Pass criteria (all must hold)

1. All acceptance criteria `covered`.
2. No failing tests (existing or new).
3. No open `critical` or `high` defects.

Any fails → verdict FAIL. Report back to PA; PA decides whether to loop implementation.
