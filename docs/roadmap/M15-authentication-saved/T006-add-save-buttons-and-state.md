# M15-T006 — Add save buttons and state

[M15 overview](README.md) · Requires [M15-T005](T005-implement-save-unsave-data-calls.md)

## Files

- `discover-github/src/components/save-button.tsx`

## Expected result

```text
SaveButton({ repoId, initialSaved })
```

## Steps

1. Signed-out click prompts login with safe return
2. Batch-fetch saved IDs for visible cards
3. Disable while pending
4. Optimistic update with rollback
5. Accessible aria-pressed.

## Commands

```bash
pnpm --dir discover-github exec vitest run
```

## Checks

- [ ] No card N+1.
- [ ] Errors restore prior UI.
- [ ] Double clicks safe.

**Next** [M15-T007 — Build saved page](T007-build-saved-page.md)
