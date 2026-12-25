# M15-T002 — Implement auth callback and sign-out

[M15 overview](README.md) · Requires [M15-T001](T001-implement-sign-in-method.md)

## Files

- `discover-github/src/routes/auth/callback.tsx`
- `discover-github/src/lib/auth.ts`

## Expected result

```text
handleCallback(request): Promise<Response>
```

## Steps

1. For PKCE/OAuth exchange code and set cookies
2. Strict allowed same-origin relative returnTo
3. SignOut clears session
4. If email/password no callback needed document alternate.

## Commands

```bash
pnpm --dir discover-github exec vitest run
```

## Checks

- [ ] External redirect denied.
- [ ] Logout removes private view.
- [ ] Callback replay fails safely.

**Next** [M15-T003 — Implement server session guard](T003-implement-server-session-guard.md)
