# Security policy

## Reporting a vulnerability

Do not open a public issue for a suspected vulnerability. Use GitHub's private
security advisory flow for `clipinfit/convex-invite` and include the affected
version, reproduction, impact, and any suggested mitigation. Maintainers should
acknowledge a report within five business days.

## Boundary and host responsibilities

The component stores a SHA-256 digest, never the raw bearer token. The raw token
is returned only by successful `issue` and `resend` calls. The host remains
responsible for:

- authenticating and authorizing every exported wrapper;
- verifying and normalizing the invitee audience reference;
- rate-limiting public preview and acceptance endpoints;
- preventing tokens from entering logs, analytics, browser persistence, error
  text, and referrer headers;
- applying the domain grant in the same top-level mutation as acceptance; and
- choosing a transport and canonical acceptance URL.

Bearer URLs can still appear in browser history and reverse-proxy access logs.
Keep raw tokens out of application scheduled-function arguments and business
records. The host may pass a token-bearing message to a trusted email queue.
That queue and the mail provider may retain readable content for delivery and
retries. This is an explicit delivery exception, not a component-wide promise
that raw tokens never persist anywhere.

Restrict access to message content, configure email cleanup, and review provider
retention. Keep tokens out of delivery logs and public status responses.
Invitation expiry and pruning do not remove copies in email storage.
See the [delivery contract](docs/delivery.md#token-storage-contract).

SHA-256 digests protect the invitation records. They do not protect readable
copies in an email queue or make a leaked raw token safe.

The component does not verify accounts, encrypt transport, send messages,
authorize users, or protect an insecure host wrapper.
