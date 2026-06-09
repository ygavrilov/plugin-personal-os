---
name: notes-classification
description: Knowledge skill — half-life heuristic for classifying daily notes content into wiki, weekly artifacts, both, or drop.
type: knowledge
allowed-tools: Read
---

# How to Classify Daily Notes Content

## The Half-Life Heuristic

For each piece of content, ask two questions:

| Question | If yes → route to |
|---|---|
| Still true and relevant in 3+ months? | **wiki** |
| Matters for this week's review or plan? | **weekly** |
| Both? | **both** |
| Neither? | **drop** |

## Wiki bucket

Captures content with long half-life:
- **Entities**: people, projects, tools, companies
- **Concepts**: frameworks, mental models, methodologies, ideas that generalize beyond this week
- **Lasting decisions**: strategic choices that remain true months later
- **Reference facts**: things you'll want to look up later

## Weekly bucket

Captures content with short half-life (expires after the weekly review):
- Progress on current quarterly priority items
- Wins from this week: completed actions, approvals, closed loops
- Commitments: meetings booked, deadlines set, deliverables promised
- This-sprint decisions: priority shifts, direction changes affecting this week
- Meeting outcomes: named persons + what was agreed

## Both bucket

Content that qualifies for both:
- A new project assignment (entity for wiki + weekly progress item)
- A decision that introduces a new concept AND shifts this week's priorities

## Confidence threshold (per item)

Classification is per item, and so is confidence. Before dropping anything, judge whether you can confidently classify it:

- **High confidence** → route to its bucket (wiki / weekly / both / drop) as normal.
- **Low confidence** — cannot confidently assign, or meaning/relevance unclear → route to **weekly** under the **For Review (?)** group. The user adjudicates it during review.

Low-confidence items are never silently dropped and never silently stored. **Drop is reserved for items you are confident are noise.** When in doubt, send it to For Review (?), not to drop.

## Drop

Only when confident the item is noise:

- Movies, shows, books with no actionable outcome
- Random browsing, unrelated links
- Generic ideas not tied to current priority items and without enough detail to act on
- Social notes with no outcome

## Multilingual notes

Notes may be in any language. Classify faithfully. Write all extracted output in the user's primary working language (default English).

## Ambiguous items

If you cannot clearly classify an item, route it to the weekly **For Review (?)** group (see Confidence threshold above) so the user decides during review. Do not drop it and do not silently store it.
