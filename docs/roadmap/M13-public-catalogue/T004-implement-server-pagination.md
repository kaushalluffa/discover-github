# M13-T004 — Implement server pagination

[M13 overview](README.md)

## Read first

[Supabase range](https://supabase.com/docs/reference/javascript/range) — For 24 cards per page, which two inclusive row numbers give you page two?

## Files to create or modify

- **Modify** `discover-github/src/lib/catalogue.ts`
- **Create** `discover-github/src/lib/pagination.ts`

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

## Coding notes

For page 1 size 24, inclusive Supabase range is [0,23]; page 2 [24,47]. Always order by selected column and stable ID tie-break; with changing stars between requests, offset pages can shift, so don't promise an immutable listing snapshot. Use a bounded pageSize and cap extreme offsets to prevent costly requests.

**Next** [M13-T005 — Build catalogue loader](T005-build-catalogue-loader.md)
