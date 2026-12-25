# M13 — Public Catalogue
**Status:** Not started  
**Purpose:** Provide searchable sortable cards and URL-based server/database pagination.  
**Prerequisite:** [M12 complete](../M12-website-foundation/README.md)

## Ordered tasks

- [ ] [M13-T001 — Define URL search schema](T001-define-url-search-schema.md)
- [ ] [M13-T002 — Define public query contract](T002-define-public-query-contract.md)
- [ ] [M13-T003 — Implement search and facets](T003-implement-search-and-facets.md)
- [ ] [M13-T004 — Implement server pagination](T004-implement-server-pagination.md)
- [ ] [M13-T005 — Build catalogue loader](T005-build-catalogue-loader.md)
- [ ] [M13-T006 — Build search and filter controls](T006-build-search-and-filter-controls.md)
- [ ] [M13-T007 — Build responsive card grid](T007-build-responsive-card-grid.md)
- [ ] [M13-T008 — Build pagination UI](T008-build-pagination-ui.md)
- [ ] [M13-T009 — Benchmark catalogue queries](T009-benchmark-catalogue-queries.md)
- [ ] [M13-T010 — Test catalogue end-to-end](T010-test-catalogue-end-to-end.md)

## Common issues

- Inspect URL state, network response and RLS using the current user role; reproduce at a narrow viewport if layout-related. Never use a service-role key to bypass UI access issues.
- Run SQL assertions in a disposable local database or the local database test suite. Test both the permitted operation and the denied/rollback case in a transaction; restore the fixture afterwards.

## Verification commands

```bash
pnpm --dir discover-github exec vitest run
# Once Playwright configured:
pnpm --dir discover-github exec playwright test
```

Return to [master progress](../01-PROGRESS.md).
Next: [M14](../M14-repository-details/README.md)
