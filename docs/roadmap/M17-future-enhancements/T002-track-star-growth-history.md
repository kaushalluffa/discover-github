# M17-T002 — Track star growth history

[M17 overview](README.md)

## Read first

[PostgreSQL window functions](https://www.postgresql.org/docs/current/functions-window.html) — How could lag compare two star counts for the same repository?

## Files to create or modify

- **Create** `supabase/local/009_star_history.sql`
- **Create** `discovery-engine/src/database/star-history.ts`

## Expected result

```text
recordStarSnapshot(id: GithubId, stars: number, at: Date)
```

## Steps

1. Store observed snapshots only
2. Retention and aggregation
3. Rank growth over measured interval, not invented daily deltas.

**Next** [M17-T003 — Prototype local dashboard](T003-prototype-local-dashboard.md)
