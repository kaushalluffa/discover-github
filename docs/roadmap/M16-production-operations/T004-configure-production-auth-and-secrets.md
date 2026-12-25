# M16-T004 — Configure production Auth and secrets

[M16 overview](README.md)

## Read first

[Supabase redirect URLs](https://supabase.com/docs/guides/auth/redirect-urls) — Which exact production callback should be allowed for the chosen sign-in method?

## Files to create or modify

- **Optional notes** `docs/runbooks/production.md`
- **Create** `host environment settings`

## Expected result

```text
production auth settings
```

## Steps

1. Configure HTTPS site URL, exact callbacks, email/OAuth settings, publishable key on web
2. Separate publisher DB credential on Mac

## Commands

```bash
pnpm --dir discover-github install --frozen-lockfile
pnpm --dir discover-github run build
```

**Next** [M16-T005 — Deploy website](T005-deploy-website.md)
