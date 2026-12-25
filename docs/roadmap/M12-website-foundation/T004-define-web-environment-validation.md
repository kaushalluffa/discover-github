# M12-T004 — Define web environment validation

[M12 overview](README.md)

## Read first

[Vite environment variables](https://vite.dev/guide/env-and-mode) — Which variables reach the browser, and which keys must stay out of that bundle?

## Files to create or modify

- **Modify** `discover-github/src/env.ts`
- **Create** `discover-github/.env.example`

## Expected result

```text
getPublicEnv(): PublicEnv
```

## Steps

1. Extend the existing T3/Zod schema with `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY`. Check the client bundle for unexpected environment values.
2. Server secret not needed for public/saved queries
3. Local default.

**Next** [M12-T005 — Build Supabase clients](T005-build-supabase-clients.md)
