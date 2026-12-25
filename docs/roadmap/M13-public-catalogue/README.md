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

## Milestone exit gate
- [ ] Every required task above has a passing acceptance test/evidence.
- [ ] Relevant decisions and contracts have been updated.
- [ ] No secrets, backups, personal notes or unapproved production changes in Git.
- [ ] Run the milestone verification commands and record outcomes.
- [ ] Commit the reviewed milestone work; update the master progress tracker.

## Verification commands
Commands below are examples for the state at the end of this milestone, not prerequisites for its first task.
```bash
npm run dev -w apps/web
npm test -- --run
# Once Playwright configured:
npx playwright test
```

Return to [master progress](../01-PROGRESS.md).
Next: [M14](../M14-repository-details/README.md)
