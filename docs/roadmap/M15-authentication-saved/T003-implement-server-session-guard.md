# M15-T003 — Implement server session guard

[M15 overview](README.md)

## Read first

[Supabase getUser](https://supabase.com/docs/reference/javascript/auth-getuser) — How can the server verify who made a request before it reads private bookmarks?

## Files to create or modify

- **Create** `discover-github/src/lib/session.ts`

## Expected result

```text
getVerifiedUser(context): Promise<User | null>
```

## Steps

1. Validate via supported Supabase server auth method (getUser/getClaims per docs), not trust unverified cookie session
2. Request-scoped client
3. Unauth saved route redirects login.

**Next** [M15-T005 — Implement save/unsave data calls](T005-implement-save-unsave-data-calls.md)
