# M00 — Planning
**Status:** Not started  
**Purpose:** Confirm scope and establish decision log before implementation.  
**Prerequisite:** None

## Ordered tasks

- [ ] [M00-T001 — Define MVP boundaries](T001-define-mvp-boundaries.md)
- [ ] [M00-T002 — Clarify publication authority](T002-clarify-publication-authority.md)
- [ ] [M00-T003 — Choose language and runtime](T003-choose-language-and-runtime.md)
- [ ] [M00-T004 — Compare website frameworks](T004-compare-website-frameworks.md)
- [ ] [M00-T005 — Define discovery scope and budget](T005-define-discovery-scope-and-budget.md)
- [ ] [M00-T006 — Specify card and detail contract](T006-specify-card-and-detail-contract.md)
- [ ] [M00-T007 — Define workflow states](T007-define-workflow-states.md)
- [ ] [M00-T008 — Decide auth and editorial scope](T008-decide-auth-and-editorial-scope.md)
- [ ] [M00-T009 — Approve blueprint and freeze MVP](T009-approve-blueprint-and-freeze-mvp.md)

## Milestone exit gate
- [ ] Every required task above has a passing acceptance test/evidence.
- [ ] Relevant decisions and contracts have been updated.
- [ ] No secrets, backups, personal notes or unapproved production changes in Git.
- [ ] Run the milestone verification commands and record outcomes.
- [ ] Commit the reviewed milestone work; update the master progress tracker.

## Verification commands
Commands below are examples for the state at the end of this milestone, not prerequisites for its first task.
```bash
git diff -- docs/decisions docs/contracts  # once the repository exists
```

Return to [master progress](../01-PROGRESS.md).
Next: [M01](../M01-environment-setup/README.md)
