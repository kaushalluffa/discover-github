# M04-T009 — Create saved data migration

[M04 overview](README.md)

## Read first

[Referencing Supabase users](https://supabase.com/docs/guides/auth/managing-user-data) — What should happen to bookmarks when a user account is deleted?

## Files to create or modify

- **Generate, then edit** `supabase/migrations/<timestamp>_saved.sql`

## Expected result

```text
public.saved_repositories
```

## Steps

1. Composite PK user_id/repository_id, FK auth.users and public repo
2. Created_at
3. User deletion cascades saves
4. Withdrawal preserves bookmark row.

**Next** [M04-T010 — Add indexes and search contract](T010-add-indexes-and-search-contract.md)
