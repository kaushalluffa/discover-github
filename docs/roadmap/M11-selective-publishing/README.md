# M11 — Selective Publishing
**Status:** Not started  
**Purpose:** Create reproducible public snapshot promotion, with production write disabled until deployment gate.  
**Prerequisite:** [M10 complete](../M10-editorial-workflow/README.md)

## Ordered tasks

- [ ] [M11-T001 — Specify publication manifest](T001-specify-publication-manifest.md)
- [ ] [M11-T002 — Build local readiness validation](T002-build-local-readiness-validation.md)
- [ ] [M11-T003 — Build preview and dry run](T003-build-preview-and-dry-run.md)
- [ ] [M11-T004 — Implement explicit batch approval](T004-implement-explicit-batch-approval.md)
- [ ] [M11-T005 — Provision isolated publish target](T005-provision-isolated-publish-target.md)
- [ ] [M11-T006 — Implement production transaction](T006-implement-production-transaction.md)
- [ ] [M11-T007 — Implement apply and reconciliation](T007-implement-apply-and-reconciliation.md)
- [ ] [M11-T008 — Implement batch reports](T008-implement-batch-reports.md)
- [ ] [M11-T009 — Implement metadata-only synchronization](T009-implement-metadata-only-synchronization.md)
- [ ] [M11-T010 — Implement withdrawal](T010-implement-withdrawal.md)
- [ ] [M11-T011 — Test publication gateway](T011-test-publication-gateway.md)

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
# Staging only, after commands exist; replace ID:
npm run cli -- publish preview --id ID
```

Return to [master progress](../01-PROGRESS.md).
Next: [M12](../M12-website-foundation/README.md)
