# M03-T005 — Create migration smoke test

[M03 overview](README.md) · Requires [M03-T004](T004-verify-local-auth.md)

## Files

- `supabase/migrations/<timestamp>_smoke.sql`

## Expected result

```text
migration proof
```

## Steps

1. ./discovery-engine/node_modules/.bin/supabase migration new smoke
2. Create a tiny disposable schema/table
3. Apply local migrations using CLI help verified for pinned major
4. Query the table.

## Commands

```bash
./discovery-engine/node_modules/.bin/supabase migration new smoke
./discovery-engine/node_modules/.bin/supabase db push --help
# Apply only to local target as documented by pinned CLI.
```

## Checks

- [ ] Table appears.
- [ ] Migration history recorded.

**Next** [M03-T006 — Plan private-schema provisioning](T006-plan-private-schema-provisioning.md)
