# M16-T006 — Establish production publisher role

[M16 overview](README.md) · Requires [M16-T005](T005-deploy-website.md)

## Files

- `supabase/migrations/<timestamp>_publisher_grants.sql`
- `docs/runbooks/publishing.md`

## Expected result

```text
least privilege publisher
```

## Steps

1. Grant only required public tables/receipt functions to publisher role or restricted RPC
2. No auth/saves write grants
3. Use server-only direct credential
4. Test permission failure.

## Commands

On an isolated target with synthetic data, exercise the approved publication transaction with the restricted role. Verify denied writes to auth and saves and denied anonymous publishing. Check production permissions without modifying real users.

## Checks

- [ ] Publisher cannot mutate auth or saves.
- [ ] Public anon cannot publish.
- [ ] Rotate secret plan.

**Next** [M16-T007 — Execute first selective publication](T007-execute-first-selective-publication.md)
