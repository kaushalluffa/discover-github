# M17-T002 — Track star growth history

[M17 overview](README.md) · Requires [M17-T001](T001-schedule-incremental-discovery.md)

## Files

- `supabase/local/009_star_history.sql`
- `discovery-engine/src/database/star-history.ts`

## Expected result

```text
recordStarSnapshot(id: GithubId, stars: number, at: Date)
```

## Steps

1. Store observed snapshots only
2. Retention and aggregation
3. Rank growth over measured interval, not invented daily deltas.

## Commands

```bash
# No command is required until this optional task is promoted.
# Use a disposable local environment for experiments.
```

## Checks

- [ ] Missing snapshots excluded.
- [ ] Negative changes valid.
- [ ] Storage estimate documented.

**Next** [M17-T003 — Prototype local dashboard](T003-prototype-local-dashboard.md)
