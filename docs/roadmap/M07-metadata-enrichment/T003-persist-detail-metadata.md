# M07-T003 — Persist detail metadata

[M07 overview](README.md) · Requires [M07-T002](T002-implement-enrichment-queue.md)

## Files

- `discovery-engine/src/database/details.ts`

## Expected result

```text
saveDetails(id: GithubId, detail: Detail, observedAt: Date): Promise<void>
```

## Steps

1. Validate identity
2. Store stars, forks, language, topics, dates, license, owner avatar and fields used in cards
3. Freshness guard
4. No review changes.

## Commands

```bash
pnpm --dir discovery-engine run test
```

## Checks

- [ ] Older response cannot overwrite newer.
- [ ] Rename maps to same repo ID.

**Next** [M07-T004 — Fetch README content](T004-fetch-readme-content.md)
