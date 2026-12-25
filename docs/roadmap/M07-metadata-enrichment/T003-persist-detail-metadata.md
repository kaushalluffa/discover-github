# M07-T003 — Persist detail metadata

[M07 overview](README.md)

## Read first

[GitHub repository details](https://docs.github.com/en/rest/repos/repos#get-a-repository) — Match the fields on a catalogue card to the sample response. Which ID survives a rename?

## Files to create or modify

- **Create** `discovery-engine/src/database/details.ts`

## Expected result

```text
saveDetails(id: GithubId, detail: Detail, observedAt: Date): Promise<void>
```

## Steps

1. Validate identity
2. Store stars, forks, language, topics, dates, license, owner avatar and fields used in cards
3. Freshness guard
4. No review changes.

**Next** [M07-T004 — Fetch README content](T004-fetch-readme-content.md)
