# M03-T006 — Plan private-schema provisioning

[M03 overview](README.md) · Requires [M03-T005](T005-create-migration-smoke-test.md)

## Files

- `supabase/local/README.md`
- `scripts/apply-local-schema.sh`

## Expected result

```text
local-only SQL path
```

## Steps

1. Keep discovery/editorial DDL in supabase/local, separate from shared public migrations
2. Apply using psql with ON_ERROR_STOP after loopback and target checks
3. Version scripts
4. Never include private DDL in prod migration directory.

## Commands

```bash
./discovery-engine/node_modules/.bin/supabase status
# Check command flags against the pinned version:
./discovery-engine/node_modules/.bin/supabase --help
```

## Checks

- [ ] Dry run prints local target and ordered files.
- [ ] Remote DSN refused.

**Next** [M03-T007 — Create backup strategy](T007-create-backup-strategy.md)
