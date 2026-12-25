# M09 — Ai Research
**Status:** Not started  
**Purpose:** Research explicitly selected repositories with evidence, budget and human review.  
**Prerequisite:** [M08 complete](../M08-inventory-review-export/README.md)

## Ordered tasks

- [ ] [M09-T001 — Choose provider and budget](T001-choose-provider-and-budget.md)
- [ ] [M09-T002 — Define research schema](T002-define-research-schema.md)
- [ ] [M09-T003 — Build explicit selection command](T003-build-explicit-selection-command.md)
- [ ] [M09-T004 — Prepare evidence bundle](T004-prepare-evidence-bundle.md)
- [ ] [M09-T005 — Write prompt and trust rules](T005-write-prompt-and-trust-rules.md)
- [ ] [M09-T006 — Implement provider adapter](T006-implement-provider-adapter.md)
- [ ] [M09-T007 — Persist research results](T007-persist-research-results.md)
- [ ] [M09-T008 — Implement human review and rerun](T008-implement-human-review-and-rerun.md)
- [ ] [M09-T009 — Test cost and failure gates](T009-test-cost-and-failure-gates.md)

## Milestone exit gate
- [ ] Every required task above has a passing acceptance test/evidence.
- [ ] Relevant decisions and contracts have been updated.
- [ ] No secrets, backups, personal notes or unapproved production changes in Git.
- [ ] Run the milestone verification commands and record outcomes.
- [ ] Commit the reviewed milestone work; update the master progress tracker.

## Verification commands
Commands below are examples for the state at the end of this milestone, not prerequisites for its first task.
```bash
npm test -- --run
# Use the mock provider first; a real request needs explicit budget approval.
```

Return to [master progress](../01-PROGRESS.md).
Next: [M10](../M10-editorial-workflow/README.md)
