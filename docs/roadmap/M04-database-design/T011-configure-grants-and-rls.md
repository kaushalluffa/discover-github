# M04-T011 — Configure grants and RLS

[M04 overview](README.md) · Requires [M04-T010](T010-add-indexes-and-search-contract.md)

## Files

- `supabase/migrations/<timestamp>_rls.sql`
- `supabase/local/007_grants.sql`

## Expected result

```text
auth.uid() ownership policies
```

## Steps

1. Revoke broad grants
2. Enable RLS on exposed tables
3. Anon/auth read only published rows
4. Articles require published parent
5. Saves own rows only SELECT INSERT DELETE
6. Insert requires visible repo
7. Private research schema not exposed.

## Commands

```bash
./discovery-engine/node_modules/.bin/supabase status
# Shared migrations: verify pinned CLI local flags before applying.
./discovery-engine/node_modules/.bin/supabase db push --help
# On a disposable local database only, run migration and policy tests.
```

## Checks

- [ ] Anon cannot write/read private or withdrawn.
- [ ] User A cannot access B.
- [ ] Service credential not needed by web.

## Coding notes

Start by removing broad grants, then grant only access needed and enable RLS. For the public repository table SELECT use `published_at is not null and withdrawn_at is null`. For saves, write separate policies:

```sql
alter table public.saved_repositories enable row level security;
revoke all on public.saved_repositories from anon, authenticated;
grant select, insert, delete on public.saved_repositories to authenticated;
create policy saves_read on public.saved_repositories
for select to authenticated using (user_id = (select auth.uid()));
create policy saves_delete on public.saved_repositories
for delete to authenticated using (user_id = (select auth.uid()));
```

Implement INSERT with WITH CHECK on the same owner condition AND existence of a visible referenced repo. Do not grant UPDATE in MVP. Use a real authenticated client for tests so admin/service privileges do not mask mistakes. Verify user A cannot insert a row with B's user ID, select B's rows or delete them; anon sees no saved rows. Verify public articles inherit parent visibility.

**Next** [M04-T012 — Apply schemas and generate types](T012-apply-schemas-and-generate-types.md)
