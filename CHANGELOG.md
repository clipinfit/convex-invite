# Changelog

## 0.2.0 - 2026-12-22

- Security: `listByResource`, `listByState`, and `listPendingByAudience` could return invitations from other scopes when the host forwarded a crafted client cursor. Require `convex-helpers` 0.1.132 or later, which fixes [GHSA-g5c8-w9fp-h5vm](https://github.com/advisories/GHSA-g5c8-w9fp-h5vm). Upgrade if your app accepts pagination cursors from clients.
- Accept compatible `convex-helpers` updates instead of pinning one version.
- Require Convex 1.46.0 or later.

## 0.1.1 - 2026-09-07

- Fix all three paginated management queries inside Convex component mounts. Use `convex-helpers` pagination because Convex rejects native `.paginate()` inside components.
- Test multi-page results and scope isolation for resource, state, and audience indexes.

## 0.1.0-rc.1 - 2026-08-13

- Add hash-only 256-bit invitation tokens and all five lifecycle states.
- Add audience-bound, same-subject-idempotent acceptance.
- Add atomic resend replacement and dedupe enforcement.
- Add delivery summaries, paginated management reads, expiry, export, bounded
  pruning, and scope deletion.
- Add provider-neutral delivery injection with automatic queued and failed
  attempt recording.
- Add typed host client, real component tests, secure host example, and security
  documentation.
- Add concurrent lifecycle, host rollback, mount isolation, and packed-consumer
  release tests.

This release uses the npm `next` tag. The public API can still change before
`0.1.0`.
