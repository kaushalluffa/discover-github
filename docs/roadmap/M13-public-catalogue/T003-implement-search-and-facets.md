# M13-T003 — Implement search and facets

[M13 overview](README.md) · Requires [M13-T002](T002-define-public-query-contract.md)

## Files

- `discover-github/src/lib/catalogue-filters.ts`

## Expected result

```text
buildCatalogueFilters(query: CatalogueSearch): FilterSpec
```

## Steps

1. Search name/full_name/description, language equality, topic containment, numeric ranges
2. Null stats excluded from explicit numeric filters
3. Choose case normalization.

## Commands

```bash
pnpm --dir discover-github exec vitest run
```

## Checks

- [ ] Mixed filters intersect.
- [ ] Empty query no unintended restriction.

**Next** [M13-T004 — Implement server pagination](T004-implement-server-pagination.md)
