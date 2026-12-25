# M06-T006 — Implement discovery loop

[M06 overview](README.md) · Requires [M06-T005](T005-implement-job-locking.md)

## Files

- `discovery-engine/src/discovery/run.ts`

## Expected result

```text
runDiscovery(opts: Budget, signal: AbortSignal): Promise<RunResult>
```

## Steps

1. Read checkpoint
2. Fetch next URL
3. Validate
4. Normalize
5. Commit
6. Stop on budget, no next or error
7. Save job status separately
8. No cursor advance on invalid page.

## Commands

```bash
pnpm --dir discovery-engine run test
```

## Checks

- [ ] Fixture two pages and stop.
- [ ] Cursor equals second committed page.
- [ ] Budget exact.

## Coding notes

Algorithm: acquire the stream lock; load checkpoint; loop while not aborted and remaining budget > 0; fetch and validate page; commit it atomically; update in-memory cursor from committed checkpoint; if there is no next link record end-of-stream highwater; release lock in finally.

Fixture pages: first IDs 1,2 -> since=2; second IDs 3,4 -> no next. Run with maxPages=1 and assert only IDs 1,2 persisted. Restart with maxPages=1 and assert IDs 3,4 now present. Re-run from end: query the last observed ID as documented to discover subsequent records. Do not mark an interrupted run complete.

**Next** [M06-T007 — Wire bounded CLI flags](T007-wire-bounded-cli-flags.md)
