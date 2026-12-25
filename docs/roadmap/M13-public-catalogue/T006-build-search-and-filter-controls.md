# M13-T006 — Build search and filter controls

[M13 overview](README.md)

## Read first

[Updating search parameters in TanStack](https://tanstack.com/router/latest/docs/framework/react/guide/search-params) — How can changing one filter keep the others and reset the current page?

## Files to create or modify

- **Create** `discover-github/src/components/catalogue-controls.tsx`

## Expected result

```text
CatalogueControls({ search, updateSearch })
```

## Steps

1. Use shadcn inputs/selects
2. Debounce text or submit
3. Reset page to 1 when filters/sort change
4. Update URL via router, not local state only
5. Clear filters.

**Next** [M13-T007 — Build responsive card grid](T007-build-responsive-card-grid.md)
