# M16-T005 — Deploy website

[M16 overview](README.md)

## Read first

[TanStack Start on Workers](https://developers.cloudflare.com/workers/framework-guides/web-apps/tanstack-start/) — Compare the guide’s Vite and Wrangler settings with the existing app before deploying.

## Files to create or modify

- **Modify** `discover-github/wrangler.jsonc`
- **Modify** `discover-github/vite.config.ts`
- **Modify** `discover-github/package.json`
- **Optional notes** `docs/runbooks/deploy.md`

## Expected result

```text
framework host build
```

## Steps

1. Use your chosen host. For Workers, replace the starter Worker name, verify the account and environment, and review the deploy script before use.
2. Set the build root to `discover-github/`. Install from its lockfile and exclude all engine files.
3. Configure only approved web settings before building. Keep publisher credentials on the operator machine.
4. After explicit authorization, deploy a preview. Get approval before going live.
5. Configure HTTPS/domain

## Commands

```bash
pnpm --dir discover-github install --frozen-lockfile
pnpm --dir discover-github run build
```

**Next** [M16-T006 — Establish production publisher role](T006-establish-production-publisher-role.md)
