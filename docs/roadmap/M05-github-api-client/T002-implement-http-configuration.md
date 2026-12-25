# M05-T002 — Implement HTTP configuration

[M05 overview](README.md) · Requires [M05-T001](T001-document-api-contracts.md)

## Files

- `discovery-engine/src/github/client.ts`

## Expected result

```text
createGithubClient(opts: ClientOptions): GithubClient
```

## Steps

1. Use native fetch with base https://api.github.com, Accept, User-Agent, token header and documented API version
2. Timeout with AbortSignal
3. Reject non-GitHub origins and unsafe redirects.

## Commands

```bash
pnpm --dir discovery-engine run test
```

## Checks

- [ ] Mock asserts headers and timeout.
- [ ] No token in logs or redirect to other origin.

**Next** [M05-T003 — Implement response validation](T003-implement-response-validation.md)
