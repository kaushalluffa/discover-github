# M08-T001 — Define query contract

[M08 overview](README.md)

## Read first

[Zod enums](https://zod.dev/api#enums) — Which sort fields should the CLI accept before it builds a query?

## Files to create or modify

- **Create** `discovery-engine/src/shared/inventory-query.ts`

## Expected result

```text
InventoryQuerySchema
```

## Steps

1. Validate q, language, topics, min/max stars, status, fork/archive, date ranges, limit and cursor
2. Use null-aware filters and allowlisted order fields.

**Next** [M08-T002 — Build inventory query](T002-build-inventory-query.md)
