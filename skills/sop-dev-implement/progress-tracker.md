# PROGRESS.md — tracker rules

PROGRESS.md lives in the **target repo** and mirrors the WBD.

## Template

```markdown
# PROGRESS: [Project Name]

> Last updated: {DATE}

## Foundation
[Foundation tasks verbatim from WBD, one checkbox per task]

## [Feature Name]
[Feature tasks verbatim from WBD, one checkbox per layer task]
[Repeat per feature]
```

Status markers: `[ ]` not started · `[🚧]` started · `[x]` done.

## Initialisation (when PROGRESS.md does not exist)

1. Read WBD.
2. Copy every task in, all `[ ]`.
3. Set project name + date.

## Updating (when a slice is done)

1. Find the matching task by name.
2. Advance: `[ ]` → `[🚧]` (started) or → `[x]` (done).
3. Update `Last updated`.
4. Never demote `[x]` unless explicitly told.
