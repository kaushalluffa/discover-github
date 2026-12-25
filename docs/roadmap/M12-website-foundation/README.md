# M12 — Website Foundation
**Status:** Not started  
**Purpose:** Extend the TanStack Start app in `discover-github/` with a responsive dark-only interface and public Supabase access.\
**Prerequisite:** [M11 complete](../M11-selective-publishing/README.md)

## Ordered tasks

- [ ] [M12-T001 — Verify the existing TanStack Start app](T001-scaffold-chosen-web-framework.md)
- [ ] [M12-T002 — Extend Tailwind and shadcn](T002-configure-tailwind-and-shadcn.md)
- [ ] [M12-T003 — Build shared responsive layout](T003-build-shared-responsive-layout.md)
- [ ] [M12-T004 — Define web environment validation](T004-define-web-environment-validation.md)
- [ ] [M12-T005 — Build Supabase clients](T005-build-supabase-clients.md)
- [ ] [M12-T006 — Create basic routes and states](T006-create-basic-routes-and-states.md)
- [ ] [M12-T007 — Define card component contract](T007-define-card-component-contract.md)
- [ ] [M12-T008 — Test framework build and responsive shell](T008-test-framework-build-and-responsive-shell.md)

## Common issues

- Inspect URL state, network response and RLS using the current user role; reproduce at a narrow viewport if layout-related. Never use a service-role key to bypass UI access issues.

## Verification commands

```bash
pnpm --dir discover-github install --frozen-lockfile
pnpm --dir discover-github run lint
pnpm --dir discover-github exec tsc --noEmit
pnpm --dir discover-github exec vitest run
pnpm --dir discover-github run build
pnpm --dir discover-github exec playwright test
```

Return to [master progress](../01-PROGRESS.md).
Next: [M13](../M13-public-catalogue/README.md)
