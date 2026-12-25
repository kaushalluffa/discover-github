# M16-T001 — Choose hosting and limits

[M16 overview](README.md) · Requires [M15-T008](../M15-authentication-saved/T008-test-account-isolation-e2e.md)

## Files

- `docs/decisions/ADR-007-hosting.md`

## Expected result

```text
deployment plan
```

## Steps

1. Evaluate the existing Cloudflare Workers integration first. Test SSR, auth cookies and Supabase access with a local preview. Record the chosen host, region, cost, Supabase plan and backups in ADR-007.
2. Choose host and domain
3. Document budget and environment contract.

## Commands

```bash
pnpm --dir discover-github install --frozen-lockfile
pnpm --dir discover-github run lint
pnpm --dir discover-github exec tsc --noEmit
pnpm --dir discover-github exec vitest run
pnpm --dir discover-github run build
```

## Checks

- [ ] Hosting spike passes.
- [ ] Cost/backup assumptions recorded.

**Next** [M16-T002 — Create hosted Supabase project](T002-create-hosted-supabase-project.md)
