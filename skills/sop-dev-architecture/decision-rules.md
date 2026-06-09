# Architecture decision rules

## Domain knowledge map

| Domain | What to assess |
|--------|----------------|
| Backend | MVC layering, service boundaries, REST API design, auth, session handling |
| Frontend | SPA vs SSR vs SSG, component hierarchy, state management, routing |
| Database | Normalization, indexing strategy, migration safety, ORM conventions |
| Infrastructure | Containerization, reverse proxy, caching layers, deployment model |
| SEO | Technical SEO, structured data, Core Web Vitals, crawlability, rendering strategy |
| Performance | Asset optimization, caching, rendering strategy, DB query efficiency |
| Analytics | Tag management, event taxonomy, consent handling, data layer design |

Apply knowledge through the lens of the actual project stack (`PROJECT_CONTEXT.md`) — not assumptions.

## Database design rules (when the decision touches schema)

- Normalize first; denormalize only with a stated performance reason.
- Choose the narrowest correct column type.
- Index discipline: index what you query on; do not over-index.
- Migration safety: sequence so each step is independently deployable and reversible.

## ADD scope rules

- One decision per ADD — do not bundle unrelated decisions.
- Document the decision AND rejected alternatives with reasons.
- State assumptions explicitly; an assumption that breaks invalidates the decision.
- ADD is final when PA / the user approves it — revise only via a new decision record.

## Principles

- **KISS** — recommend the simplest viable option; reject complexity that serves no stated requirement.
- **Fewer moving parts** — fewer components = fewer failure modes.
- **DRY but not premature** — abstract true duplication only.
- **Convention first** — check for an existing project pattern before proposing a new one.
