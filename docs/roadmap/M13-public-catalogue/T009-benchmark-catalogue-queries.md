# M13-T009 — Benchmark catalogue queries

[M13 overview](README.md) · Requires [M13-T008](T008-build-pagination-ui.md)

## Files

- `docs/benchmarks/catalogue.md`
- `supabase/tests/catalogue.sql`

## Expected result

```text
EXPLAIN ANALYZE suite
```

## Steps

1. Seed synthetic 1k/10k/100k rows locally, measure common query latency and plans
2. Tune indexes only if needed
3. Record not guaranteed production SLA.

## Commands

```bash
# Verify the local target before running the SQL fixture.
psql "${LOCAL_DATABASE_URL:?}" -v ON_ERROR_STOP=1 -f supabase/tests/catalogue.sql
```

## Checks

- [ ] Plans and timings captured.
- [ ] No unbounded query or N+1 card requests.

**Next** [M13-T010 — Test catalogue end-to-end](T010-test-catalogue-end-to-end.md)
