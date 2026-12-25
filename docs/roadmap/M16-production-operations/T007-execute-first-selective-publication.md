# M16-T007 — Execute first selective publication

[M16 overview](README.md)

## Read first

[Amazon Builders’ Library on safe retries](https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/) — If the connection drops after publishing, how can the same request avoid a duplicate?

## Files to create or modify

- **Optional notes** `docs/runbooks/publishing.md`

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

**Next** [M16-T008 — Configure metadata refresh operations](T008-configure-metadata-refresh-operations.md)
