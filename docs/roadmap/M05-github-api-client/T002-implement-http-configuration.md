# M05-T002 — Implement HTTP configuration

[M05 overview](README.md)

## Read first

[Making a GitHub REST request](https://docs.github.com/en/rest/using-the-rest-api/getting-started-with-the-rest-api) — Identify the headers for authentication, response format and API version.

## Files to create or modify

- **Create** `discovery-engine/src/github/client.ts`

## Expected result

```text
createGithubClient(opts: ClientOptions): GithubClient
```

## Steps

1. Use native fetch with base https://api.github.com, Accept, User-Agent, token header and documented API version
2. Timeout with AbortSignal
3. Reject non-GitHub origins and unsafe redirects.

**Next** [M05-T003 — Implement response validation](T003-implement-response-validation.md)
