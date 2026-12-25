# M13-T010 — Test catalogue end-to-end

[M13 overview](README.md) · Requires [M13-T009](T009-benchmark-catalogue-queries.md)

## Files

- `discover-github/e2e/catalogue.spec.ts`

## Expected result

```text
public browsing tests
```

## Steps

1. Test signed-out load, sort ties, zero/unknown, search, facet intersections, reset, pagination, back/forward, refresh, hidden rows, network failure.

## Commands

```bash
pnpm --dir discover-github exec playwright test e2e/catalogue.spec.ts
```

## Checks

- [ ] All tests pass with fixtures and public role.
- [ ] No account required.

**Next** [M14-T001 — Define stable detail route](../M14-repository-details/T001-define-stable-detail-route.md)
