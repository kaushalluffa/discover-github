# Learn by building Gitrend

Each task has one **Read first** link. Read just enough to answer the question beside it, then try the task yourself.

## Start with the CLI

1. Open the [Commander quick start](https://github.com/tj/commander.js#quick-start) beside [your cli.ts](../../discovery-engine/cli.ts). Find the two lines you already have. What still needs to happen before the program understands an option?
2. Pick one flag from the [Commander examples](https://github.com/tj/commander.js/tree/master/examples). Predict what the terminal will print with and without that flag. Then try your own version in [the CLI task](M02-monorepo-foundation/T008-create-cli-entrypoint.md).
3. Compare [GitHub CLI’s repo list](https://cli.github.com/manual/gh_repo_list) with [GitHub’s public repository endpoint](https://docs.github.com/en/rest/repos/repos#list-public-repositories). The CLI lists one owner’s repos. Gitrend needs to discover repos across owners. What should happen when you ask for the next page?

## Projects to study

- [GitHub CLI source](https://github.com/cli/cli/tree/trunk/pkg/cmd/repo/list) — Compare the flags with the output. The code is Go, but the choices about flags and output apply to your TypeScript CLI too.
- [GitHub Trending](https://github.com/trending) — Pick a repo card. Which details help you decide whether to open it? Compare those with your [card task](M12-website-foundation/T007-define-card-component-contract.md).
- [Daily Stars Explorer](https://github.com/emanuelef/daily-stars-explorer) — Look at the history for one repo. What would you need to save each day to show growth alongside the total star count?

## Reference shelf

- [GitHub repository REST endpoints](https://docs.github.com/en/rest/repos/repos): global listing ordered by creation, since parameter and Link pagination; inspect actual response for available fields.
- [GitHub REST rate limits](https://docs.github.com/en/rest/using-the-rest-api/rate-limits-for-the-rest-api): primary vs secondary limits, reset and backoff.
- [GitHub Search REST](https://docs.github.com/en/rest/search/search): separate search limit and maximum returned results; verify before supplemental search.
- [GitHub REST pagination](https://docs.github.com/en/rest/using-the-rest-api/using-pagination-in-the-rest-api)
- [Supabase local development](https://supabase.com/docs/guides/local-development)
- [Supabase migrations](https://supabase.com/docs/guides/local-development/database-migrations)
- [Supabase CLI v3 migration](https://supabase.com/docs/guides/local-development/cli/migrating-to-v3): v3 database commands default local, explicit --remote required; v2 semantics differ. Always check pinned CLI before acting.
- [Supabase CLI reference](https://supabase.com/docs/reference/cli/introduction)
- [Supabase RLS](https://supabase.com/docs/guides/database/postgres/row-level-security): grants and row policies both matter.
- [Supabase production checklist](https://supabase.com/docs/guides/security/production-checklist)
- [Supabase SSR Auth](https://supabase.com/docs/guides/auth/server-side)
- [TanStack Start getting started](https://tanstack.com/start/latest/docs/framework/react/getting-started)
- [TanStack Router search params](https://tanstack.com/router/latest/docs/framework/react/guide/search-params)
- [pnpm CLI](https://pnpm.io/cli/run)
- [Cloudflare Workers](https://developers.cloudflare.com/workers/)
- [shadcn/ui docs](https://ui.shadcn.com/docs)
- [Node.js releases](https://nodejs.org/en/about/previous-releases)
- [PostgreSQL documentation](https://www.postgresql.org/docs/)
- [ExcelJS](https://github.com/exceljs/exceljs)

## Commands and paths
Run examples from `git-trend/`. Check the [web manifest](../../discover-github/package.json) for existing scripts such as `pnpm --dir discover-github run build`. The engine scripts start in M02. For example, `pnpm --dir discovery-engine run cli discover status` requires M06. Relative CLI input and export paths resolve inside the engine package. Use absolute paths for files elsewhere.

M03 installs the pinned Supabase CLI in the engine. Invoke `./discovery-engine/node_modules/.bin/supabase` from the root so the CLI sees the root configuration. Keep schema commands separate from data publication.

Replace uppercase ID/REF/PATH/VERSION placeholders. Do not paste a production DSN or token into chat, terminal history or tracked files. Framework-scaffold versions and Supabase config filenames may differ; check the pinned major and help. Never run a remote reset.
