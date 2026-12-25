# M04-T008 — Create public article migration

[M04 overview](README.md)

## Read first

[PostgreSQL foreign keys](https://www.postgresql.org/docs/current/ddl-constraints.html) — Can a repository exist without an article while every article still needs a repository?

## Files to create or modify

- **Generate, then edit** `supabase/migrations/<timestamp>_articles.sql`

## Expected result

```text
public.repository_articles
```

## Steps

1. Use repo FK, unique slug, title, Markdown body, published revision, published_at/withdrawn_at
2. Optional relation
3. Keep drafts local.

**Next** [M04-T009 — Create saved data migration](T009-create-saved-data-migration.md)
