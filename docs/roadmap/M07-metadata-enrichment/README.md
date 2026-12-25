# M07 — Metadata Enrichment
**Status:** Not started  
**Purpose:** Acquire full metadata when useful and make star ranking coverage explicit.  
**Prerequisite:** [M06 complete](../M06-global-discovery-engine/README.md)

## Ordered tasks

- [ ] [M07-T001 — Define enrichment priority](T001-define-enrichment-priority.md)
- [ ] [M07-T002 — Implement enrichment queue](T002-implement-enrichment-queue.md)
- [ ] [M07-T003 — Persist detail metadata](T003-persist-detail-metadata.md)
- [ ] [M07-T004 — Fetch README content](T004-fetch-readme-content.md)
- [ ] [M07-T005 — Fetch language breakdown](T005-fetch-language-breakdown.md)
- [ ] [M07-T006 — Handle topic and license metadata](T006-handle-topic-and-license-metadata.md)
- [ ] [M07-T007 — Handle cache and freshness](T007-handle-cache-and-freshness.md)
- [ ] [M07-T008 — Handle unavailable repositories](T008-handle-unavailable-repositories.md)
- [ ] [M07-T009 — Implement enrichment CLI](T009-implement-enrichment-cli.md)
- [ ] [M07-T010 — Audit ranking completeness](T010-audit-ranking-completeness.md)

## Milestone exit gate
- [ ] Every required task above has a passing acceptance test/evidence.
- [ ] Relevant decisions and contracts have been updated.
- [ ] No secrets, backups, personal notes or unapproved production changes in Git.
- [ ] Run the milestone verification commands and record outcomes.
- [ ] Commit the reviewed milestone work; update the master progress tracker.

## Verification commands
Commands below are examples for the state at the end of this milestone, not prerequisites for its first task.
```bash
npm test -- --run
# Once enrichment CLI is implemented; replace ID with a locally discovered ID:
npm run cli -- enrich --id ID --type detail
```

Return to [master progress](../01-PROGRESS.md).
Next: [M08](../M08-inventory-review-export/README.md)
