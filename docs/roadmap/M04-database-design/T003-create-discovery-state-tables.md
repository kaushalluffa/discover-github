# M04-T003 — Create discovery state tables

[M04 overview](README.md)

## Read first

[Unique constraints in PostgreSQL](https://www.postgresql.org/docs/current/ddl-constraints.html) — Which column should be unique if each discovery stream has one checkpoint but many jobs?

## Files to create or modify

- **Create** `supabase/local/002_discovery.sql`

## Expected result

```text
research.discovery_jobs, discovery_checkpoints
```

## Steps

1. Define stream, next_url/cursor, counters, status, last error, timestamps
2. Store durable highwater, unique stream checkpoint
3. Add job lease/advisory locking design.

**Next** [M04-T004 — Create review and notes tables](T004-create-review-and-notes-tables.md)
