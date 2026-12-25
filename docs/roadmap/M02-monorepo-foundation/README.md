# M02 — Repository and CLI Foundation
**Status:** Not started  
**Purpose:** Build the CLI around discovery-engine/cli.ts and verify both packages independently.

**Prerequisite:** [M01 complete](../M01-environment-setup/README.md)

## Ordered tasks

- [ ] [M02-T001 — Check the existing repository and ignore rules](T001-initialize-git-project.md)
- [ ] [M02-T002 — Initialize the discovery engine package](T002-initialize-npm-workspaces.md)
- [ ] [M02-T003 — Configure TypeScript](T003-configure-typescript.md)
- [ ] [M02-T004 — Define engine module boundaries](T004-set-workspace-exports.md)
- [ ] [M02-T005 — Add lint and format tooling](T005-add-lint-and-format-tooling.md)
- [ ] [M02-T006 — Add test runner](T006-add-test-runner.md)
- [ ] [M02-T007 — Define environment validation](T007-define-environment-validation.md)
- [ ] [M02-T008 — Implement the existing CLI entrypoint](T008-create-cli-entrypoint.md)
- [ ] [M02-T009 — Run package checks in CI](T009-add-root-scripts-and-ci-checks.md)
- [ ] [M02-T010 — Verify the foundation](T010-establish-first-commit.md)

## Verification commands

```bash
pnpm --dir discovery-engine install --frozen-lockfile
pnpm --dir discovery-engine run typecheck
pnpm --dir discovery-engine run lint
pnpm --dir discovery-engine run format:check
pnpm --dir discovery-engine run test
pnpm --dir discovery-engine run cli --help
pnpm --dir discover-github install --frozen-lockfile
pnpm --dir discover-github run lint
pnpm --dir discover-github run build
```

Return to [master progress](../01-PROGRESS.md).
Next: [M03](../M03-local-supabase/README.md)
