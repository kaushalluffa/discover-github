# M06 — Global Discovery Engine
**Status:** Not started  
**Purpose:** Enumerate public repositories with durable atomic checkpoints and bounded runs.  
**Prerequisite:** [M05 complete](../M05-github-api-client/README.md)

## Ordered tasks

- [ ] [M06-T001 — Normalize listing records](T001-normalize-listing-records.md)
- [ ] [M06-T002 — Implement page upsert](T002-implement-page-upsert.md)
- [ ] [M06-T003 — Implement checkpoint storage](T003-implement-checkpoint-storage.md)
- [ ] [M06-T004 — Implement atomic page transaction](T004-implement-atomic-page-transaction.md)
- [ ] [M06-T005 — Implement job locking](T005-implement-job-locking.md)
- [ ] [M06-T006 — Implement discovery loop](T006-implement-discovery-loop.md)
- [ ] [M06-T007 — Wire bounded CLI flags](T007-wire-bounded-cli-flags.md)
- [ ] [M06-T008 — Handle shutdown and rate limits](T008-handle-shutdown-and-rate-limits.md)
- [ ] [M06-T009 — Implement status and progress](T009-implement-status-and-progress.md)
- [ ] [M06-T010 — Implement incremental and reconciliation](T010-implement-incremental-and-reconciliation.md)
- [ ] [M06-T011 — Measure and test controlled crawl](T011-measure-and-test-controlled-crawl.md)

## Common issues

- Inspect HTTP status, actual fixture and Link/rate-limit headers. Retry only when allowed; verify the last committed checkpoint before resuming.

## Verification commands

```bash
pnpm --dir discovery-engine run test
# After the CLI flags are implemented, run a bounded local crawl:
pnpm --dir discovery-engine run cli discover run --max-pages 2
pnpm --dir discovery-engine run cli discover status
```

Return to [master progress](../01-PROGRESS.md).
Next: [M07](../M07-metadata-enrichment/README.md)
