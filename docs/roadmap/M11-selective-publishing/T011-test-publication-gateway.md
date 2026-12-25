# M11-T011 — Test publication gateway

[M11 overview](README.md) · Requires [M11-T010](T010-implement-withdrawal.md)

## Files

- `discovery-engine/test/publishing.integration.test.ts`
- `docs/runbooks/publishing.md`

## Expected result

```text
staging publication suite
```

## Steps

1. Test duplicate, stale approval, wrong target, private fields, rollback, partial batch, lost ack, metadata-only, withdrawal
2. Use isolated test project only.

## Commands

```bash
pnpm --dir discovery-engine run test
```

## Checks

- [ ] Staging suite green.
- [ ] Production remains untouched until M16.

**Next** [M12-T001 — Verify the existing TanStack Start app](../M12-website-foundation/T001-scaffold-chosen-web-framework.md)
