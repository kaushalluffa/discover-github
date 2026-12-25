# M00-T008 — Decide auth and editorial scope

[M00 overview](README.md) · Requires [M00-T007](T007-define-workflow-states.md)

## Files

- `docs/decisions/ADR-005-auth-editorial.md`

## Expected result

```text
AuthMethod / ArticleFormat
```

## Steps

1. Choose email/password or OAuth
2. Decide Markdown article format, consent for AI provider, when published metadata refreshes
3. Articles remain optional
4. Record production hosting shortlist.

## Commands

```bash
git status --short --untracked-files=all -- docs/decisions/ADR-005-auth-editorial.md
git diff -- docs/decisions/ADR-005-auth-editorial.md
```

## Checks

- [ ] Sign-in and saved lists are MVP.
- [ ] Optional article and human approval documented.

**Next** [M00-T009 — Approve blueprint and freeze MVP](T009-approve-blueprint-and-freeze-mvp.md)
