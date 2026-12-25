# M10-T004 — Implement claims and link review

[M10 overview](README.md) · Requires [M10-T003](T003-add-editing-and-preview.md)

## Files

- `discovery-engine/src/editorial/validate.ts`

## Expected result

```text
validateArticle(draft: ArticleDraft): ValidationResult
```

## Steps

1. Check unsafe URLs, required fields, source attribution, links, Markdown size
2. Require human check of technical claims/license
3. Avoid fetching arbitrary user-provided URLs.

## Commands

```bash
pnpm --dir discovery-engine run test
```

## Checks

- [ ] Javascript: links rejected.
- [ ] Unsupported claim flagged manually.
- [ ] Absent article OK.

**Next** [M10-T005 — Approve exact article revision](T005-approve-exact-article-revision.md)
