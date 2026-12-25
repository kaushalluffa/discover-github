# M05-T001 — Document API contracts

[M05 overview](README.md)

## Read first

[GitHub’s public repository list](https://docs.github.com/en/rest/repos/repos#list-public-repositories) — Compare the sample response with “Get a repository”. Which fields need a second request?

## Files to create or modify

- **Optional notes** `docs/contracts/github.md`

## Expected result

```text
ListingRepository vs DetailedRepository
```

## Steps

1. Review official /repositories and /repositories/{id} or /repos/{owner}/{repo} docs
2. Capture sanitized tiny live response
3. List fields actually present
4. Explicitly distinguish listing from detail stats.

**Next** [M05-T002 — Implement HTTP configuration](T002-implement-http-configuration.md)
