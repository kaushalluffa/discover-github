# M03 — Save repos on your Mac

**Read first** [Supabase local setup](https://supabase.com/docs/guides/local-development/cli/getting-started). Find the database URL in the startup output.

Start Docker Desktop. From `git-trend/`, install the tools and start Supabase. Run `init` only the first time.

```bash
pnpm --dir discovery-engine add -D -E supabase
pnpm --dir discovery-engine add pg
pnpm --dir discovery-engine add -D @types/pg
./discovery-engine/node_modules/.bin/supabase init
./discovery-engine/node_modules/.bin/supabase start
```

1. **Edit** `discovery-engine/.env`. Save the local database URL as `LOCAL_DATABASE_URL`. Keep the real value out of Git and the website.
2. **Create** `discovery-engine/src/database/local.ts`. Use a [Postgres connection pool](https://node-postgres.com/features/connecting) and accept only local connections.
3. Keep private tables in `supabase/local/` and shared changes in `supabase/migrations/`. Back up your data before any reset.

[Next — Create the tables](../M04-database-design/README.md)
