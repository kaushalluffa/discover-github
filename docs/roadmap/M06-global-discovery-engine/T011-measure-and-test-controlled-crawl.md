# M06-T011 — Measure and test controlled crawl

[M06 overview](README.md) · Requires [M06-T010](T010-implement-incremental-and-reconciliation.md)

## Files

- `discovery-engine/test/discovery.integration.test.ts`
- `docs/benchmarks/discovery.md`

## Expected result

```text
bounded live experiment
```

## Steps

1. Run fixtures for replay, wrong ID, missing next, zero/unknown stars, crash, DB unavailable
2. Then 1-10 real pages only
3. Measure rows/sec, bytes/row, quota cost
4. Extrapolate and update budget.

## Commands

```bash
pnpm --dir discovery-engine run test
```

## Checks

- [ ] All fault tests pass.
- [ ] No unlimited crawl.
- [ ] Sizing and checkpoint verified.

**Next** [M07-T001 — Define enrichment priority](../M07-metadata-enrichment/T001-define-enrichment-priority.md)
