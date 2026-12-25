# M10 — Editorial Workflow
**Status:** Not started  
**Purpose:** Prepare optional human-written Markdown articles and approved revisions.  
**Prerequisite:** [M09 complete](../M09-ai-research/README.md)

## Ordered tasks

- [ ] [M10-T001 — Define editorial contract](T001-define-editorial-contract.md)
- [ ] [M10-T002 — Create private draft command](T002-create-private-draft-command.md)
- [ ] [M10-T003 — Add editing and preview](T003-add-editing-and-preview.md)
- [ ] [M10-T004 — Implement claims and link review](T004-implement-claims-and-link-review.md)
- [ ] [M10-T005 — Approve exact article revision](T005-approve-exact-article-revision.md)
- [ ] [M10-T006 — Test editorial lifecycle](T006-test-editorial-lifecycle.md)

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
# After command exists; supply a real local repo ID and draft file:
npm run cli -- article draft --id ID --file draft.md
```

Return to [master progress](../01-PROGRESS.md).
Next: [M11](../M11-selective-publishing/README.md)
