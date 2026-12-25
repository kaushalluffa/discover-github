# M06-T010 — Implement incremental and reconciliation

[M06 overview](README.md)

## Read first

[GitHub repository search](https://docs.github.com/en/rest/search/search#search-repositories) — How would you split a date range if a search hits the result limit?

## Files to create or modify

- **Create** `discovery-engine/src/discovery/incremental.ts`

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

**Next** [Fill in missing details](../M07-metadata-enrichment/README.md)
