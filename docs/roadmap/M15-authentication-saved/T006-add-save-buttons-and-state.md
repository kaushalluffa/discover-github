# M15-T006 — Add save buttons and state

[M15 overview](README.md)

## Read first

[React useOptimistic](https://react.dev/reference/react/useOptimistic) — What should the button show while saving and after a failed request?

## Files to create or modify

- **Create** `discover-github/src/components/save-button.tsx`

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

**Next** [M15-T007 — Build saved page](T007-build-saved-page.md)
