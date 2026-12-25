# M04-T005 — Create research and enrichment tables

[M04 overview](README.md)

## Read first

[PostgreSQL JSON types](https://www.postgresql.org/docs/current/datatype-json.html) — Would you store language byte counts and a job status in the same format? Why?

## Files to create or modify

- **Create** `supabase/local/004_research.sql`

## Expected result

```text
research.readmes, enrichment, ai_runs
```

## Steps

1. Store README path/SHA/text with limit, language byte map, topics, ETag, timestamps
2. Track research job state and source hashes/model/prompt version/usage
3. Keep output private.

**Next** [M04-T006 — Create local editorial and publication staging](T006-create-local-editorial-and-publication-staging.md)
