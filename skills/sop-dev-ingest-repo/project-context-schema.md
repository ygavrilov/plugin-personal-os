# PROJECT_CONTEXT.md schema

The canonical project reference file for a dev project. Lives in the **target repo**, not in personal-os.

## File location

`<repo>/.claude/PROJECT_CONTEXT.md`

## Schema

```
# [Project Name]
[One-line purpose]

## Phase
[Discovery | Planning | Development | Release | Maintenance]

## Stack
[Confirmed technologies only, one per line]

## Key Paths
[Critical files or directories]

## Constraints & Decisions
[Hard limits and decisions already made]

## Open Questions
[Unresolved items blocking progress]
```

## Rules

- One-liners only — no prose.
- Remove resolved items from Open Questions immediately.
- Phase must always reflect current state.
- Stack: only confirmed tech, never speculative.
- Single source of truth — every other dev SOP reads this file first.
