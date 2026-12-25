# M13-T003 — Implement search and facets

[M13 overview](README.md)

## Read first

[Supabase filters](https://supabase.com/docs/reference/javascript/using-filters) — How would you combine a language filter with a minimum star count of zero?

## Files to create or modify

- **Create** `discover-github/src/lib/catalogue-filters.ts`

## Expected result

```text
buildCatalogueFilters(query: CatalogueSearch): FilterSpec
```

## Steps

1. Search name/full_name/description, language equality, topic containment, numeric ranges
2. Null stats excluded from explicit numeric filters
3. Choose case normalization.

**Next** [M13-T004 — Implement server pagination](T004-implement-server-pagination.md)
