# M04-T001 — Design canonical repository identity

[M04 overview](README.md) · Requires [M03-T009](../M03-local-supabase/T009-verify-stop-start-persistence.md)

## Files

- `docs/contracts/database.md`
- `discovery-engine/src/shared/repository.ts`

## Expected result

```text
type GithubId = string
```

## Steps

1. Represent GitHub numeric IDs as decimal strings in JS and bigint in Postgres
2. Validate safe integer parsing or lossless JSON
3. URLs and full_name mutable
4. Missing stats nullable.

## Commands

```bash
./discovery-engine/node_modules/.bin/supabase status
# Shared migrations: verify pinned CLI local flags before applying.
./discovery-engine/node_modules/.bin/supabase db push --help
# On a disposable local database only, run migration and policy tests.
```

## Checks

- [ ] Renamed repo retains same ID.
- [ ] Zero and null distinct.
- [ ] Unsafe numeric ID rejected.

**Next** [M04-T002 — Create private inventory table](T002-create-private-inventory-table.md)
