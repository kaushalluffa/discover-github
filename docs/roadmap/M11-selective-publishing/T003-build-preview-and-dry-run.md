# M11-T003 — Build preview and dry run

[M11 overview](README.md) · Requires [M11-T002](T002-build-local-readiness-validation.md)

## Files

- `discovery-engine/src/commands/publish-preview.ts`

## Expected result

```text
publish preview --id ID
```

## Steps

1. Create manifest snapshot, compare locally staged/remote existing if configured read-only
2. Show target ref, operations, content hash and warnings
3. No writes during preview.

## Commands

```bash
pnpm --dir discovery-engine run cli publish preview --id ID
```

## Checks

- [ ] Dry run has zero writes.
- [ ] Changed revision produces different hash.

**Next** [M11-T004 — Implement explicit batch approval](T004-implement-explicit-batch-approval.md)
