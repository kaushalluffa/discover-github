# M12-T003 — Build shared responsive layout

[M12 overview](README.md) · Requires [M12-T002](T002-configure-tailwind-and-shadcn.md)

## Files

- `discover-github/src/components/layout.tsx`
- `discover-github/src/routes/__root.tsx`

## Expected result

```text
AppLayout({ children })
```

## Steps

1. Replace starter metadata and wrap the root document content in an accessible catalogue/saved layout. Keep the head, stylesheet link and hydration scripts.
2. Navigation accessible with keyboard
3. No theme toggle.

## Commands

```bash
pnpm --dir discover-github exec vitest run
```

## Checks

- [ ] 320/768/1440 widths no overflow.
- [ ] Tab order logical.

**Next** [M12-T004 — Define web environment validation](T004-define-web-environment-validation.md)
