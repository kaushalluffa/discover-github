# M08 — Inventory Review Export
**Status:** Not started  
**Purpose:** Make local inventory usable through filtering, review workflow and streaming XLSX export.  
**Prerequisite:** [M07 complete](../M07-metadata-enrichment/README.md)

## Ordered tasks

- [ ] [M08-T001 — Define query contract](T001-define-query-contract.md)
- [ ] [M08-T002 — Build inventory query](T002-build-inventory-query.md)
- [ ] [M08-T003 — Build CLI listing](T003-build-cli-listing.md)
- [ ] [M08-T004 — Build active review queue](T004-build-active-review-queue.md)
- [ ] [M08-T005 — Implement review transitions](T005-implement-review-transitions.md)
- [ ] [M08-T006 — Implement exclusion and restore](T006-implement-exclusion-and-restore.md)
- [ ] [M08-T007 — Implement notes](T007-implement-notes.md)
- [ ] [M08-T008 — Implement inventory stats](T008-implement-inventory-stats.md)
- [ ] [M08-T009 — Implement streaming XLSX export](T009-implement-streaming-xlsx-export.md)
- [ ] [M08-T010 — Wire export options and audit](T010-wire-export-options-and-audit.md)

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
# After the relevant CLI command exists:
npm run cli -- repos list --sort stars --limit 25
```

Return to [master progress](../01-PROGRESS.md).
Next: [M09](../M09-ai-research/README.md)
