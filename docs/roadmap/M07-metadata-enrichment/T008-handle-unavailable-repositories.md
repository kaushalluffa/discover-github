# M07-T008 — Handle unavailable repositories

[M07 overview](README.md) · Requires [M07-T007](T007-handle-cache-and-freshness.md)

## Files

- `discovery-engine/src/enrichment/unavailable.ts`

## Expected result

```text
recordAvailability(id: GithubId, outcome: Availability): Promise<void>
```

## Steps

1. Differentiate transient, inaccessible/404, private and deleted when observable
2. Don't assume 404 deletion
3. Mark review needed
4. Prevent publish if not verified public.

## Commands

```bash
pnpm --dir discovery-engine run test
```

## Checks

- [ ] Private repo blocked.
- [ ] Transient failure does not erase data.

**Next** [M07-T009 — Implement enrichment CLI](T009-implement-enrichment-cli.md)
