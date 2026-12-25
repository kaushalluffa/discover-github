# M14-T001 — Define stable detail route

[M14 overview](README.md) · Requires [M13-T010](../M13-public-catalogue/T010-test-catalogue-end-to-end.md)

## Files

- `discover-github/src/lib/repo-slug.ts`
- `docs/contracts/catalogue.md`

## Expected result

```text
repoSlug(id: GithubId, name: string): string
```

## Steps

1. Use numeric ID as durable identity with human-readable slug
2. On rename resolve by ID and canonical redirect if needed
3. Reject invalid IDs.

## Commands

```bash
pnpm --dir discover-github exec vitest run
```

## Checks

- [ ] Rename doesn't break old URL.
- [ ] Bad slug returns 404.

**Next** [M14-T002 — Implement public detail fetch](T002-implement-public-detail-fetch.md)
