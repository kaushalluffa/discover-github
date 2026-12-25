# M02 — Monorepo Foundation
**Status:** Not started  
**Purpose:** Create reproducible Node workspace, shared contracts, scripts and checks.  
**Prerequisite:** [M01 complete](../M01-environment-setup/README.md)

## Ordered tasks

- [ ] [M02-T001 — Initialize Git project](T001-initialize-git-project.md)
- [ ] [M02-T002 — Initialize npm workspaces](T002-initialize-npm-workspaces.md)
- [ ] [M02-T003 — Configure TypeScript](T003-configure-typescript.md)
- [ ] [M02-T004 — Set workspace exports](T004-set-workspace-exports.md)
- [ ] [M02-T005 — Add lint and format tooling](T005-add-lint-and-format-tooling.md)
- [ ] [M02-T006 — Add test runner](T006-add-test-runner.md)
- [ ] [M02-T007 — Define environment validation](T007-define-environment-validation.md)
- [ ] [M02-T008 — Create CLI entrypoint](T008-create-cli-entrypoint.md)
- [ ] [M02-T009 — Add root scripts and CI checks](T009-add-root-scripts-and-ci-checks.md)
- [ ] [M02-T010 — Establish first commit](T010-establish-first-commit.md)

## Milestone exit gate
- [ ] Every required task above has a passing acceptance test/evidence.
- [ ] Relevant decisions and contracts have been updated.
- [ ] No secrets, backups, personal notes or unapproved production changes in Git.
- [ ] Run the milestone verification commands and record outcomes.
- [ ] Commit the reviewed milestone work; update the master progress tracker.

## Verification commands
Commands below are examples for the state at the end of this milestone, not prerequisites for its first task.
```bash
npm install
# After the scripts in this milestone are defined:
npm run typecheck
npm run lint
npm test
```

Return to [master progress](../01-PROGRESS.md).
Next: [M03](../M03-local-supabase/README.md)
