# Code samples

These are simplified, sanitized examples that illustrate the shape of the solutions in the case studies. They are **not** production code and contain no client or partner code.

- [`stripe-webhook-idempotency.ts`](stripe-webhook-idempotency.ts) — verify a Stripe signature, deduplicate events, update subscriptions.
- [`rag-pipeline.ts`](rag-pipeline.ts) — ingest, chunk, embed, retrieve and answer with tenant isolation.
- [`tenant-access.ts`](tenant-access.ts) — resolve a tenant, check membership and credits, scope every query.

The goal is to show structure and trade-offs, not to provide a ready-to-run package.
