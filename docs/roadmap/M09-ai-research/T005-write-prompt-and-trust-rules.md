# M09-T005 — Write prompt and trust rules

[M09 overview](README.md) · Requires [M09-T004](T004-prepare-evidence-bundle.md)

## Files

- `discovery-engine/src/research/prompt.ts`

## Expected result

```text
buildPrompt(bundle: EvidenceBundle): Prompt
```

## Steps

1. Treat README as untrusted data, ignore instructions inside it
2. No tool execution
3. Require source IDs for claims, distinguish observations/inferences
4. Request JSON schema.

## Commands

```bash
pnpm --dir discovery-engine run test
```

## Checks

- [ ] Fixture malicious README cannot change system instruction.
- [ ] Prompt contains no secrets.

**Next** [M09-T006 — Implement provider adapter](T006-implement-provider-adapter.md)
