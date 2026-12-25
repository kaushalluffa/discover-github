# M15-T007 — Build saved page

[M15 overview](README.md)

## Read first

[TanStack authenticated routes](https://tanstack.com/router/latest/docs/framework/react/guide/authenticated-routes) — How can a signed-out visitor return to their saved list after signing in?

## Files to create or modify

- **Modify** `discover-github/src/routes/saved.tsx`

## Expected result

```text
loadSaved(query: SavedQuery): Promise<SavedPage>
```

## Steps

1. Protected route
2. Join saved rows to visible published records under RLS
3. Paginate if needed
4. Show empty state and unavailable policy
5. Unsave supported.

**Next** [Final cleanup](../08-FINAL-CLEANUP.md)
