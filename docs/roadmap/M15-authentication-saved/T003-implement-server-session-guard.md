# M15-T003 — Implement server session guard

[M15 overview](README.md) · Requires [M15-T002](T002-implement-auth-callback-and-sign-out.md)

## Files

- `discover-github/src/lib/session.ts`

## Expected result

```text
getVerifiedUser(context): Promise<User | null>
```

## Steps

1. Validate via supported Supabase server auth method (getUser/getClaims per docs), not trust unverified cookie session
2. Request-scoped client
3. Unauth saved route redirects login.

## Commands

```bash
pnpm --dir discover-github exec vitest run
```

## Checks

- [ ] Expired/forged session denied.
- [ ] Public route stays accessible.

**Next** [M15-T004 — Verify saved table policies](T004-verify-saved-table-policies.md)
