# sop-task → reindex

Regenerate `tasks/INDEX.md` from scratch by scanning all task files. Internal mechanic — **create** and **update** call this automatically. Never edit INDEX.md by hand.

## 1. Scan task files
`find tasks/open tasks/in-progress tasks/done tasks/cancelled -name '*.md'`.

## 2. Read each task's frontmatter
Pull: `id`, `title`, `assignee`, `priority`, `priority_band`, `status`, `blocked_reason`, `due`, `updated`.

## 3. Rebuild INDEX.md
Overwrite the whole file. Sections:

### Summary
- Open: count.
- In progress: count (and `(N blocked)` = tasks with a `blocked_reason`).
- Done (this month): count where status done and `updated` in current calendar month.
- Cancelled (this month): same, status cancelled.

### Open (N)
Sorted by `priority` DESC then `id`. Each line:
`- [<id>] <title> — P<priority> (<band>)` and append `, ⛔ blocked: <reason>` if blocked.

### In progress (N)
Same format as Open.

### By assignee
Group open + in-progress tasks by `assignee`.
Per personal-os list rules: lists numbered AND sorted alphabetically — sort assignees alphabetically, number each group, and number + alphabetize tasks within each group.

### Recently closed (last 7 days)
done/cancelled with `updated` within the last 7 days.

### Footer
Set `_Last rebuilt: <ISO now>_`.

## 4. Report
Return: the Summary counts.
