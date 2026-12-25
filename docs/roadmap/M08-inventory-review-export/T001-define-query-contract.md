# M08-T001 — Define query contract

[M08 overview](README.md) · Requires [M07-T010](../M07-metadata-enrichment/T010-audit-ranking-completeness.md)

## Files

- `discovery-engine/src/shared/inventory-query.ts`

## Expected result

```text
InventoryQuerySchema
```

## Steps

1. Validate q, language, topics, min/max stars, status, fork/archive, date ranges, limit and cursor
2. Use null-aware filters and allowlisted order fields.

## Commands

```bash
pnpm --dir discovery-engine run test
```

## Checks

- [ ] Negative bounds, swapped range and injection-like sort rejected.

**Next** [M08-T002 — Build inventory query](T002-build-inventory-query.md)
