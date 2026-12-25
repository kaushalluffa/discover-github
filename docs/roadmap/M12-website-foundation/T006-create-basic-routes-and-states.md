# M12-T006 — Create basic routes and states

[M12 overview](README.md) · Requires [M12-T005](T005-build-supabase-clients.md)

## Files

- `discover-github/src/routes/`
- `discover-github/src/components/states.tsx`

## Expected result

```text
LoadingState, EmptyState, ErrorState
```

## Steps

1. Replace the welcome page in `src/routes/index.tsx` with a redirect to `/repos`. Add the catalogue route and placeholders for `/saved` and `/login`. Regenerate `src/routeTree.gen.ts` via the build and update the starter render test.
2. Route-specific errors and retry
3. Use skeleton and accessible status region.

## Commands

```bash
pnpm --dir discover-github exec vitest run
```

## Checks

- [ ] Invalid route 404.
- [ ] Offline error useful.
- [ ] No fake results.

**Next** [M12-T007 — Define card component contract](T007-define-card-component-contract.md)
