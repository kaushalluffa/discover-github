# M14-T005 — Add navigation and sharing metadata

[M14 overview](README.md) · Requires [M14-T004](T004-render-safe-markdown-article.md)

## Files

- `discover-github/src/routes/repos/$slug.tsx`
- `discover-github/src/lib/seo.ts`

## Expected result

```text
buildRepoMeta(repo: RepositoryDetail): Meta
```

## Steps

1. Set title/description/canonical URL, optional OG
2. Link back to catalogue preserving safe query state
3. No fake image or unpublished indexing.

## Commands

```bash
pnpm --dir discover-github exec vitest run
```

## Checks

- [ ] Canonical stable and public only.
- [ ] Share metadata correctly escaped.

**Next** [M14-T006 — Test detail and editorial display](T006-test-detail-and-editorial-display.md)
