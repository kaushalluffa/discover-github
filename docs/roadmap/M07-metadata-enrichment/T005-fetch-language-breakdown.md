# M07-T005 — Fetch language breakdown

[M07 overview](README.md) · Requires [M07-T004](T004-fetch-readme-content.md)

## Files

- `discovery-engine/src/github/languages.ts`

## Expected result

```text
getLanguages(owner: string, repo: string): Promise<Record<string, number>>
```

## Steps

1. Validate nonnegative byte counts
2. No need if primary language enough
3. Sanitize names and persist source timestamp.

## Commands

```bash
pnpm --dir discovery-engine run test
```

## Checks

- [ ] Empty map accepted.
- [ ] Negative bytes rejected.
- [ ] Total bytes calculated correctly.

**Next** [M07-T006 — Handle topic and license metadata](T006-handle-topic-and-license-metadata.md)
