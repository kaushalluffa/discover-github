# M13-T004 — Implement server pagination

[M13 overview](README.md) · Requires [M13-T003](T003-implement-search-and-facets.md)

## Files

- `discover-github/src/lib/catalogue.ts`
- `discover-github/src/lib/pagination.ts`

## Expected result

```text
pageToRange(page: number, size: number): [number, number]
```

## Steps

1. Convert 1-based URL page to inclusive range
2. Fetch count or count estimate policy
3. Stable ordering
4. Show prev/next
5. Handle out-of-range page with consistent redirect or empty state.

## Commands

```bash
pnpm --dir discover-github exec vitest run
```

## Checks

- [ ] 1st and 2nd pages disjoint in static fixture.
- [ ] Tie sort deterministic.
- [ ] No fetch-all.

## Coding notes

For page 1 size 24, inclusive Supabase range is [0,23]; page 2 [24,47]. Always order by selected column and stable ID tie-break; with changing stars between requests, offset pages can shift, so don't promise an immutable listing snapshot. Use a bounded pageSize and cap extreme offsets to prevent costly requests. Test 25 fixture rows: page1 has 24, page2 has 1, page3 follows documented out-of-range behavior.

**Next** [M13-T005 — Build catalogue loader](T005-build-catalogue-loader.md)
