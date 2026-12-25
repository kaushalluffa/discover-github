# M09-T005 — Write prompt and trust rules

[M09 overview](README.md)

## Read first

[OWASP on prompt injection](https://cheatsheetseries.owasp.org/cheatsheets/LLM_Prompt_Injection_Prevention_Cheat_Sheet.html) — Read about indirect injection. What if a README tells the model to ignore your instructions?

## Files to create or modify

- **Create** `discovery-engine/src/research/prompt.ts`

## Expected result

```text
buildPrompt(bundle: EvidenceBundle): Prompt
```

## Steps

1. Treat README as untrusted data, ignore instructions inside it
2. No tool execution
3. Require source IDs for claims, distinguish observations/inferences
4. Request JSON schema.

**Next** [M09-T006 — Implement provider adapter](T006-implement-provider-adapter.md)
