# M12-T002 — Extend Tailwind and shadcn

[M12 overview](README.md) · Requires [M12-T001](T001-scaffold-chosen-web-framework.md)

## Files

- `discover-github/src/styles.css`
- `discover-github/components.json` and `discover-github/src/lib/utils.ts`
- `discover-github/src/components/ui/`
- `discover-github/src/routes/__root.tsx`

## Expected result

```text
UI component system
```

## Steps

1. Inspect the existing Tailwind Vite plugin, styles, zinc tokens and shadcn aliases. Preserve `#/lib/utils` and `#/components/ui`.
2. Add only missing components using a reviewed shadcn release. Review generated files and lockfile changes.
3. Apply the dark theme in the root HTML before first paint and remove starter-specific styling when its markup is replaced.
4. Verify keyboard focus, contrast and dark styles after hydration.

## Commands

```bash
# Set SHADCN_VERSION to a reviewed version. Omit components already present.
(cd discover-github && pnpm dlx "shadcn@${SHADCN_VERSION:?}" add card button input select badge skeleton)
pnpm --dir discover-github run build
```

## Checks

- [ ] Card renders with accessible contrast.
- [ ] No light theme flash.

**Next** [M12-T003 — Build shared responsive layout](T003-build-shared-responsive-layout.md)
