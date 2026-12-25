# M07-T010 — Audit ranking completeness

[M07 overview](README.md) · Requires [M07-T009](T009-implement-enrichment-cli.md)

## Files

- `discovery-engine/src/commands/coverage.ts`
- `docs/benchmarks/enrichment.md`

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

## Checks

- [ ] Rank report labeled measured subset.
- [ ] Zero stars included in known count.

**Next** [M08-T001 — Define query contract](../M08-inventory-review-export/T001-define-query-contract.md)
