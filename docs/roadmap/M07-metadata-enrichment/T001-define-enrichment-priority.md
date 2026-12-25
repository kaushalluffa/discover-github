# M07-T001 — Define enrichment priority

[M07 overview](README.md)

## Read first

[GitHub request budgets](https://docs.github.com/en/rest/using-the-rest-api/rate-limits-for-the-rest-api) — Given a limited quota, which repositories would you refresh first?

## Files to create or modify

- **Optional notes** `docs/contracts/enrichment.md`
- **Create** `discovery-engine/src/enrichment/policy.ts`

## Expected result

```text
selectCandidates(limit: number): Promise<GithubId[]>
```

## Steps

1. Prioritize selected/reviewed, published stale and optional popularity search seeds
2. Avoid mandatory full detail fetch
3. Document ranking is among measured stats
4. Allow deliberate bulk budget.

## Coding notes

Ranking example:

| ID | Stars value | Display position |
|---|---:|---|
| 102 | 12 | 1 |
| 103 | 0 | 2 |
| 101 | unknown | after known records |

GitHub's global listing is creation-ordered, not star-ordered and may lack star fields; a globally exact most-starred list requires metadata coverage that is not feasible to promise. The optional targeted Search stream can surface popular repos early without removing zero-star records from the inventory. Report coverage as known-stat rows / available inventory rows.

**Next** [M07-T002 — Implement enrichment queue](T002-implement-enrichment-queue.md)
