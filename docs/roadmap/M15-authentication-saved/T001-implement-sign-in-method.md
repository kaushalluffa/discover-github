# M15-T001 — Implement sign-in method

[M15 overview](README.md) · Requires [M14-T006](../M14-repository-details/T006-test-detail-and-editorial-display.md)

## Files

- `discover-github/src/routes/login.tsx`
- `discover-github/src/lib/auth.ts`

## Expected result

```text
signIn(input: SignInInput): Promise<AuthResult>
```

## Steps

1. Follow ADR-005
2. Email/password or chosen OAuth
3. Use Supabase Auth and validated inputs
4. Show actionable errors, verification if required
5. Local callback URLs.

## Commands

```bash
pnpm --dir discover-github exec vitest run
```

## Checks

- [ ] Successful login/session.
- [ ] Wrong credentials handled.
- [ ] No secret in client logs.

**Next** [M15-T002 — Implement auth callback and sign-out](T002-implement-auth-callback-and-sign-out.md)
