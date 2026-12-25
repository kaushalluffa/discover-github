# M16-T005 — Deploy website

[M16 overview](README.md) · Requires [M16-T004](T004-configure-production-auth-and-secrets.md)

## Files

- `discover-github/wrangler.jsonc`, `discover-github/vite.config.ts` and `discover-github/package.json`
- `docs/runbooks/deploy.md`

## Expected result

```text
framework host build
```

## Steps

1. Use the host approved in ADR-007. For Workers, replace the starter Worker name, verify the account and environment, and review the deploy script before use.
2. Set the build root to `discover-github/`. Install from its lockfile and exclude all engine files.
3. Configure only approved web settings before building. Keep publisher credentials on the operator machine.
4. After explicit authorization, deploy a preview, verify SSR and auth redirects, then obtain approval for the live rollout.
5. Configure HTTPS/domain
6. Run the public smoke test and verify sign-in, callback and logout with an approved test account.

## Commands

```bash
pnpm --dir discover-github install --frozen-lockfile
pnpm --dir discover-github run lint
pnpm --dir discover-github exec tsc --noEmit
pnpm --dir discover-github exec vitest run
pnpm --dir discover-github run build
```

## Checks

- [ ] Public URL loads without Mac or CLI.
- [ ] Published fixtures only.
- [ ] Redirect correct.

**Next** [M16-T006 — Establish production publisher role](T006-establish-production-publisher-role.md)
