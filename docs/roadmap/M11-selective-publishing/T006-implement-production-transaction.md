# M11-T006 — Implement production transaction

[M11 overview](README.md) · Requires [M11-T005](T005-provision-isolated-publish-target.md), [M04-T007](../M04-database-design/T007-create-public-catalogue-migration.md), [M04-T008](../M04-database-design/T008-create-public-article-migration.md), [M04-T009](../M04-database-design/T009-create-saved-data-migration.md)

## Files

- `supabase/migrations/<timestamp>_publish_receipts.sql`
- `discovery-engine/src/database/publish-target.ts`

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

## Commands

```bash
pnpm --dir discovery-engine run test
```

## Checks

- [ ] Injected article failure rolls back repo.
- [ ] Retries no duplicates.
- [ ] Existing saves unchanged.

## Coding notes

Transaction pattern: first check operation receipt by idempotency key. If it exists and manifest hash matches, return existing receipt. If key matches but hash differs, fail. Otherwise upsert by github_id, conditionally write approved article revision, insert receipt and commit. Keep all three changes together. Publication schema must provide a version/hash freshness guard so an old approval cannot override new editorial edits. Test: publish ID 42 with hash A; retry A returns same receipt; inject failure before receipt for hash B and confirm old content remains; approved newer B updates exactly one row. Verify role has no grants to auth.users or saved_repositories.

**Next** [M11-T007 — Implement apply and reconciliation](T007-implement-apply-and-reconciliation.md)
