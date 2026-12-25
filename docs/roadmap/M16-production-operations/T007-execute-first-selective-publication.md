# M16-T007 — Execute first selective publication

[M16 overview](README.md) · Requires [M16-T006](T006-establish-production-publisher-role.md), [M11-T011](../M11-selective-publishing/T011-test-publication-gateway.md)

## Files

- `docs/runbooks/publishing.md`

## Expected result

```text
publish preview then publish apply
```

## Steps

1. Select one known public approved repo, preview payload, verify exact prod ref, approve hash, run apply with typed target confirmation
2. Query public page and local receipt.

## Commands

```bash
pnpm --dir discovery-engine run cli publish preview --id ID
# Only after approval and exact target confirmation:
pnpm --dir discovery-engine run cli publish apply --batch BATCH_ID --target production --confirm-ref REF
```

## Checks

- [ ] One chosen repo visible.
- [ ] No unapproved inventory copied.
- [ ] Rerun no duplication.

**Next** [M16-T008 — Configure metadata refresh operations](T008-configure-metadata-refresh-operations.md)
