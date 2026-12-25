# M06-T010 — Implement incremental and reconciliation

[M06 overview](README.md) · Requires [M06-T009](T009-implement-status-and-progress.md)

## Files

- `discovery-engine/src/discovery/incremental.ts`

## Expected result

```text
incrementalRun(opts: Budget): Promise<RunResult>
```

## Steps

1. Reuse highwater after end
2. Schedule manual repeated runs
3. Design supplemental date-window Search for recent/visibility changes
4. Split >1000 results and track windows independently
5. Dedupe by ID.

## Commands

```bash
pnpm --dir discovery-engine run test
```

## Checks

- [ ] New high ID added.
- [ ] Old gap scan doesn't rewind main cursor.
- [ ] No guarantee of complete coverage.

**Next** [M06-T011 — Measure and test controlled crawl](T011-measure-and-test-controlled-crawl.md)
