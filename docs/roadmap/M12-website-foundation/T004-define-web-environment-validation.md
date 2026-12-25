# M12-T004 — Define web environment validation

[M12 overview](README.md) · Requires [M12-T003](T003-build-shared-responsive-layout.md)

## Files

- `discover-github/src/env.ts`
- `discover-github/.env.example`

## Expected result

```text
getPublicEnv(): PublicEnv
```

## Steps

1. Extend the existing T3/Zod schema with `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY`. Check the client bundle for unexpected environment values.
2. Server secret not needed for public/saved queries
3. Local default.

## Commands

```bash
pnpm --dir discover-github exec vitest run
```

## Checks

- [ ] Production URL never used accidentally in local mode.
- [ ] Bundle secret scan passes.

**Next** [M12-T005 — Build Supabase clients](T005-build-supabase-clients.md)
