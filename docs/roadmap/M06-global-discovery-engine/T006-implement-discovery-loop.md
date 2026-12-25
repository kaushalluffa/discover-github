# M06-T006 — Implement discovery loop

[M06 overview](README.md)

## Read first

[Looping through GitHub responses](https://docs.github.com/en/rest/using-the-rest-api/using-pagination-in-the-rest-api) — Trace two pages by hand. When is it safe to save the next URL?

## Files to create or modify

- **Create** `discovery-engine/src/discovery/run.ts`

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

## Coding notes

Algorithm: acquire the stream lock; load checkpoint; loop while not aborted and remaining budget > 0; fetch and validate page; commit it atomically; update in-memory cursor from committed checkpoint; if there is no next link record end-of-stream highwater; release lock in finally.

**Next** [M06-T007 — Wire bounded CLI flags](T007-wire-bounded-cli-flags.md)
