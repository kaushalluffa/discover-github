# M04-T003 — Create discovery state tables

[M04 overview](README.md) · Requires [M04-T002](T002-create-private-inventory-table.md)

## Files

- `supabase/local/002_discovery.sql`

## Expected result

```text
research.discovery_jobs, discovery_checkpoints
```

## Steps

1. Define stream, next_url/cursor, counters, status, last error, timestamps
2. Store durable highwater, unique stream checkpoint
3. Add job lease/advisory locking design.

## Commands

```bash
./discovery-engine/node_modules/.bin/supabase status
# Shared migrations: verify pinned CLI local flags before applying.
./discovery-engine/node_modules/.bin/supabase db push --help
# On a disposable local database only, run migration and policy tests.
```

## Checks

- [ ] Two jobs cannot claim same stream.
- [ ] Checkpoint and failures queryable.

**Next** [M04-T004 — Create review and notes tables](T004-create-review-and-notes-tables.md)
