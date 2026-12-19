# Lucy Intelligence — Rebuild and release plan
Date: 2026-12-18. Baseline: ff9d59d2628b76e183738bae6abcbe4b40415ddd. Scope: public homepage, Studios, navigation, authentication-adjacent UI, runtime resilience and staged authorization hardening.

## Shipped in this branch (not deployed)
- Scoped light/dark platform design, official Lucy brand asset, searchable directory of real destinations, local favorites, accessible links and filter controls.
- Preserve existing route aliases, authenticated flow, root/viewport/Supabase guards, PWA, global audio/media providers, worlds and cinematic layer.
- Optional intro instead of a 4.5-second forced overlay. Route-local recovery replaces automatic reload loops.
- Separate persisted light/dark mode from chat palette. Chat sidebar shortcuts keep weather and theme controls.
- Remove unsupported public usage/rating numbers and capability wording; direct paid inquiries to contact, make contact compose a real email draft rather than report false submission. This is not automated lead delivery or checkout.
- Catalog routes and security invariants in Node contract tests. CI explicitly targets the application TypeScript configuration.

## Release blockers / deferred work
1. Verify the staged permission migration and Edge Function against a disposable Supabase project. Execute tests for anonymous, ordinary authenticated, existing admin, missing target, malformed input and direct RPC access. Review production role/audit history before release; no production database changes are in this PR.
2. Audit every Edge Function's identity, tenant authorization and shared access wrapper. Establish atomic quota reservations, per-request cost caps, timeouts, cancellation and idempotency. For outbound web fetching, use an isolated egress gateway that validates destination and every redirect, blocks private/reserved networks and caps response size. Do not rely on URL scheme validation alone.
3. Reconcile product pricing and tier schema, configure verified payment checkout and idempotent signed webhooks, create server-enforced entitlements and usage ledger. No new billing or prices charged by this branch.
4. Code tool: existing server returns an AI simulation, not actual isolated execution. This branch qualifies the UI. A real execution product requires disposable worker isolation, no default network access, resource limits and runtime audit logs.
5. Measure deployed mobile Core Web Vitals, initial JS/CSS budget, error rate, Web Vitals, and conversion funnel. Do not report speculative performance gains.
6. Audit provider streaming, retrieval and memory consent/retention; validate multimodal routing, tenant-isolated storage and RLS; evaluate provider availability and failover at test time.
7. Review existing authentication token storage, service-worker cache strategy, privacy/legal claims, and account deletion/export. Do not claim end-to-end encryption without evidence.
8. Production: stage using test data, run full CI, route/keyboard/mobile tests including iOS Safari, auth sign-in/out, PWA install/offline, audio after gesture, weather + worlds together, chat streaming, admin denial, shared links, and all catalog routes. Confirm rollback path to the baseline deployment. Apply security migration and deploy function in a coordinated release with owner review.

## Target platform architecture
Client: route-level lazy workspaces + shared accessible navigation, capability catalog, feature boundaries and reduced-motion preferences.
Control plane: authenticated AI gateway, provider abstraction, model policy, usage reservation ledger, SSE transport, cancellation, tool allowlists and tenant authorization.
Execution: separate queued jobs for multimodal, creative and automation tasks, worker leases, retries, dead-letter queue and human approval for consequential actions.
Data: existing PostgreSQL/Supabase with tenant-scoped RLS, storage authorization, opt-in memory, audit events, export and retention.
Commercial: checkout, webhook-driven entitlement reconciliation, quotas by actual costs, usage analytics, and verified paid funnels.
Release: branch + CI + staging preview, observability, migrations reviewed separately, canary rollout and rollback. Keep existing production interfaces backward compatible.

