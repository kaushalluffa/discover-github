# M10-T004 — Implement claims and link review

[M10 overview](README.md)

## Read first

[Node.js URL parsing](https://nodejs.org/api/url.html) — After parsing a link, which protocols would you allow without visiting the address?

## Files to create or modify

- **Create** `discovery-engine/src/editorial/validate.ts`

## Expected result

```text
validateArticle(draft: ArticleDraft): ValidationResult
```

## Steps

1. Check unsafe URLs, required fields, source attribution, links, Markdown size
2. Require human check of technical claims/license
3. Avoid fetching arbitrary user-provided URLs.

**Next** [M10-T005 — Approve exact article revision](T005-approve-exact-article-revision.md)
