# M13-T006 — Build search and filter controls

[M13 overview](README.md) · Requires [M13-T005](T005-build-catalogue-loader.md)

## Files

- `discover-github/src/components/catalogue-controls.tsx`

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

## Commands

```bash
pnpm --dir discover-github exec vitest run
```

## Checks

- [ ] Back/forward preserves query.
- [ ] Clear resets.
- [ ] Typing doesn't create excessive history.

**Next** [M13-T007 — Build responsive card grid](T007-build-responsive-card-grid.md)
