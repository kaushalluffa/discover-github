# M00-T002 — Clarify publication authority

[M00 overview](README.md) · Requires [M00-T001](T001-define-mvp-boundaries.md)

## Files

- `docs/decisions/ADR-001-publishing.md`

## Expected result

```text
PublisherRole = owner or moderator
```

## Steps

1. Record the earlier ambiguous public selection: choose owner-only publishing or moderated authenticated submissions
2. Never equate anonymous reads with writes
3. Define approval and moderation rules if community is chosen.

## Commands

```bash
git status --short --untracked-files=all -- docs/decisions/ADR-001-publishing.md
git diff -- docs/decisions/ADR-001-publishing.md
```

## Checks

- [ ] Signed decision states who submits, approves, writes and withdraws.
- [ ] Anonymous writes denied.

**Next** [M00-T003 — Pin Node and pnpm for TypeScript](T003-choose-language-and-runtime.md)
