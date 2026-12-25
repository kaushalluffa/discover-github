# M15-T007 — Build saved page

[M15 overview](README.md) · Requires [M15-T006](T006-add-save-buttons-and-state.md)

## Files

- `discover-github/src/routes/saved.tsx`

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

## Commands

```bash
pnpm --dir discover-github exec vitest run
```

## Checks

- [ ] User's own list only.
- [ ] Withdrawn not exposed.
- [ ] Page mobile responsive.

**Next** [M15-T008 — Test account isolation E2E](T008-test-account-isolation-e2e.md)
