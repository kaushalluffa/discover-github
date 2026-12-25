# M04-T004 — Create review and notes tables

[M04 overview](README.md)

## Read first

[PostgreSQL foreign keys](https://www.postgresql.org/docs/current/ddl-constraints.html) — How can multiple notes refer to one repository without copying its details?

## Files to create or modify

- **Create** `supabase/local/003_review.sql`

## Expected result

```text
research.reviews, notes
```

## Steps

1. Use FK github_id
2. Separate review status enum/check, reason, updated_at
3. Append note records
4. Define exclusion recovery and default pending without duplicated inventory.

**Next** [M04-T005 — Create research and enrichment tables](T005-create-research-and-enrichment-tables.md)
