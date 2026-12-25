# M04-T011 — Configure grants and RLS

[M04 overview](README.md)

## Read first

[Supabase row policies](https://supabase.com/docs/guides/database/postgres/row-level-security) — Compare `USING` and `WITH CHECK` for reading and adding your own bookmarks.

## Files to create or modify

- **Generate, then edit** `supabase/migrations/<timestamp>_rls.sql`
- **Create** `supabase/local/007_grants.sql`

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

Implement INSERT with WITH CHECK on the same owner condition AND existence of a visible referenced repo. Do not grant UPDATE in MVP.

**Next** [M04-T012 — Apply schemas and generate types](T012-apply-schemas-and-generate-types.md)
