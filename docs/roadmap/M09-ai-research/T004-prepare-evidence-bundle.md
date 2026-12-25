# M09-T004 — Prepare evidence bundle

[M09 overview](README.md)

## Read first

[GitHub’s README endpoint](https://docs.github.com/en/rest/repos/contents#get-a-repository-readme) — Which fields let a reviewer trace a claim to the exact README version?

## Files to create or modify

- **Create** `discovery-engine/src/research/evidence.ts`

## Expected result

```text
buildEvidence(id: GithubId): Promise<EvidenceBundle>
```

## Steps

1. Collect current stored detail, README bounded text, source URL/SHA and optional docs
2. Cap chars/token estimate
3. Omit private notes and secrets
4. Mark truncation.

**Next** [M09-T005 — Write prompt and trust rules](T005-write-prompt-and-trust-rules.md)
