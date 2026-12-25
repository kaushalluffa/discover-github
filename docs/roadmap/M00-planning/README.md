# M00 — Planning
**Status:** Not started  
**Purpose:** Confirm scope and establish decision log before implementation.  
**Prerequisite:** None

## Ordered tasks

- [ ] [M00-T001 — Define MVP boundaries](T001-define-mvp-boundaries.md)
- [ ] [M00-T002 — Clarify publication authority](T002-clarify-publication-authority.md)
- [ ] [M00-T003 — Pin Node and pnpm for TypeScript](T003-choose-language-and-runtime.md)
- [ ] [M00-T004 — Document the TanStack Start architecture](T004-compare-website-frameworks.md)
- [ ] [M00-T005 — Define discovery scope and budget](T005-define-discovery-scope-and-budget.md)
- [ ] [M00-T006 — Specify card and detail contract](T006-specify-card-and-detail-contract.md)
- [ ] [M00-T007 — Define workflow states](T007-define-workflow-states.md)
- [ ] [M00-T008 — Decide auth and editorial scope](T008-decide-auth-and-editorial-scope.md)
- [ ] [M00-T009 — Approve blueprint and freeze MVP](T009-approve-blueprint-and-freeze-mvp.md)

## Common issues

- If a decision is disputed or evidence is missing, mark it OPEN in the decision log; do not silently make it a requirement. Defer implementation until the blocker is resolved.

## Verification commands

```bash
git status --short --untracked-files=all -- docs/product-scope.md docs/decisions docs/contracts
git diff -- docs/product-scope.md docs/decisions docs/contracts
```

Return to [master progress](../01-PROGRESS.md).
Next: [M01](../M01-environment-setup/README.md)
