# M14-T006 — Test detail and editorial display

[M14 overview](README.md) · Requires [M14-T005](T005-add-navigation-and-sharing-metadata.md)

## Files

- `discover-github/e2e/details.spec.ts`

## Expected result

```text
detail suite
```

## Steps

1. Test article absent/present, withdrawn, malformed slug, rename, long content, hostile Markdown and mobile view.

## Commands

```bash
pnpm --dir discover-github exec playwright test e2e/details.spec.ts
```

## Checks

- [ ] Public pages succeed, hidden 404, script inert.
- [ ] No direct GitHub requests.

**Next** [M15-T001 — Implement sign-in method](../M15-authentication-saved/T001-implement-sign-in-method.md)
