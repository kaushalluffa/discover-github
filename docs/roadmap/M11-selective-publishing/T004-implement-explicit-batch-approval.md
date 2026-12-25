# M11-T004 — Implement explicit batch approval

[M11 overview](README.md) · Requires [M11-T003](T003-build-preview-and-dry-run.md)

## Files

- `discovery-engine/src/database/approvals.ts`

## Expected result

```text
approveManifest(manifest: PublishManifest): Promise<string>
```

## Steps

1. Save frozen approved manifest and content hash
2. Require review actor and target
3. Verify live record still approved at apply time
4. Refuse edits since approval.

## Commands

```bash
pnpm --dir discovery-engine run test
```

## Checks

- [ ] Tampering or changed review rejected.
- [ ] Repeat approved hash deterministic.

**Next** [M11-T005 — Provision isolated publish target](T005-provision-isolated-publish-target.md)
