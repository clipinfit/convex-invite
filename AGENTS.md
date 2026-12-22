# Contributor guidance

- Use Bun workspaces and Turborepo for all repository tasks.
- Use Biome for formatting and linting.
- The publishable component lives in `packages/convex-invite`.
- Runnable examples and documentation sites live in `apps`.
- Keep authentication, authorization, delivery, and domain grants in host code.
- Never persist raw invitation tokens in invitation records or log them. Host email queues may retain token-bearing messages under the explicit delivery contract in `docs/delivery.md`. Keep tokens out of other business records and application scheduled arguments.
- Add component-runtime tests for every lifecycle or security change.
