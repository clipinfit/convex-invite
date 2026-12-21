import { expect, test } from "vitest";
import { api } from "./_generated/api.js";
import { initConvexTest } from "./setup.test.js";

// Cursors are client-controlled index keys. See GHSA-g5c8-w9fp-h5vm.
test.each([
  { cursor: "[]" },
  { cursor: '["scope-c"]' },
  { cursor: '["scope-c","",0]' },
  { cursor: '["scope-a"]' },
  { cursor: null, endCursor: "[]" },
  { cursor: null, endCursor: '["scope-a","",0]' },
  { cursor: null, endCursor: '["scope-c"]' },
])("lists never leave their scope for %j", async (cursors) => {
  const t = initConvexTest();
  for (const scope of ["scope-a", "scope-b", "scope-c"]) {
    await t.mutation(api.invitations.issue, {
      scope,
      resourceRef: `${scope}/project`,
      inviterRef: "user:manager",
      audienceRef: `client@${scope}.example`,
      dedupeKey: "project",
      role: { name: "editor" },
      payload: {},
      ttlMs: 60_000,
    });
  }
  const paginationOpts = { numItems: 50, ...cursors };
  const scope = "scope-b";
  const results = await Promise.all([
    t.query(api.invitations.listByResource, {
      scope,
      resourceRef: "scope-b/project",
      state: "pending",
      paginationOpts,
    }),
    t.query(api.invitations.listByState, {
      scope,
      state: "pending",
      paginationOpts,
    }),
    t.query(api.invitations.listPendingByAudience, {
      scope,
      audienceRef: "client@scope-b.example",
      paginationOpts,
    }),
  ]);
  const foreign = results.map(({ page }) =>
    page.filter((row) => row.resourceRef !== "scope-b/project"),
  );
  expect(foreign).toEqual([[], [], []]);
});
