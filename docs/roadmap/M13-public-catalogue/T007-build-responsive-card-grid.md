# M13-T007 — Build responsive card grid

[M13 overview](README.md) · Requires [M13-T006](T006-build-search-and-filter-controls.md)

## Files

- `discover-github/src/components/catalogue-grid.tsx`

## Expected result

```text
CatalogueGrid({ items })
```

## Steps

1. Use one/two/three columns based on width
2. Render real query results, count/empty/errors
3. Avoid per-card GitHub API calls
4. Key by stable ID.

## Commands

```bash
pnpm --dir discover-github exec vitest run
```

## Checks

- [ ] Grid visually usable at 320/768/1440.
- [ ] No direct GitHub network requests.

**Next** [M13-T008 — Build pagination UI](T008-build-pagination-ui.md)
