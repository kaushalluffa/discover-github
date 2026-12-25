# M11-T006 — Implement production transaction

[M11 overview](README.md)

## Read first

[node-postgres transactions](https://node-postgres.com/features/transactions) — Why must the repo, article and receipt writes use the same database client?

## Files to create or modify

- **Generate, then edit** `supabase/migrations/<timestamp>_publish_receipts.sql`
- **Create** `discovery-engine/src/database/publish-target.ts`

## Expected result

```text
applyManifest(tx: PoolClient, manifest: PublishManifest): Promise<Receipt>
```

## Steps

1. Insert/update only allowlisted repo and article in one DB transaction
2. Unique GitHub ID
3. Receipt unique operation ID/hash
4. Fail on stale revision
5. No write privileges to auth/saves
6. Parameterized SQL.

## Coding notes

Transaction pattern: first check operation receipt by idempotency key. If it exists and manifest hash matches, return existing receipt. If key matches but hash differs, fail. Otherwise upsert by github_id, conditionally write approved article revision, insert receipt and commit. Keep all three changes together. Publication schema must provide a version/hash freshness guard so an old approval cannot override new editorial edits.

**Next** [M11-T007 — Implement apply and reconciliation](T007-implement-apply-and-reconciliation.md)
