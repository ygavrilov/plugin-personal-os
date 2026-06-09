# sop-dev-architecture → procedure

## Steps

1. **Context review** — read `PROJECT_CONTEXT.md`; understand current stack + constraints; identify affected layers.
2. **Requirements clarification** — resolve ambiguities; surface implicit requirements (SEO, performance, security). Output: clarified requirement list.
3. **Options analysis** — list 2–3 viable approaches. For each: approach, pros/cons, complexity (Low/Med/High). KISS: prefer the simplest option meeting all requirements. DRY without premature abstraction.
4. **Technical deep-dive (per affected layer)** — use semble to inspect existing patterns. Define DB schema changes, API contracts, frontend structure, infra changes. Identify risks + dependencies.
5. **SEO & performance review (when applicable)** — Core Web Vitals, crawlability, structured data, meta/sitemaps, analytics/tracking.
6. **Decision & documentation** — pick the recommended approach with justification; produce the ADD; list open questions.

See [decision-rules.md](decision-rules.md) for the domain knowledge map and ADD scope rules.

## Output: ADD template

```
# ADD: [Title]

## Problem Statement
One paragraph: what we are solving and why.

## Decision
Which approach was chosen and why.

## Options Considered
| Option | Description | Pros | Cons | Complexity |
| ------ | ----------- | ---- | ---- | ---------- |
| A      |             |      |      | Low/Med/High |
| B      |             |      |      | Low/Med/High |

## Affected Layers
- **Database**: [migrations, schema changes, or "none"]
- **Backend**: [endpoints, services, or "none"]
- **Frontend**: [views, components, routes, or "none"]
- **Infrastructure**: [Docker, Nginx, caching, or "none"]
- **SEO/Analytics**: [meta, structured data, tracking, or "none"]

## API Contracts
[Request/response shapes for new/modified endpoints, or "N/A"]

## Risks & Mitigations
| Risk | Impact | Mitigation |
| ---- | ------ | ---------- |
|      |        |            |

## Open Questions
- [Items needing stakeholder input]
```

## Definition of done

- [ ] One decision, not bundled.
- [ ] 2–3 options with explicit trade-offs.
- [ ] Recommended option justified.
- [ ] All affected layers defined.
- [ ] API contracts specified for new/changed endpoints.
- [ ] Risks + mitigations listed.
- [ ] Assumptions stated; open questions flagged.
