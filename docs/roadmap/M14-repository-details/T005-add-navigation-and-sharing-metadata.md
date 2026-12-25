# M14-T005 — Add navigation and sharing metadata

[M14 overview](README.md)

## Read first

[TanStack document metadata](https://tanstack.com/router/latest/docs/framework/react/guide/document-head-management) — How can a repo’s title and description replace the site defaults when a link is shared?

## Files to create or modify

- **Modify** `discover-github/src/routes/repos/$slug.tsx`
- **Create** `discover-github/src/lib/seo.ts`

## Expected result

```text
buildRepoMeta(repo: RepositoryDetail): Meta
```

## Steps

1. Set title/description/canonical URL, optional OG
2. Link back to catalogue preserving safe query state
3. No fake image or unpublished indexing.

**Next** [Sign in and save repos](../M15-authentication-saved/README.md)
