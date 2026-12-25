# M15-T004 — Verify saved table policies

[M15 overview](README.md) · Requires [M15-T003](T003-implement-server-session-guard.md), [M04-T009](../M04-database-design/T009-create-saved-data-migration.md), [M04-T011](../M04-database-design/T011-configure-grants-and-rls.md)

## Files

- `supabase/tests/saved_rls.sql`

## Expected result

```text
ownership policy suite
```

## Steps

1. Use two test users and anon
2. SELECT/INSERT/DELETE own rows only
3. Spoofed user_id rejected
4. Unique pair
5. No insert for withdrawn repo
6. Grant update only if needed (not in MVP).

## Commands

```bash
# Verify the local target before running the SQL fixture.
psql "${LOCAL_DATABASE_URL:?}" -v ON_ERROR_STOP=1 -f supabase/tests/saved_rls.sql
```

## Checks

- [ ] User A can't read/delete B.
- [ ] Anon denied.
- [ ] Own save/unsave works.

## Coding notes

Create two actual local test sessions with user IDs A and B; seed public repo 101 and withdrawn repo 102. Expected: A saves 101 -> success; A saves 101 again -> duplicate or idempotent success; A inserts B's ID -> denied; A inserts withdrawn 102 -> denied; B reads A's row -> zero rows; anonymous reads saves -> denied; A deletes own row -> success. Verify via API in addition to SQL role tests. Do not use elevated client for assertions.

**Next** [M15-T005 — Implement save/unsave data calls](T005-implement-save-unsave-data-calls.md)
