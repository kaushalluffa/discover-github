# M04-T005 — Create research and enrichment tables

[M04 overview](README.md) · Requires [M04-T004](T004-create-review-and-notes-tables.md)

## Files

- `supabase/local/004_research.sql`

## Expected result

```text
research.readmes, enrichment, ai_runs
```

## Steps

1. Store README path/SHA/text with limit, language byte map, topics, ETag, timestamps
2. Track research job state and source hashes/model/prompt version/usage
3. Keep output private.

## Commands

```bash
./discovery-engine/node_modules/.bin/supabase status
# Shared migrations: verify pinned CLI local flags before applying.
./discovery-engine/node_modules/.bin/supabase db push --help
# On a disposable local database only, run migration and policy tests.
```

## Checks

- [ ] Two inputs distinguishable.
- [ ] Missing README has explicit status.

**Next** [M04-T006 — Create local editorial and publication staging](T006-create-local-editorial-and-publication-staging.md)
