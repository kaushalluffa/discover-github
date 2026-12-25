# M09-T004 — Prepare evidence bundle

[M09 overview](README.md) · Requires [M09-T003](T003-build-explicit-selection-command.md)

## Files

- `discovery-engine/src/research/evidence.ts`

## Expected result

```text
buildEvidence(id: GithubId): Promise<EvidenceBundle>
```

## Steps

1. Collect current stored detail, README bounded text, source URL/SHA and optional docs
2. Cap chars/token estimate
3. Omit private notes and secrets
4. Mark truncation.

## Commands

```bash
pnpm --dir discovery-engine run test
```

## Checks

- [ ] Huge README clipped.
- [ ] Missing README produces uncertainty.
- [ ] Evidence IDs stable.

**Next** [M09-T005 — Write prompt and trust rules](T005-write-prompt-and-trust-rules.md)
