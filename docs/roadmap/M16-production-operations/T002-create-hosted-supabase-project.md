# M16-T002 — Create hosted Supabase project

[M16 overview](README.md) · Requires [M16-T001](T001-choose-hosting-and-limits.md)

## Files

- `docs/runbooks/production.md`

## Expected result

```text
production project ref
```

## Steps

1. Create separate project through dashboard
2. Record project ref, region and nonsecret URL
3. Store keys in secret manager
4. Configure DB connection least privilege.

## Commands

After approval, verify the project reference and region in the Supabase dashboard against the runbook. Record only nonsecret evidence.

## Checks

- [ ] Ref distinct from local/staging.
- [ ] Secrets absent from Git.

**Next** [M16-T003 — Review and deploy shared migrations](T003-review-and-deploy-shared-migrations.md)
