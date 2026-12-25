# M12-T005 — Build Supabase clients

[M12 overview](README.md) · Requires [M12-T004](T004-define-web-environment-validation.md)

## Files

- `discover-github/src/lib/supabase-browser.ts`
- `discover-github/src/lib/supabase-server.ts`

## Expected result

```text
createBrowserClient(), createServerClient(requestContext)
```

## Steps

1. Install @supabase/supabase-js and @supabase/ssr in the web app. Keep the server client behind a TanStack Start server boundary.
2. Browser scoped singleton, server per-request cookie adapter
3. Type both clients with the public schema from `discover-github/src/lib/database.types.ts` generated in M04-T012. Use only the publishable key.
4. Auth session tasks M15.

## Commands

```bash
pnpm --dir discover-github add @supabase/supabase-js @supabase/ssr
pnpm --dir discover-github exec vitest run
```

## Checks

- [ ] Two request clients isolated.
- [ ] No service-role key.
- [ ] Local query succeeds.

**Next** [M12-T006 — Create basic routes and states](T006-create-basic-routes-and-states.md)
