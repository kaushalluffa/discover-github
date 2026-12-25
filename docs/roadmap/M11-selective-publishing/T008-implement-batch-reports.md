# M11-T008 — Implement batch reports

[M11 overview](README.md) · Requires [M11-T007](T007-implement-apply-and-reconciliation.md)

## Files

- `discovery-engine/src/commands/publish.ts`

## Expected result

```text
publish apply --batch ID --target staging --confirm-ref REF
```

## Steps

1. One atomic transaction per repo
2. Report per-record success/failure/pending
3. Stop on auth/target failure
4. No automatic production publishing.

## Commands

```bash
# Replace ID and REF with the disposable staging batch/target.
pnpm --dir discovery-engine run cli publish apply --batch ID --target staging --confirm-ref REF
```

## Checks

- [ ] Mixed batch yields exact receipts and retryable failure IDs.
- [ ] Unapproved excluded.

**Next** [M11-T009 — Implement metadata-only synchronization](T009-implement-metadata-only-synchronization.md)
