# M16-T004 — Configure production Auth and secrets

[M16 overview](README.md) · Requires [M16-T003](T003-review-and-deploy-shared-migrations.md)

## Files

- `docs/runbooks/production.md`
- `host environment settings`

## Expected result

```text
production auth settings
```

## Steps

1. Configure HTTPS site URL, exact callbacks, email/OAuth settings, publishable key on web
2. Separate publisher DB credential on Mac
3. Test redirect and email delivery.

## Commands

```bash
pnpm --dir discover-github install --frozen-lockfile
pnpm --dir discover-github run lint
pnpm --dir discover-github exec tsc --noEmit
pnpm --dir discover-github exec vitest run
pnpm --dir discover-github run build
```

## Checks

- [ ] Allowed callbacks match the intended production URL. Verify live sign-in in M16-T005 after deployment.
- [ ] Browser bundle has no elevated keys.
- [ ] Redirect restricted.

**Next** [M16-T005 — Deploy website](T005-deploy-website.md)
