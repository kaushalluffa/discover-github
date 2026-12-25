# M12-T006 — Create basic routes and states

[M12 overview](README.md)

## Read first

[TanStack file routes](https://tanstack.com/router/latest/docs/framework/react/routing/file-based-routing) — Map each planned URL to a route file. What does an index route show?

## Files to create or modify

- **Modify** `discover-github/src/routes/index.tsx`
- **Create** `discover-github/src/routes/repos/index.tsx`
- **Create** `discover-github/src/routes/saved.tsx`
- **Create** `discover-github/src/routes/login.tsx`
- **Create** `discover-github/src/components/states.tsx`
- **Generate** `discover-github/src/routeTree.gen.ts`

## Expected result

```text
LoadingState, EmptyState, ErrorState
```

## Steps

1. Replace the welcome page in `src/routes/index.tsx` with a redirect to `/repos`. Add the catalogue route and placeholders for `/saved` and `/login`. Regenerate `src/routeTree.gen.ts` via the build.
2. Route-specific errors and retry
3. Use skeleton and accessible status region.

**Next** [M12-T007 — Define card component contract](T007-define-card-component-contract.md)
