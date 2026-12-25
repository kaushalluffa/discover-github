# M07-T004 — Fetch README content

[M07 overview](README.md)

## Read first

[Getting a repository README](https://docs.github.com/en/rest/repos/contents#get-a-repository-readme) — Find the encoding, size and content fields. What should you check before decoding?

## Files to create or modify

- **Create** `discovery-engine/src/github/readme.ts`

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

**Next** [M07-T005 — Fetch language breakdown](T005-fetch-language-breakdown.md)
