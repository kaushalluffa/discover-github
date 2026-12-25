# M04-T012 — Apply schemas and generate types

[M04 overview](README.md)

## Read first

[Generating Supabase TypeScript types](https://supabase.com/docs/guides/api/rest/generating-types) — How do you limit the generated types to the public schema?

## Files to create or modify

- **Generate** `discovery-engine/src/database/types.ts`
- **Generate** `discover-github/src/lib/database.types.ts`

## Expected result

```text
generated Database types
```

## Steps

1. Apply shared migrations locally
2. Provision private SQL separately
3. ./discovery-engine/node_modules/.bin/supabase gen types typescript --local (verify CLI flags) for public schema.

## Commands

```bash
./discovery-engine/node_modules/.bin/supabase gen types typescript --local --schema public > discovery-engine/src/database/types.ts
# Check the output contains only public types before copying it into the website.
cp discovery-engine/src/database/types.ts discover-github/src/lib/database.types.ts
```

**Next** [Connect to GitHub](../M05-github-api-client/README.md)
