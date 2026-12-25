# M04-T013 — Verify schema and backup gate

[M04 overview](README.md) · Requires [M04-T012](T012-apply-schemas-and-generate-types.md)

## Files

- `supabase/tests/schema.test.sql`
- `docs/contracts/database.md`

## Expected result

```text
schema acceptance suite
```

## Steps

1. Use pgtap or integration test with SQL
2. Test uniqueness, FK, rollback, RLS and indexes
3. Replay on disposable DB
4. Prove fresh private provisioning and restore.

## Commands

```bash
./discovery-engine/node_modules/.bin/supabase status
# Shared migrations: verify pinned CLI local flags before applying.
./discovery-engine/node_modules/.bin/supabase db push --help
# On a disposable local database only, run migration and policy tests.
```

## Checks

- [ ] All schema checks pass.
- [ ] Prod migration paths contain no research data or private DDL.

**Next** [M05-T001 — Document API contracts](../M05-github-api-client/T001-document-api-contracts.md)
