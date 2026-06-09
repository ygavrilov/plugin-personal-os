# sop-task → capture

Append a lightweight one-liner action item to the inbox. No task file, no scoring, no tracking. This sub-procedure owns `inbox.md`.

## 1. Parse the item
Reduce the input to a single short action line. Keep it terse — no expansion, no extra context.

## 2. Determine the date
Use the date given in the input. If none, use today (`YYYY-MM-DD`).

## 3. Append to inbox
Append one line to `inbox.md`:
`- [YYYY-MM-DD] <action item>`

If the file does not exist, create it with a `# Inbox` heading, then append the line.

## 4. Report
One line: the item captured.
