# M15-T008 — Test account isolation E2E

[M15 overview](README.md) · Requires [M15-T007](T007-build-saved-page.md)

## Files

- `discover-github/e2e/auth-saved.spec.ts`

## Expected result

```text
two-user browser suite
```

## Steps

1. Independent browser contexts sign in, save same/different repos, verify isolation, refresh/session expiry, logout, direct unauthorized API tests
2. Local email fixtures.

## Commands

```bash
pnpm --dir discover-github exec playwright test e2e/auth-saved.spec.ts
```

## Checks

- [ ] Both signed-out browsing and private isolation pass.
- [ ] All tests use local stack.

**Next** [M16-T001 — Choose hosting and limits](../M16-production-operations/T001-choose-hosting-and-limits.md)
