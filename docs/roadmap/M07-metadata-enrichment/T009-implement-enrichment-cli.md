# M07-T009 — Implement enrichment CLI

[M07 overview](README.md)

## Read first

[Commander option conflicts](https://github.com/tj/commander.js#more-configuration) — How can you prevent a single-repository command from also selecting a batch?

## Files to create or modify

- **Create** `discovery-engine/src/commands/enrich.ts`

## Expected result

```text
enrich --id ID --type detail/readme/languages
```

## Steps

1. Allow select by ID, bounded batch or stale policy
2. Share scheduler
3. Persist independent per-type result
4. Show counts and partial failures.

## Commands

```bash
pnpm --dir discovery-engine run cli enrich --id ID --type detail
```

**Next** [M07-T010 — Audit ranking completeness](T010-audit-ranking-completeness.md)
