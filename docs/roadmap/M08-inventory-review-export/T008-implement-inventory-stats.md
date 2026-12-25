# M08-T008 — Implement inventory stats

[M08 overview](README.md)

## Read first

[PostgreSQL aggregate functions](https://www.postgresql.org/docs/current/functions-aggregate.html) — Compare count(*) and count(stars) for a repo with zero stars and one with an unknown count.

## Files to create or modify

- **Create** `discovery-engine/src/commands/stats.ts`

## Expected result

```text
repos stats
```

## Steps

1. Count by review, star-known coverage, language, stale metadata, per job
2. Expensive counts on demand
3. Show measured date.

**Next** [M08-T009 — Implement streaming XLSX export](T009-implement-streaming-xlsx-export.md)
