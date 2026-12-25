# M07-T010 — Audit ranking completeness

[M07 overview](README.md)

## Read first

[PostgreSQL count functions](https://www.postgresql.org/docs/current/functions-aggregate.html) — Compare `count(*)` and `count(stars)` when one repository has zero stars and another has no measurement.

## Files to create or modify

- **Create** `discovery-engine/src/commands/coverage.ts`

## Expected result

```text
repos coverage
```

## Steps

1. Count known and unknown star data, stale counts and sampled freshness
2. Use Search stars-desc as optional targeted seed obeying search ceiling
3. No artificial global rank claim.

## Commands

```bash
pnpm --dir discovery-engine run cli repos coverage
```

**Next** [Review and export](../M08-inventory-review-export/README.md)
