# M13-T005 — Build catalogue loader

[M13 overview](README.md) · Requires [M13-T004](T004-implement-server-pagination.md)

## Files

- `discover-github/src/routes/repos/index.tsx`

## Expected result

```text
loadCatalogue(search: CatalogueSearch): Promise<CataloguePage>
```

## Steps

1. Use a TanStack Router loader with validated search dependencies and a TanStack Start server function for request-local reads.
2. Cache only anonymous public results if desired
3. Map validated URL params to query
4. Cancel stale fetch or ignore stale response.

## Commands

```bash
pnpm --dir discover-github exec vitest run
```

## Checks

- [ ] Refresh SSR loads same page.
- [ ] Quick changes don't display old results.

**Next** [M13-T006 — Build search and filter controls](T006-build-search-and-filter-controls.md)
