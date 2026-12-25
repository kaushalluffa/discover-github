# M12-T005 — Build Supabase clients

[M12 overview](README.md)

## Read first

[Supabase clients for SSR](https://supabase.com/docs/guides/auth/server-side/creating-a-client) — Compare the browser and server examples. Where does each client get the session?

## Files to create or modify

- **Create** `discover-github/src/lib/supabase-browser.ts`
- **Create** `discover-github/src/lib/supabase-server.ts`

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
```

**Next** [M12-T006 — Create basic routes and states](T006-create-basic-routes-and-states.md)
