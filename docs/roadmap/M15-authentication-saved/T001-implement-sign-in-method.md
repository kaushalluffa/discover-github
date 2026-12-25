# M15-T001 — Implement sign-in method

[M15 overview](README.md)

## Read first

[Supabase Auth](https://supabase.com/docs/guides/auth) — Compare the sign-in methods. What must a visitor do before they can save a repo?

## Files to create or modify

- **Modify** `discover-github/src/routes/login.tsx`
- **Create** `discover-github/src/lib/auth.ts`

## Expected result

```text
signIn(input: SignInInput): Promise<AuthResult>
```

## Steps

1. Choose email or OAuth when you add sign-in.
2. Email/password or chosen OAuth
3. Use Supabase Auth and validated inputs
4. Show actionable errors, verification if required
5. Local callback URLs.

**Next** [M15-T002 — Implement auth callback and sign-out](T002-implement-auth-callback-and-sign-out.md)
