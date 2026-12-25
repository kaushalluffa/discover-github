# M07-T005 — Fetch language breakdown

[M07 overview](README.md)

## Read first

[GitHub language breakdown](https://docs.github.com/en/rest/repos/repos#list-repository-languages) — What do the numbers beside each language measure?

## Files to create or modify

- **Create** `discovery-engine/src/github/languages.ts`

## Expected result

```text
getLanguages(owner: string, repo: string): Promise<Record<string, number>>
```

## Steps

1. Validate nonnegative byte counts
2. No need if primary language enough
3. Sanitize names and persist source timestamp.

**Next** [M07-T006 — Handle topic and license metadata](T006-handle-topic-and-license-metadata.md)
