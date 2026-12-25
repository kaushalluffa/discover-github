# M14-T002 — Implement public detail fetch

[M14 overview](README.md)

## Read first

[Supabase nested queries](https://supabase.com/docs/guides/database/joins-and-nesting) — How can a repo still appear when it has no article?

## Files to create or modify

- **Modify** `discover-github/src/lib/catalogue.ts`

## Expected result

```text
getPublishedRepository(id: GithubId): Promise<RepositoryDetail | null>
```

## Steps

1. Fetch public row and optional published article under RLS
2. Filter withdrawn
3. No private data/notes
4. One bounded request or join.

**Next** [M14-T003 — Build detail page](T003-build-detail-page.md)
