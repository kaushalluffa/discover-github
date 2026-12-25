# M04-T012 — Apply schemas and generate types

[M04 overview](README.md) · Requires [M04-T011](T011-configure-grants-and-rls.md)

## Files

- `discovery-engine/src/database/types.ts`
- `discover-github/src/lib/database.types.ts`
- `supabase/seed.sql`

## Expected result

```text
generated Database types
```

## Steps

1. Apply shared migrations locally
2. Provision private SQL separately
3. Create synthetic zero/null-star, hidden and optional article fixtures
4. ./discovery-engine/node_modules/.bin/supabase gen types typescript --local (verify CLI flags) for public schema.

## Commands

```bash
./discovery-engine/node_modules/.bin/supabase gen types typescript --local --schema public > discovery-engine/src/database/types.ts
# Check the output contains only public types before copying it into the website.
cp discovery-engine/src/database/types.ts discover-github/src/lib/database.types.ts
```

## Checks

- [ ] Types compile.
- [ ] Test seeds contain no real users or credentials.

**Next** [M04-T013 — Verify schema and backup gate](T013-verify-schema-and-backup-gate.md)
