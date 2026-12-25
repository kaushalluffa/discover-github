# M08-T002 — Build inventory query

[M08 overview](README.md)

## Read first

[node-postgres parameterized queries](https://node-postgres.com/features/queries) — Why can you pass a star count as a parameter but need a list of allowed column names?

## Files to create or modify

- **Create** `discovery-engine/src/database/query-inventory.ts`

## Expected result

```text
listInventory(query: InventoryQuery): Promise<InventoryPage>
```

## Steps

1. Compose parameterized SQL
2. Stable ORDER BY stars DESC NULLS LAST, github_id DESC
3. Keyset or bounded offset
4. Avoid selecting README bodies.

## Coding notes

Use a whitelist mapping from sort values to literal SQL fragments; never interpolate arbitrary user input into ORDER BY. Bind values using pg parameters. Example order: `ORDER BY stars DESC NULLS LAST, github_id DESC`. For rows (id, stars) of (1, 10), (2, 10), (3, 0), (4, null), expect 2,1,3,4. With minStars=0 expect 2,1,3. Document offset/keyset behavior and use a bounded limit.

**Next** [M08-T003 — Build CLI listing](T003-build-cli-listing.md)
