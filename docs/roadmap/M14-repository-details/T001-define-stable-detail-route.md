# M14-T001 — Define stable detail route

[M14 overview](README.md)

## Read first

[TanStack path parameters](https://tanstack.com/router/latest/docs/framework/react/guide/path-params) — Which part of the slug should still find the same repo after a rename?

## Files to create or modify

- **Create** `discover-github/src/lib/repo-slug.ts`
- **Optional notes** `docs/contracts/catalogue.md`

## Expected result

```text
repoSlug(id: GithubId, name: string): string
```

## Steps

1. Use numeric ID as durable identity with human-readable slug
2. On rename resolve by ID and canonical redirect if needed
3. Reject invalid IDs.

**Next** [M14-T002 — Implement public detail fetch](T002-implement-public-detail-fetch.md)
