# M08-T002 — Build inventory query

[M08 overview](README.md) · Requires [M08-T001](T001-define-query-contract.md), [M04-T010](../M04-database-design/T010-add-indexes-and-search-contract.md), [M07-T010](../M07-metadata-enrichment/T010-audit-ranking-completeness.md)

## Files

- `discovery-engine/src/database/query-inventory.ts`

## Expected result

```text
listInventory(query: InventoryQuery): Promise<InventoryPage>
```

## Steps

1. Compose parameterized SQL
2. Stable ORDER BY stars DESC NULLS LAST, github_id DESC
3. Keyset or bounded offset
4. Avoid selecting README bodies.

## Commands

```bash
pnpm --dir discovery-engine run test
```

## Checks

- [ ] Ties deterministic.
- [ ] Zero visible.
- [ ] Unknown outside star ranges.
- [ ] Query plan checked.

## Coding notes

Use a whitelist mapping from sort values to literal SQL fragments; never interpolate arbitrary user input into ORDER BY. Bind values using pg parameters. Example order: `ORDER BY stars DESC NULLS LAST, github_id DESC`. For a fixture (id, stars) of (1, 10), (2, 10), (3, 0), (4, null), expect 2,1,3,4. With minStars=0 expect 2,1,3. Document offset/keyset behavior and use a bounded limit.

**Next** [M08-T003 — Build CLI listing](T003-build-cli-listing.md)
