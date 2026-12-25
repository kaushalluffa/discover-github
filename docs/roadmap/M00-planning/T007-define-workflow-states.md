# M00-T007 — Define workflow states

[M00 overview](README.md) · Requires [M00-T006](T006-specify-card-and-detail-contract.md)

## Files

- `docs/contracts/workflow.md`

## Expected result

```text
ReviewStatus, PublicationStatus, ResearchStatus
```

## Steps

1. Separate review (pending/reviewing/approved/excluded/rejected), research (not_requested/queued/running/succeeded/failed), and publication (draft/ready/published/withdrawn)
2. Define transitions and restore policy.

## Commands

```bash
git status --short --untracked-files=all -- docs/contracts/workflow.md
git diff -- docs/contracts/workflow.md
```

## Checks

- [ ] Transition table denies unapproved publishing and preserves review history.

**Next** [M00-T008 — Decide auth and editorial scope](T008-decide-auth-and-editorial-scope.md)
