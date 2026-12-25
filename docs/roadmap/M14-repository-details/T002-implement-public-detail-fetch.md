# M14-T002 — Implement public detail fetch

[M14 overview](README.md) · Requires [M14-T001](T001-define-stable-detail-route.md), [M13-T002](../M13-public-catalogue/T002-define-public-query-contract.md)

## Files

- `discover-github/src/lib/catalogue.ts`

## Expected result

```text
getPublishedRepository(id: GithubId): Promise<RepositoryDetail | null>
```

## Steps

1. Fetch public row and optional published article under RLS
2. Filter withdrawn
3. No private data/notes
4. One bounded request or join.

## Commands

```bash
pnpm --dir discover-github exec vitest run
```

## Checks

- [ ] Unpublished/missing returns null.
- [ ] Absent article valid.

**Next** [M14-T003 — Build detail page](T003-build-detail-page.md)
