# M13-T008 — Build pagination UI

[M13 overview](README.md) · Requires [M13-T007](T007-build-responsive-card-grid.md)

## Files

- `discover-github/src/components/pagination.tsx`

## Expected result

```text
Pagination({ page, size, total, navigate })
```

## Steps

1. Accessible prev/next and numbered controls if bounded
2. Retain all search params
3. Disable edges
4. Show current page and range
5. Browser navigation linkable.

## Commands

```bash
pnpm --dir discover-github exec vitest run
```

## Checks

- [ ] Page 2 URL retains filters.
- [ ] First prev disabled.
- [ ] Empty results sensible.

**Next** [M13-T009 — Benchmark catalogue queries](T009-benchmark-catalogue-queries.md)
