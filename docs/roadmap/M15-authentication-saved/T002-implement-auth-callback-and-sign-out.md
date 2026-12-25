# M15-T002 — Implement auth callback and sign-out

[M15 overview](README.md)

## Read first

[Supabase PKCE flow](https://supabase.com/docs/guides/auth/sessions/pkce-flow) — Trace how a callback code becomes a session. What happens if the same code arrives twice?

## Files to create or modify

- **Create** `discover-github/src/routes/auth/callback.tsx`
- **Modify** `discover-github/src/lib/auth.ts`

## Expected result

```text
handleCallback(request): Promise<Response>
```

## Steps

1. For PKCE/OAuth exchange code and set cookies
2. Strict allowed same-origin relative returnTo
3. SignOut clears session
4. If email/password no callback needed document alternate.

**Next** [M15-T003 — Implement server session guard](T003-implement-server-session-guard.md)
