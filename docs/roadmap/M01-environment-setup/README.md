# M01 — Environment Setup
**Status:** Not started  
**Purpose:** Verify Mac tooling and credentials without writing application code.  
**Prerequisite:** [M00 complete](../M00-planning/README.md)

## Ordered tasks

- [ ] [M01-T001 — Audit macOS and disk](T001-audit-macos-and-disk.md)
- [ ] [M01-T002 — Verify Node and npm](T002-verify-node-and-npm.md)
- [ ] [M01-T003 — Verify Git identity](T003-verify-git-identity.md)
- [ ] [M01-T004 — Verify Docker daemon](T004-verify-docker-daemon.md)
- [ ] [M01-T005 — Verify Supabase CLI version](T005-verify-supabase-cli-version.md)
- [ ] [M01-T006 — Configure editor and terminal](T006-configure-editor-and-terminal.md)
- [ ] [M01-T007 — Create scoped GitHub token](T007-create-scoped-github-token.md)
- [ ] [M01-T008 — Document environment gate](T008-document-environment-gate.md)

## Milestone exit gate
- [ ] Every required task above has a passing acceptance test/evidence.
- [ ] Relevant decisions and contracts have been updated.
- [ ] No secrets, backups, personal notes or unapproved production changes in Git.
- [ ] Run the milestone verification commands and record outcomes.
- [ ] Commit the reviewed milestone work; update the master progress tracker.

## Verification commands
Commands below are examples for the state at the end of this milestone, not prerequisites for its first task.
```bash
node -v
npm -v
git --version
docker info
```

Return to [master progress](../01-PROGRESS.md).
Next: [M02](../M02-monorepo-foundation/README.md)
