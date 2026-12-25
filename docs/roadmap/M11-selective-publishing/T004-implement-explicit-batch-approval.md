# M11-T004 — Implement explicit batch approval

[M11 overview](README.md)

## Read first

[OWASP on transaction approval](https://cheatsheetseries.owasp.org/cheatsheets/Transaction_Authorization_Cheat_Sheet.html) — What should invalidate an approval if the target or selected repos change?

## Files to create or modify

- **Create** `discovery-engine/src/database/approvals.ts`

## Expected result

```text
approveManifest(manifest: PublishManifest): Promise<string>
```

## Steps

1. Save frozen approved manifest and content hash
2. Require review actor and target
3. Verify live record still approved at apply time
4. Refuse edits since approval.

**Next** [M11-T005 — Provision isolated publish target](T005-provision-isolated-publish-target.md)
