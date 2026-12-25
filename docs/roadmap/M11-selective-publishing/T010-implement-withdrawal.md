# M11-T010 — Implement withdrawal

[M11 overview](README.md)

## Read first

[Supabase row level security](https://supabase.com/docs/guides/database/postgres/row-level-security) — How can a read policy hide a withdrawn repo while keeping its saved bookmarks?

## Files to create or modify

- **Create** `discovery-engine/src/publishing/withdraw.ts`

## Expected result

```text
publish withdraw --id ID --target staging
```

## Steps

1. Set withdrawn_at and related visibility
2. Preserve IDs/bookmarks/audit
3. Explicit confirmation and republish policy
4. No hard delete.

**Next** [Set up the website](../M12-website-foundation/README.md)
