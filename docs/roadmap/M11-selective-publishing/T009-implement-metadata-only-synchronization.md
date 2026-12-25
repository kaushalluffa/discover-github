# M11-T009 — Implement metadata-only synchronization

[M11 overview](README.md)

## Read first

[PostgreSQL UPDATE](https://www.postgresql.org/docs/current/sql-update.html) — Which columns belong in SET, and what condition keeps an older snapshot from replacing newer stats?

## Files to create or modify

- **Create** `discovery-engine/src/publishing/sync.ts`

## Expected result

```text
publish sync --id ID --target staging
```

## Steps

1. Require already-published and verified public
2. Update GitHub-owned fields only with freshness guard
3. Preserve article, editorial text and published_at
4. Preview first.

**Next** [M11-T010 — Implement withdrawal](T010-implement-withdrawal.md)
