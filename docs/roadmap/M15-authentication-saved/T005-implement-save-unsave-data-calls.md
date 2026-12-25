# M15-T005 — Implement save/unsave data calls

[M15 overview](README.md)

## Read first

[Supabase upsert](https://supabase.com/docs/reference/javascript/upsert) — Which pair of fields makes a bookmark unique when someone presses Save twice?

## Files to create or modify

- **Create** `discover-github/src/lib/saved.ts`

## Expected result

```text
setSaved(repoId: GithubId, saved: boolean): Promise<void>
```

## Steps

1. Use verified user context and public authenticated client
2. Insert idempotently or delete own row
3. Don't trust user ID from form
4. Handle unique conflict.

**Next** [M15-T006 — Add save buttons and state](T006-add-save-buttons-and-state.md)
