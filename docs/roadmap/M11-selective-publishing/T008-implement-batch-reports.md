# M11-T008 — Implement batch reports

[M11 overview](README.md)

## Read first

[OWASP logging guide](https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html) — Which identifiers help you trace one failed repo in a batch without logging private content?

## Files to create or modify

- **Create** `discovery-engine/src/commands/publish.ts`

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

**Next** [M11-T009 — Implement metadata-only synchronization](T009-implement-metadata-only-synchronization.md)
