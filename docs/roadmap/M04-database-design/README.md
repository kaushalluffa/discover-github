# M04 — Database Design
**Status:** Not started  
**Purpose:** Define private research schema and shared public catalogue schema with explicit security boundaries.  
**Prerequisite:** [M03 complete](../M03-local-supabase/README.md)

## Ordered tasks

- [ ] [M04-T001 — Design canonical repository identity](T001-design-canonical-repository-identity.md)
- [ ] [M04-T002 — Create private inventory table](T002-create-private-inventory-table.md)
- [ ] [M04-T003 — Create discovery state tables](T003-create-discovery-state-tables.md)
- [ ] [M04-T004 — Create review and notes tables](T004-create-review-and-notes-tables.md)
- [ ] [M04-T005 — Create research and enrichment tables](T005-create-research-and-enrichment-tables.md)
- [ ] [M04-T006 — Create local editorial and publication staging](T006-create-local-editorial-and-publication-staging.md)
- [ ] [M04-T007 — Create public catalogue migration](T007-create-public-catalogue-migration.md)
- [ ] [M04-T008 — Create public article migration](T008-create-public-article-migration.md)
- [ ] [M04-T009 — Create saved data migration](T009-create-saved-data-migration.md)
- [ ] [M04-T010 — Add indexes and search contract](T010-add-indexes-and-search-contract.md)
- [ ] [M04-T011 — Configure grants and RLS](T011-configure-grants-and-rls.md)
- [ ] [M04-T012 — Apply schemas and generate types](T012-apply-schemas-and-generate-types.md)
- [ ] [M04-T013 — Verify schema and backup gate](T013-verify-schema-and-backup-gate.md)

## Milestone exit gate
- [ ] Every required task above has a passing acceptance test/evidence.
- [ ] Relevant decisions and contracts have been updated.
- [ ] No secrets, backups, personal notes or unapproved production changes in Git.
- [ ] Run the milestone verification commands and record outcomes.
- [ ] Commit the reviewed milestone work; update the master progress tracker.

## Verification commands
Commands below are examples for the state at the end of this milestone, not prerequisites for its first task.
```bash
npx supabase status
# Shared migrations: verify pinned CLI local flags before applying.
npx supabase db push --help
# On a disposable local database only, run migration and policy tests.
```

Return to [master progress](../01-PROGRESS.md).
Next: [M05](../M05-github-api-client/README.md)
