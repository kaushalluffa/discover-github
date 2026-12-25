# M07-T008 — Handle unavailable repositories

[M07 overview](README.md)

## Read first

[GitHub’s 404 responses](https://docs.github.com/en/rest/using-the-rest-api/troubleshooting-the-rest-api) — Why might a repository still exist even when the API returns 404?

## Files to create or modify

- **Create** `discovery-engine/src/enrichment/unavailable.ts`

## Expected result

```text
recordAvailability(id: GithubId, outcome: Availability): Promise<void>
```

## Steps

1. Differentiate transient, inaccessible/404, private and deleted when observable
2. Don't assume 404 deletion
3. Mark review needed
4. Prevent publish if not verified public.

**Next** [M07-T009 — Implement enrichment CLI](T009-implement-enrichment-cli.md)
