# M05-T010 — Test client edge cases

[M05 overview](README.md) · Requires [M05-T009](T009-add-health-and-usage-cli.md)

## Files

- `discovery-engine/test/github/client.test.ts`

## Expected result

```text
mock fetch suite
```

## Steps

1. Cover 200, invalid JSON, 304, 401, 403, 429, network timeout, invalid pagination, aborted waits
2. Use injected fetch/clock
3. Limited live test only.

## Commands

```bash
pnpm --dir discovery-engine run test
```

## Checks

- [ ] pnpm --dir discovery-engine run test passes deterministic cases.
- [ ] No live token needed in CI.

**Next** [M06-T001 — Normalize listing records](../M06-global-discovery-engine/T001-normalize-listing-records.md)
