# M05-T008 — Add repository detail endpoints

[M05 overview](README.md)

## Read first

[GitHub repository details](https://docs.github.com/en/rest/repos/repos#get-a-repository) — Find the fields for stars, forks and subscribers. Which one counts people watching for updates?

## Files to create or modify

- **Create** `discovery-engine/src/github/repositories.ts`

## Expected result

```text
getRepository(owner: string, repo: string): Promise<Detail>
```

## Steps

1. Encode path segments
2. Use full metadata endpoint for actual stars/forks/topics
3. Verify ID matches expected
4. Classify inaccessible 404 separately
5. Do not treat forks/watchers as stars.

**Next** [M05-T009 — Add health and usage CLI](T009-add-health-and-usage-cli.md)
