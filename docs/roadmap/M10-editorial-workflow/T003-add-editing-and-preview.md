# M10-T003 — Add editing and preview

[M10 overview](README.md) · Requires [M10-T002](T002-create-private-draft-command.md)

## Files

- `discovery-engine/src/editorial/preview.ts`

## Expected result

```text
article preview --id ARTICLE_ID
```

## Steps

1. Render sanitized Markdown locally or print raw preview
2. Disable external script/HTML
3. List outgoing links and evidence
4. Allow new revision from file.

## Commands

```bash
pnpm --dir discovery-engine run cli article preview --id ARTICLE_ID
```

## Checks

- [ ] Script tag inert.
- [ ] Edited draft not silently approved.

**Next** [M10-T004 — Implement claims and link review](T004-implement-claims-and-link-review.md)
