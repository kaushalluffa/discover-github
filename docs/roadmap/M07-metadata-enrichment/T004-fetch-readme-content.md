# M07-T004 — Fetch README content

[M07 overview](README.md) · Requires [M07-T003](T003-persist-detail-metadata.md)

## Files

- `discovery-engine/src/github/readme.ts`

## Expected result

```text
getReadme(owner: string, repo: string): Promise<ReadmeResult>
```

## Steps

1. Request README endpoint
2. Verify encoding, size and SHA
3. Decode base64 safely
4. Cap bytes
5. Missing README explicit
6. Retain source URL/commit where available.

## Commands

```bash
pnpm --dir discovery-engine run test
```

## Checks

- [ ] Missing and oversized content handled.
- [ ] No execution of README or links.

**Next** [M07-T005 — Fetch language breakdown](T005-fetch-language-breakdown.md)
