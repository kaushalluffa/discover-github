# M15-T005 — Implement save/unsave data calls

[M15 overview](README.md) · Requires [M15-T004](T004-verify-saved-table-policies.md)

## Files

- `discover-github/src/lib/saved.ts`

## Expected result

```text
setSaved(repoId: GithubId, saved: boolean): Promise<void>
```

## Steps

1. Use verified user context and public authenticated client
2. Insert idempotently or delete own row
3. Don't trust user ID from form
4. Handle unique conflict.

## Commands

```bash
pnpm --dir discover-github exec vitest run
```

## Checks

- [ ] Repeat save produces one row.
- [ ] Unsave idempotent.
- [ ] Unauthorized denied.

**Next** [M15-T006 — Add save buttons and state](T006-add-save-buttons-and-state.md)
