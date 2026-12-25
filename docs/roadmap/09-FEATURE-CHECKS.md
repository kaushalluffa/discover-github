# Final checks by feature

Use this list when you are ready to ship. [Cleanup guide](08-FINAL-CLEANUP.md) · [Roadmap](00-START-HERE.md)

The numbers match the original tasks. Skip anything you did not build.

<details>
<summary>M02 Build the CLI</summary>

### [M02-T001 — Check the existing repository and ignore rules](M02-monorepo-foundation/T001-initialize-git-project.md)

- [ ] The root resolves to git-trend and the README links to the roadmap.
- [ ] The ignore check prints all three samples and both lockfiles can be tracked.

### [M02-T002 — Check the discovery engine package](M02-monorepo-foundation/T002-initialize-npm-workspaces.md)

- [ ] Both frozen installs succeed.
- [ ] The web manifest and lockfile remain unchanged and no root lockfile appears.

### [M02-T003 — Configure TypeScript](M02-monorepo-foundation/T003-configure-typescript.md)

- Add a typecheck script running tsc. Verify a temporary type error, then remove the fixture.
- [ ] The incompatible assignment fails typecheck.
- [ ] The clean engine passes without changing web aliases.

### [M02-T004 — Define engine module boundaries](M02-monorepo-foundation/T004-set-workspace-exports.md)

- [ ] Private code stays in the engine.
- [ ] Neither package imports its sibling’s implementation.

### M02-T005 — Add lint and format tooling

[Biome setup](https://biomejs.dev/guides/getting-started/) — Which command reports formatting issues without changing your files?

**Files**

- **Create** `discovery-engine/biome.json`

**Goal**

Use Biome for package-local lint and format checks.

**Steps**

1. Review discover-github/biome.json and select rules compatible with Node.
2. Configure engine lint and format:check scripts to check authored files without writing changes. Exclude generated output.
3. Add a deliberate lint violation, verify the failure and remove it.

**Commands**

```bash
pnpm --dir discovery-engine add -D @biomejs/biome
pnpm --dir discovery-engine run lint
pnpm --dir discovery-engine run format:check
pnpm --dir discover-github run lint
```

**Checks**

- [ ] The deliberate violation fails lint.
- [ ] Both packages pass lint independently.

**Troubleshooting**

Inspect Biome include rules if generated files appear.

### M02-T006 — Add test runner

[Vitest first test](https://vitest.dev/guide/) — Compare running tests once with watching for file changes.

**Files**

- **Create** `discovery-engine/vitest.config.ts`
- **Create** `discovery-engine/test/smoke.test.ts`

**Goal**

The engine test script runs Vitest once. test:watch starts watch mode.

**Steps**

1. Install Vitest and configure Node tests under test/.
2. Add a smoke assertion, check an intentional failure and restore the passing fixture.
3. Keep the default unit suite independent of the network, database and production credentials.

**Commands**

```bash
pnpm --dir discovery-engine add -D vitest
pnpm --dir discovery-engine run test
```

**Checks**

- [ ] The passing smoke test exits zero.
- [ ] A failing fixture exits nonzero.

**Troubleshooting**

Check test discovery from the engine directory.

### [M02-T007 — Define environment validation](M02-monorepo-foundation/T007-define-environment-validation.md)

- **Create** `discovery-engine/test/config.test.ts`
- Test redaction and missing configuration with synthetic inputs.
- [ ] Missing variables are reported by name without values.
- [ ] Help requires no credentials and local commands never require production access.

### [M02-T008 — Implement the existing CLI entrypoint](M02-monorepo-foundation/T008-create-cli-entrypoint.md)

- **Create** `discovery-engine/test/cli.test.ts`
- Test help and invalid arguments without credentials.
- [ ] Help exits zero without configuration.
- [ ] Unknown commands exit nonzero and report usage.

### M02-T009 — Run package checks in CI

[GitHub Actions for Node.js](https://docs.github.com/en/actions/use-cases-and-examples/building-and-testing/building-and-testing-nodejs) — Which local checks should run for each package on a pull request?

**Files**

- **Create** `.github/workflows/check.yml`

**Goal**

Verify both packages from a clean checkout.

**Steps**

1. Use pinned Node and pnpm versions. Run each package in a separate CI job with its own lockfile cache.
2. Exclude live credentials, publishing and deployment from these jobs.
3. Include web checks once the website test setup is ready.

**Commands**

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

**Checks**

- [ ] Both installs and all checks pass.
- [ ] A failure in either job fails the overall check.

**Troubleshooting**

Reproduce a failing job with its pinned versions and frozen lockfile.

### M02-T010 — Verify the foundation

[Git diff](https://git-scm.com/docs/git-diff) — Compare staged changes with the files still in your working directory.

**Files**

- **Modify** `README.md`
- **Modify** `docs/contracts/module-boundaries.md`

**Goal**

A fresh checkout can reproduce the M02 checks.

**Steps**

1. Document installation, CLI help, web development commands and roadmap navigation.
2. Repeat the milestone checks from a clean checkout and review the scoped foundation diff.
3. Record the results and include only reviewed changes in the foundation commit.

**Commands**

```bash
git diff --check
git status --short
git diff --cached --stat
```

**Checks**

- [ ] Both packages install independently and CLI help runs.
- [ ] No private data, generated output or unrelated files are included.

**Troubleshooting**

Check for missing source files or dependencies resolved outside a package.

</details>

<details>
<summary>M03 Start local Supabase</summary>

- [ ] Before a reset, save a backup outside Git and keep the local database URL private. Include local tables, shared tables and the discovery cursor in the backup.
- [ ] Confirm a hosted URL is rejected by the local client. Keep private tables out of the public API.

### M03-T004 — Verify local Auth

[Testing email with Mailpit](https://supabase.com/docs/guides/auth/passwords#local-development-with-mailpit) — Where can you open a local signup email without sending a real message?

**Files**

- **Modify** `docs/local-setup.md`

**Goal**

```text
local test identity
```

**Steps**

1. Use Studio/Auth or local test signup
2. Inspect mail catcher
3. Keep test user separate from real user accounts
4. Document expected URLs.

**Commands**

```bash
./discovery-engine/node_modules/.bin/supabase status
# Check command flags against the pinned version:
./discovery-engine/node_modules/.bin/supabase --help
```

**Checks**

- [ ] Test sign-up/sign-in verified locally.
- [ ] No production credentials.

### M03-T005 — Create migration smoke test

[Supabase migration walkthrough](https://supabase.com/docs/guides/local-development/database-migrations) — Follow one table from a new migration file to a running local database.

**Files**

- **Generate, then edit** `supabase/migrations/<timestamp>_smoke.sql`

**Goal**

```text
migration proof
```

**Steps**

1. ./discovery-engine/node_modules/.bin/supabase migration new smoke
2. Create a tiny disposable schema/table
3. Apply local migrations using CLI help verified for pinned major
4. Query the table.

**Commands**

```bash
./discovery-engine/node_modules/.bin/supabase migration new smoke
./discovery-engine/node_modules/.bin/supabase db push --help
# Apply only to local target as documented by pinned CLI.
```

**Checks**

- [ ] Table appears.
- [ ] Migration history recorded.

### M03-T008 — Prove restore and guarded reset

[Restoring a PostgreSQL archive](https://www.postgresql.org/docs/current/app-pgrestore.html) — How can you inspect the archive before restoring it into a disposable database?

**Files**

- **Create** `scripts/restore-local.sh`
- **Create or update** `docs/runbooks/local-recovery.md`

**Goal**

```text
restoreLocal(archive,target)
```

**Steps**

1. Restore test backup into disposable local DB
2. Compare counts and sample rows
3. Document ./discovery-engine/node_modules/.bin/supabase db reset destroys data
4. Perform only on disposable stack before real inventory.

**Commands**

```bash
./discovery-engine/node_modules/.bin/supabase status
# Check command flags against the pinned version:
./discovery-engine/node_modules/.bin/supabase --help
```

**Checks**

- [ ] Restored sample matches.
- [ ] Remote target check refuses.
- [ ] No valuable data reset.

### M03-T009 — Verify stop/start persistence

[Stopping Supabase locally](https://supabase.com/docs/reference/cli/introduction#supabase-stop) — Which stop option would discard the test data you want to keep?

**Files**

- **Modify** `docs/local-setup.md`

**Goal**

```text
local service runbook
```

**Steps**

1. Insert test row, ./discovery-engine/node_modules/.bin/supabase stop then start (no destructive flags)
2. Confirm row
3. Record recovery and troubleshooting steps.

**Commands**

```bash
./discovery-engine/node_modules/.bin/supabase stop
./discovery-engine/node_modules/.bin/supabase start
./discovery-engine/node_modules/.bin/supabase status
```

**Checks**

- [ ] Row survives.
- [ ] Restore instructions checked.

</details>

<details>
<summary>M04 Store repositories</summary>

### [M04-T001 — Design canonical repository identity](M04-database-design/T001-design-canonical-repository-identity.md)

- [ ] Renamed repo retains same ID.
- [ ] Zero and null distinct.
- [ ] Unsafe numeric ID rejected.

### [M04-T002 — Create private inventory table](M04-database-design/T002-create-private-inventory-table.md)

- Test inserts (ID 101, stars null), (ID 102, stars 0), duplicate 101 and stars -1; only the first two should persist.
- [ ] Duplicate ID rejected.
- [ ] Nullable stars distinct from 0.
- [ ] Negative count rejected.

### [M04-T003 — Create discovery state tables](M04-database-design/T003-create-discovery-state-tables.md)

- [ ] Two jobs cannot claim same stream.
- [ ] Checkpoint and failures queryable.

### [M04-T004 — Create review and notes tables](M04-database-design/T004-create-review-and-notes-tables.md)

- [ ] Excluded status persists on metadata upsert.
- [ ] Orphan note rejected.

### [M04-T005 — Create research and enrichment tables](M04-database-design/T005-create-research-and-enrichment-tables.md)

- [ ] Two inputs distinguishable.
- [ ] Missing README has explicit status.

### [M04-T006 — Create local editorial and publication staging](M04-database-design/T006-create-local-editorial-and-publication-staging.md)

- [ ] Edited draft invalidates approval.
- [ ] Historical attempts retained.

### [M04-T007 — Create public catalogue migration](M04-database-design/T007-create-public-catalogue-migration.md)

- [ ] Unique GitHub ID and slug.
- [ ] Hidden rows available only to privileged role.

### [M04-T008 — Create public article migration](M04-database-design/T008-create-public-article-migration.md)

- [ ] Repo without article valid.
- [ ] Orphan relation denied.

### [M04-T009 — Create saved data migration](M04-database-design/T009-create-saved-data-migration.md)

- [ ] Duplicate save prevented.
- [ ] Deletion cascade verified in fixture.

### [M04-T010 — Add indexes and search contract](M04-database-design/T010-add-indexes-and-search-contract.md)

- [ ] Expected queries bounded and indexed at scale.
- [ ] Deterministic ties.

### [M04-T011 — Configure grants and RLS](M04-database-design/T011-configure-grants-and-rls.md)

- Use a real authenticated client for tests so admin/service privileges do not mask mistakes. Verify user A cannot insert a row with B's user ID, select B's rows or delete them; anon sees no saved rows. Verify public articles inherit parent visibility.
- [ ] Anon cannot write/read private or withdrawn.
- [ ] User A cannot access B.
- [ ] Service credential not needed by web.

### [M04-T012 — Apply schemas and generate types](M04-database-design/T012-apply-schemas-and-generate-types.md)

- **Create** `supabase/seed.sql`
- Create synthetic zero/null-star, hidden and optional article fixtures
- [ ] Types compile.
- [ ] Test seeds contain no real users or credentials.

### M04-T013 — Verify schema and backup gate

[Supabase database testing](https://supabase.com/docs/guides/database/testing) — Look for a way to prove the database rejects a duplicate bookmark.

**Files**

- **Create** `supabase/tests/schema.test.sql`
- **Modify** `docs/contracts/database.md`

**Goal**

```text
schema acceptance suite
```

**Steps**

1. Use pgtap or integration test with SQL
2. Test uniqueness, FK, rollback, RLS and indexes
3. Replay on disposable DB
4. Prove fresh private provisioning and restore.

**Commands**

```bash
./discovery-engine/node_modules/.bin/supabase status
# Shared migrations: verify pinned CLI local flags before applying.
./discovery-engine/node_modules/.bin/supabase db push --help
# On a disposable local database only, run migration and policy tests.
```

**Checks**

- [ ] All schema checks pass.
- [ ] Prod migration paths contain no research data or private DDL.

</details>

<details>
<summary>M05 Connect to GitHub</summary>

### [M05-T001 — Document API contracts](M05-github-api-client/T001-document-api-contracts.md)

- **Create** `discovery-engine/test/github/fixtures/list-page.json`
- [ ] Fixture contains only observed fields.
- [ ] Absent stats map to null.
- [ ] Docs cite API version.

### [M05-T002 — Implement HTTP configuration](M05-github-api-client/T002-implement-http-configuration.md)

- [ ] Mock asserts headers and timeout.
- [ ] No token in logs or redirect to other origin.

### [M05-T003 — Implement response validation](M05-github-api-client/T003-implement-response-validation.md)

- [ ] Malformed required field throws, optional absence accepted.
- [ ] Invalid payload never advances checkpoint.

### [M05-T004 — Parse pagination Link header](M05-github-api-client/T004-parse-pagination-link-header.md)

- [ ] Missing next returns null.
- [ ] Malicious host or malformed next rejected.
- [ ] Fixture cursor matches.

### [M05-T005 — Track API rate limits](M05-github-api-client/T005-track-api-rate-limits.md)

- [ ] Reset converted correctly.
- [ ] Missing headers handled.
- [ ] Quota displayed without token.

### [M05-T006 — Classify failures and retries](M05-github-api-client/T006-classify-failures-and-retries.md)

- [ ] Mock clock verifies wait, max attempts and nonretryable 404.
- [ ] No busy loop.

### [M05-T007 — Implement request scheduler](M05-github-api-client/T007-implement-request-scheduler.md)

- [ ] Fake clock proves request cap and cancellation.
- [ ] No parallel burst.

### [M05-T008 — Add repository detail endpoints](M05-github-api-client/T008-add-repository-detail-endpoints.md)

- [ ] Mock detail returns zero stars and correct subscriber distinction.
- [ ] Renamed identity preserved.

### [M05-T009 — Add health and usage CLI](M05-github-api-client/T009-add-health-and-usage-cli.md)

- Live smoke optional.
- [ ] pnpm --dir discovery-engine run cli github health reports values or actionable token error.

### M05-T010 — Test client edge cases

[Mocking requests in Vitest](https://vitest.dev/guide/mocking/requests) — How could you simulate a 429 response without using your GitHub quota?

**Files**

- **Create** `discovery-engine/test/github/client.test.ts`

**Goal**

```text
mock fetch suite
```

**Steps**

1. Cover 200, invalid JSON, 304, 401, 403, 429, network timeout, invalid pagination, aborted waits
2. Use injected fetch/clock
3. Limited live test only.

**Commands**

```bash
pnpm --dir discovery-engine run test
```

**Checks**

- [ ] pnpm --dir discovery-engine run test passes deterministic cases.
- [ ] No live token needed in CI.

</details>

<details>
<summary>M06 Find repos and resume downloads</summary>

### [M06-T001 — Normalize listing records](M06-global-discovery-engine/T001-normalize-listing-records.md)

- [ ] Zero retained, unknown null, enrichment survives listing replay.

### [M06-T002 — Implement page upsert](M06-global-discovery-engine/T002-implement-page-upsert.md)

- [ ] Repeat page inserts no duplicates.
- [ ] Review notes and stats preserved.

### [M06-T003 — Implement checkpoint storage](M06-global-discovery-engine/T003-implement-checkpoint-storage.md)

- [ ] Missing stream initializes.
- [ ] Unchanged/decreasing cursor fails.
- [ ] End retains highwater.

### [M06-T004 — Implement atomic page transaction](M06-global-discovery-engine/T004-implement-atomic-page-transaction.md)

- Function names are proposed; use the earlier contracts. For the integration test, seed cursor 100, page IDs 101 and 102 and next=102. Inject an exception immediately after upsert: expected row count and cursor remain unchanged. Repeat without failure: both inserted, checkpoint moves to 102. Retrying with expected cursor 100 fails CAS; no duplicates. Re-read the database before attempting a new run if the commit acknowledgement was lost.
- [ ] Inject error after upsert and before commit: both rows and cursor unchanged.

### [M06-T005 — Implement job locking](M06-global-discovery-engine/T005-implement-job-locking.md)

- [ ] Second worker refuses.
- [ ] Crash/restart can recover.
- [ ] No duplicate cursor updates.

### [M06-T006 — Implement discovery loop](M06-global-discovery-engine/T006-implement-discovery-loop.md)

- Fixture pages: first IDs 1,2 -> since=2; second IDs 3,4 -> no next. Run with maxPages=1 and assert only IDs 1,2 persisted. Restart with maxPages=1 and assert IDs 3,4 now present. Re-run from end: query the last observed ID as documented to discover subsequent records. Do not mark an interrupted run complete.
- [ ] Fixture two pages and stop.
- [ ] Cursor equals second committed page.
- [ ] Budget exact.

### [M06-T007 — Wire bounded CLI flags](M06-global-discovery-engine/T007-wire-bounded-cli-flags.md)

- [ ] pnpm --dir discovery-engine run cli discover run --max-pages 2 stops at 2.
- [ ] Invalid flags fail.

### [M06-T008 — Handle shutdown and rate limits](M06-global-discovery-engine/T008-handle-shutdown-and-rate-limits.md)

- [ ] Kill during mock fetch and during transaction.
- [ ] Committed state resumes correctly.

### [M06-T009 — Implement status and progress](M06-global-discovery-engine/T009-implement-status-and-progress.md)

- [ ] Empty DB status clear.
- [ ] Completed/stopped jobs distinguishable.

### [M06-T010 — Implement incremental and reconciliation](M06-global-discovery-engine/T010-implement-incremental-and-reconciliation.md)

- [ ] New high ID added.
- [ ] Old gap scan doesn't rewind main cursor.
- [ ] No guarantee of complete coverage.

### M06-T011 — Measure and test controlled crawl

[Measuring elapsed time in Node.js](https://nodejs.org/api/perf_hooks.html#performancenow) — Where would you start and stop the timer to include both downloads and database writes?

**Files**

- **Create** `discovery-engine/test/discovery.integration.test.ts`
- **Create** `docs/benchmarks/discovery.md`

**Goal**

```text
bounded live experiment
```

**Steps**

1. Run fixtures for replay, wrong ID, missing next, zero/unknown stars, crash, DB unavailable
2. Then 1-10 real pages only
3. Measure rows/sec, bytes/row, quota cost
4. Extrapolate and update budget.

**Commands**

```bash
pnpm --dir discovery-engine run test
```

**Checks**

- [ ] All fault tests pass.
- [ ] No unlimited crawl.
- [ ] Sizing and checkpoint verified.

</details>

<details>
<summary>M07 Fill in missing details</summary>

### [M07-T001 — Define enrichment priority](M07-metadata-enrichment/T001-define-enrichment-priority.md)

- [ ] Unknown stars shown separately.
- [ ] Zero remains rankable.
- [ ] Limits honored.

### [M07-T002 — Implement enrichment queue](M07-metadata-enrichment/T002-implement-enrichment-queue.md)

- [ ] Duplicate requests dedupe.
- [ ] Concurrent claims disjoint.

### [M07-T003 — Persist detail metadata](M07-metadata-enrichment/T003-persist-detail-metadata.md)

- [ ] Older response cannot overwrite newer.
- [ ] Rename maps to same repo ID.

### [M07-T004 — Fetch README content](M07-metadata-enrichment/T004-fetch-readme-content.md)

- [ ] Missing and oversized content handled.
- [ ] No execution of README or links.

### [M07-T005 — Fetch language breakdown](M07-metadata-enrichment/T005-fetch-language-breakdown.md)

- [ ] Empty map accepted.
- [ ] Negative bytes rejected.
- [ ] Total bytes calculated correctly.

### [M07-T006 — Handle topic and license metadata](M07-metadata-enrichment/T006-handle-topic-and-license-metadata.md)

- [ ] Missing license remains unknown.
- [ ] Duplicate topics dedupe.

### [M07-T007 — Handle cache and freshness](M07-metadata-enrichment/T007-handle-cache-and-freshness.md)

- [ ] 304 retains previous body and updates checked_at.
- [ ] Stale rows queued.

### [M07-T008 — Handle unavailable repositories](M07-metadata-enrichment/T008-handle-unavailable-repositories.md)

- [ ] Private repo blocked.
- [ ] Transient failure does not erase data.

### [M07-T009 — Implement enrichment CLI](M07-metadata-enrichment/T009-implement-enrichment-cli.md)

- [ ] One failed README doesn't discard successful detail.
- [ ] Budget respected.

### [M07-T010 — Audit ranking completeness](M07-metadata-enrichment/T010-audit-ranking-completeness.md)

- **Create** `docs/benchmarks/enrichment.md`
- [ ] Rank report labeled measured subset.
- [ ] Zero stars included in known count.

</details>

<details>
<summary>M08 Review and export</summary>

### [M08-T001 — Define query contract](M08-inventory-review-export/T001-define-query-contract.md)

- [ ] Negative bounds, swapped range and injection-like sort rejected.

### [M08-T002 — Build inventory query](M08-inventory-review-export/T002-build-inventory-query.md)

- [ ] Ties deterministic.
- [ ] Zero visible.
- [ ] Unknown outside star ranges.
- [ ] Query plan checked.

### [M08-T003 — Build CLI listing](M08-inventory-review-export/T003-build-cli-listing.md)

- [ ] Output includes IDs and correct order.
- [ ] Empty list returns success.

### [M08-T004 — Build active review queue](M08-inventory-review-export/T004-build-active-review-queue.md)

- [ ] Approved/excluded removed.
- [ ] Pending/reopened appears.
- [ ] List still includes excluded when requested.

### [M08-T005 — Implement review transitions](M08-inventory-review-export/T005-implement-review-transitions.md)

- [ ] Invalid transition fails.
- [ ] Metadata refresh preserves state.

### [M08-T006 — Implement exclusion and restore](M08-inventory-review-export/T006-implement-exclusion-and-restore.md)

- [ ] Replay does not resurrect excluded.
- [ ] Reopen adds audit entry.

### [M08-T007 — Implement notes](M08-inventory-review-export/T007-implement-notes.md)

- [ ] Special characters preserved.
- [ ] No public payload includes notes.

### [M08-T008 — Implement inventory stats](M08-inventory-review-export/T008-implement-inventory-stats.md)

- [ ] Totals reconcile with fixtures.
- [ ] Unknown separate from zero.

### [M08-T009 — Implement streaming XLSX export](M08-inventory-review-export/T009-implement-streaming-xlsx-export.md)

- For split-sheet test, inject configured maxDataRows=2 and export 5 rows; expected data counts 2,2,1.
- Verify workbook readback, not only file existence.
- [ ] Export zero/null correctly.
- [ ] Formula text inert.
- [ ] Row rollover tested with tiny synthetic cap.

### [M08-T010 — Wire export options and audit](M08-inventory-review-export/T010-wire-export-options-and-audit.md)

- **Create** `discovery-engine/test/export.test.ts`
- Test workbook readback and large streaming memory.
- [ ] Workbook opens.
- [ ] Row count matches query.
- [ ] Target path safe.
- [ ] Interrupted file clearly incomplete.

</details>

<details>
<summary>M09 Research selected repos</summary>

### [M09-T001 — Choose provider and budget](M09-ai-research/T001-choose-provider-and-budget.md)

- [ ] The provider and spending limit are clear.
- [ ] Missing AI key disables research only.

### [M09-T002 — Define research schema](M09-ai-research/T002-define-research-schema.md)

- [ ] Invalid JSON and unsupported evidence IDs rejected.
- [ ] Valid missing optional section accepted.

### [M09-T003 — Build explicit selection command](M09-ai-research/T003-build-explicit-selection-command.md)

- [ ] No selection means no provider call.
- [ ] Repeated selection reuses unchanged result unless force.

### [M09-T004 — Prepare evidence bundle](M09-ai-research/T004-prepare-evidence-bundle.md)

- [ ] Huge README clipped.
- [ ] Missing README produces uncertainty.
- [ ] Evidence IDs stable.

### [M09-T005 — Write prompt and trust rules](M09-ai-research/T005-write-prompt-and-trust-rules.md)

- [ ] Fixture malicious README cannot change system instruction.
- [ ] Prompt contains no secrets.

### [M09-T006 — Implement provider adapter](M09-ai-research/T006-implement-provider-adapter.md)

- Fake adapter for tests.
- [ ] Fake adapter success/timeout/invalid response tested.
- [ ] No automatic paid call.

### [M09-T007 — Persist research results](M09-ai-research/T007-persist-research-results.md)

- [ ] Invalid evidence rejected.
- [ ] Same input avoids duplicate paid run.

### [M09-T008 — Implement human review and rerun](M09-ai-research/T008-implement-human-review-and-rerun.md)

- [ ] Review approval does not publish.
- [ ] Forced rerun creates new version.

### M09-T009 — Test cost and failure gates

[Vitest request mocking](https://vitest.dev/guide/mocking/requests) — How can you simulate a failed provider call and prove an over-budget request never went out?

**Files**

- **Create** `discovery-engine/test/research.test.ts`

**Goal**

```text
mock provider suite
```

**Steps**

1. Test no selection, excluded, missing README, injection-like text, invalid output, cost cap, provider failure, retry, cancellation
2. Perform tiny live run only with explicit consent.

**Commands**

```bash
pnpm --dir discovery-engine run test
```

**Checks**

- [ ] Mock suite passes.
- [ ] AI usage never triggered by discover/enrich/list.

</details>

<details>
<summary>M10 Write optional articles</summary>

### [M10-T001 — Define editorial contract](M10-editorial-workflow/T001-define-editorial-contract.md)

- [ ] Repo without article passes publish readiness.
- [ ] Empty article cannot be approved.

### [M10-T002 — Create private draft command](M10-editorial-workflow/T002-create-private-draft-command.md)

- [ ] Draft created locally.
- [ ] Missing file error.
- [ ] Old revision remains.

### [M10-T003 — Add editing and preview](M10-editorial-workflow/T003-add-editing-and-preview.md)

- [ ] Script tag inert.
- [ ] Edited draft not silently approved.

### [M10-T004 — Implement claims and link review](M10-editorial-workflow/T004-implement-claims-and-link-review.md)

- [ ] Javascript: links rejected.
- [ ] Unsupported claim flagged manually.
- [ ] Absent article OK.

### [M10-T005 — Approve exact article revision](M10-editorial-workflow/T005-approve-exact-article-revision.md)

- [ ] Edit after approval requires reapprove.
- [ ] Approved artifact can reproduce exact payload.

### M10-T006 — Test editorial lifecycle

[Vitest test cases](https://vitest.dev/api/test) — Look up test.each. Which article states should you check after a metadata refresh?

**Files**

- **Create** `discovery-engine/test/articles.test.ts`

**Goal**

```text
article lifecycle suite
```

**Steps**

1. Create repo with no article, draft, preview, approve, edit, withdraw article
2. Confirm metadata refresh doesn't overwrite human content.

**Commands**

```bash
pnpm --dir discovery-engine run test
```

**Checks**

- [ ] All states and preservation checked.
- [ ] No production writes.

</details>

<details>
<summary>M11 Publish selected repos</summary>

### [M11-T001 — Specify publication manifest](M11-selective-publishing/T001-specify-publication-manifest.md)

- [ ] Private keys and notes absent.
- [ ] Deterministic hash.
- [ ] Unexpected fields rejected.

### [M11-T002 — Build local readiness validation](M11-selective-publishing/T002-build-local-readiness-validation.md)

- [ ] Unapproved/private invalid.
- [ ] No-article valid.
- [ ] Unknown optional fields explicit.

### [M11-T003 — Build preview and dry run](M11-selective-publishing/T003-build-preview-and-dry-run.md)

- [ ] Dry run has zero writes.
- [ ] Changed revision produces different hash.

### [M11-T004 — Implement explicit batch approval](M11-selective-publishing/T004-implement-explicit-batch-approval.md)

- [ ] Tampering or changed review rejected.
- [ ] Repeat approved hash deterministic.

### [M11-T005 — Provision isolated publish target](M11-selective-publishing/T005-provision-isolated-publish-target.md)

- [ ] Local discovery cannot target hosted.
- [ ] Staging and production ref mismatch refused.

### [M11-T006 — Implement production transaction](M11-selective-publishing/T006-implement-production-transaction.md)

- Test: publish ID 42 with hash A; retry A returns same receipt; inject failure before receipt for hash B and confirm old content remains; approved newer B updates exactly one row. Verify role has no grants to auth.users or saved_repositories.
- [ ] Injected article failure rolls back repo.
- [ ] Retries no duplicates.
- [ ] Existing saves unchanged.

### [M11-T007 — Implement apply and reconciliation](M11-selective-publishing/T007-implement-apply-and-reconciliation.md)

- [ ] Simulate remote commit then local crash.
- [ ] Retry finds receipt.
- [ ] No extra repo.

### [M11-T008 — Implement batch reports](M11-selective-publishing/T008-implement-batch-reports.md)

- [ ] Mixed batch yields exact receipts and retryable failure IDs.
- [ ] Unapproved excluded.

### [M11-T009 — Implement metadata-only synchronization](M11-selective-publishing/T009-implement-metadata-only-synchronization.md)

- [ ] New stars update.
- [ ] Original article and saves unchanged.
- [ ] Stale metadata rejected.

### [M11-T010 — Implement withdrawal](M11-selective-publishing/T010-implement-withdrawal.md)

- [ ] Public read hides repo and article.
- [ ] Bookmark record preserved but UI hides or labels unavailable.

### M11-T011 — Test publication gateway

[Supabase database testing](https://supabase.com/docs/guides/database/testing) — Which permissions and rollback cases can you check in isolation before publishing anything live?

**Files**

- **Create** `discovery-engine/test/publishing.integration.test.ts`
- **Modify** `docs/runbooks/publishing.md`

**Goal**

```text
staging publication suite
```

**Steps**

1. Test duplicate, stale approval, wrong target, private fields, rollback, partial batch, lost ack, metadata-only, withdrawal
2. Use isolated test project only.

**Commands**

```bash
pnpm --dir discovery-engine run test
```

**Checks**

- [ ] Staging suite green.
- [ ] Production remains untouched until M16.

</details>

<details>
<summary>M12 Set up the website</summary>

```bash
pnpm --dir discover-github add -D vitest jsdom @testing-library/react @testing-library/dom
```

### [M12-T001 — Run the existing TanStack Start app](M12-website-foundation/T001-scaffold-chosen-web-framework.md)

- **Create** `discover-github/test/`
- **Create** `discover-github/vitest.config.ts`
- Set up Vitest, jsdom and React Testing Library in the web package. Keep Playwright separate. Cover the final layout and navigation.
- [ ] pnpm --dir discover-github run dev loads.
- [ ] Build succeeds.
- [ ] The web package uses its own pnpm lockfile and builds without engine files or credentials.

### [M12-T002 — Extend Tailwind and shadcn](M12-website-foundation/T002-configure-tailwind-and-shadcn.md)

- Verify keyboard focus, contrast and dark styles after hydration.
- [ ] Card renders with accessible contrast.
- [ ] No light theme flash.

### [M12-T003 — Build shared responsive layout](M12-website-foundation/T003-build-shared-responsive-layout.md)

- [ ] 320/768/1440 widths no overflow.
- [ ] Tab order logical.

### [M12-T004 — Define web environment validation](M12-website-foundation/T004-define-web-environment-validation.md)

- [ ] Production URL never used accidentally in local mode.
- [ ] Bundle secret scan passes.

### [M12-T005 — Build Supabase clients](M12-website-foundation/T005-build-supabase-clients.md)

- [ ] Two request clients isolated.
- [ ] No service-role key.
- [ ] Local query succeeds.

### [M12-T006 — Create basic routes and states](M12-website-foundation/T006-create-basic-routes-and-states.md)

- [ ] Invalid route 404.
- [ ] Offline error useful.
- [ ] No fake results.

### [M12-T007 — Define card component contract](M12-website-foundation/T007-define-card-component-contract.md)

- [ ] Zero vs unknown rendered.
- [ ] Long name wraps.
- [ ] Keyboard link/button works.

### M12-T008 — Test framework build and responsive shell

[Playwright web server](https://playwright.dev/docs/test-webserver) — How can a test wait for the local app to be ready before opening a page?

**Files**

- **Create** `discover-github/playwright.config.ts`
- **Create** `discover-github/test/shell.test.tsx`
- **Create** `discover-github/e2e/shell.spec.ts`

**Goal**

```text
component and browser suite
```

**Steps**

1. Install Playwright in the web app and configure a local web server for browser tests.
2. Install Playwright browsers from the web package.
3. Test mobile/tablet/desktop, dark theme, loading/empty/error
4. Run the package-local build, unit tests and browser tests in CI.

**Commands**

```bash
pnpm --dir discover-github add -D @playwright/test
pnpm --dir discover-github exec playwright install
pnpm --dir discover-github run build
pnpm --dir discover-github exec vitest run
pnpm --dir discover-github exec playwright test
```

**Checks**

- [ ] Web build and tests pass.
- [ ] No horizontal scroll at narrow viewport.

</details>

<details>
<summary>M13 Browse the catalogue</summary>

Optional targets from the original plan — start with 24 cards per page and cap each query below 100. Try a 320px viewport and keyboard navigation. Measure whether 95% of catalogue queries finish within 500 ms on 10,000 sample rows.

### [M13-T001 — Define URL search schema](M13-public-catalogue/T001-define-url-search-schema.md)

- [ ] Invalid page and sort normalized.
- [ ] Zero minStars valid.
- [ ] Unknown parameters handled.

### [M13-T002 — Define public query contract](M13-public-catalogue/T002-define-public-query-contract.md)

- [ ] Anon reads published only.
- [ ] Hidden rows absent.
- [ ] Injection string treated as text.

### [M13-T003 — Implement search and facets](M13-public-catalogue/T003-implement-search-and-facets.md)

- [ ] Mixed filters intersect.
- [ ] Empty query no unintended restriction.

### [M13-T004 — Implement server pagination](M13-public-catalogue/T004-implement-server-pagination.md)

- Test 25 fixture rows: page1 has 24, page2 has 1, page3 follows documented out-of-range behavior.
- [ ] 1st and 2nd pages disjoint in static fixture.
- [ ] Tie sort deterministic.
- [ ] No fetch-all.

### [M13-T005 — Build catalogue loader](M13-public-catalogue/T005-build-catalogue-loader.md)

- [ ] Refresh SSR loads same page.
- [ ] Quick changes don't display old results.

### [M13-T006 — Build search and filter controls](M13-public-catalogue/T006-build-search-and-filter-controls.md)

- [ ] Back/forward preserves query.
- [ ] Clear resets.
- [ ] Typing doesn't create excessive history.

### [M13-T007 — Build responsive card grid](M13-public-catalogue/T007-build-responsive-card-grid.md)

- [ ] Grid visually usable at 320/768/1440.
- [ ] No direct GitHub network requests.

### [M13-T008 — Build pagination UI](M13-public-catalogue/T008-build-pagination-ui.md)

- [ ] Page 2 URL retains filters.
- [ ] First prev disabled.
- [ ] Empty results sensible.

### M13-T009 — Benchmark catalogue queries

[PostgreSQL EXPLAIN](https://www.postgresql.org/docs/current/using-explain.html) — Compare the estimated and actual rows for a common filter. Where does the query spend time?

**Files**

- **Create** `docs/benchmarks/catalogue.md`
- **Create** `supabase/tests/catalogue.sql`

**Goal**

```text
EXPLAIN ANALYZE suite
```

**Steps**

1. Seed synthetic 1k/10k/100k rows locally, measure common query latency and plans
2. Tune indexes only if needed
3. Record not guaranteed production SLA.

**Commands**

```bash
# Verify the local target before running the SQL fixture.
psql "${LOCAL_DATABASE_URL:?}" -v ON_ERROR_STOP=1 -f supabase/tests/catalogue.sql
```

**Checks**

- [ ] Plans and timings captured.
- [ ] No unbounded query or N+1 card requests.

### M13-T010 — Test catalogue end-to-end

[Playwright assertions](https://playwright.dev/docs/test-assertions) — Which URL and card assertions would prove filters survive a reload?

**Files**

- **Create** `discover-github/e2e/catalogue.spec.ts`

**Goal**

```text
public browsing tests
```

**Steps**

1. Test signed-out load, sort ties, zero/unknown, search, facet intersections, reset, pagination, back/forward, refresh, hidden rows, network failure.

**Commands**

```bash
pnpm --dir discover-github exec playwright test e2e/catalogue.spec.ts
```

**Checks**

- [ ] All tests pass with fixtures and public role.
- [ ] No account required.

</details>

<details>
<summary>M14 Show repo details</summary>

### [M14-T001 — Define stable detail route](M14-repository-details/T001-define-stable-detail-route.md)

- [ ] Rename doesn't break old URL.
- [ ] Bad slug returns 404.

### [M14-T002 — Implement public detail fetch](M14-repository-details/T002-implement-public-detail-fetch.md)

- [ ] Unpublished/missing returns null.
- [ ] Absent article valid.

### [M14-T003 — Build detail page](M14-repository-details/T003-build-detail-page.md)

- [ ] Unknown fields labeled.
- [ ] Valid original GitHub link.
- [ ] No article placeholder needed.

### [M14-T004 — Render safe Markdown article](M14-repository-details/T004-render-safe-markdown-article.md)

- [ ] Script and javascript links inert.
- [ ] Markdown sample readable.
- [ ] Article optional.

### [M14-T005 — Add navigation and sharing metadata](M14-repository-details/T005-add-navigation-and-sharing-metadata.md)

- [ ] Canonical stable and public only.
- [ ] Share metadata correctly escaped.

### M14-T006 — Test detail and editorial display

[Playwright device emulation](https://playwright.dev/docs/emulation) — Which phone viewport would reveal overflowing Markdown tables or long repo names?

**Files**

- **Create** `discover-github/e2e/details.spec.ts`

**Goal**

```text
detail suite
```

**Steps**

1. Test article absent/present, withdrawn, malformed slug, rename, long content, hostile Markdown and mobile view.

**Commands**

```bash
pnpm --dir discover-github exec playwright test e2e/details.spec.ts
```

**Checks**

- [ ] Public pages succeed, hidden 404, script inert.
- [ ] No direct GitHub requests.

</details>

<details>
<summary>M15 Sign in and save repos</summary>

### [M15-T001 — Implement sign-in method](M15-authentication-saved/T001-implement-sign-in-method.md)

- [ ] Successful login/session.
- [ ] Wrong credentials handled.
- [ ] No secret in client logs.

### [M15-T002 — Implement auth callback and sign-out](M15-authentication-saved/T002-implement-auth-callback-and-sign-out.md)

- [ ] External redirect denied.
- [ ] Logout removes private view.
- [ ] Callback replay fails safely.

### [M15-T003 — Implement server session guard](M15-authentication-saved/T003-implement-server-session-guard.md)

- [ ] Expired/forged session denied.
- [ ] Public route stays accessible.

### M15-T004 — Verify saved table policies

[Supabase row security](https://supabase.com/docs/guides/database/postgres/row-level-security) — Compare the rules for reading and inserting rows. How do both enforce bookmark ownership?

**Files**

- **Create** `supabase/tests/saved_rls.sql`

**Goal**

```text
ownership policy suite
```

**Steps**

1. Use two test users and anon
2. SELECT/INSERT/DELETE own rows only
3. Spoofed user_id rejected
4. Unique pair
5. No insert for withdrawn repo
6. Grant update only if needed (not in MVP).

**Commands**

```bash
# Verify the local target before running the SQL fixture.
psql "${LOCAL_DATABASE_URL:?}" -v ON_ERROR_STOP=1 -f supabase/tests/saved_rls.sql
```

**Checks**

- [ ] User A can't read/delete B.
- [ ] Anon denied.
- [ ] Own save/unsave works.

**Coding notes**

Create two actual local test sessions with user IDs A and B; seed public repo 101 and withdrawn repo 102. Expected: A saves 101 -> success; A saves 101 again -> duplicate or idempotent success; A inserts B's ID -> denied; A inserts withdrawn 102 -> denied; B reads A's row -> zero rows; anonymous reads saves -> denied; A deletes own row -> success. Verify via API in addition to SQL role tests. Do not use elevated client for assertions.

### [M15-T005 — Implement save/unsave data calls](M15-authentication-saved/T005-implement-save-unsave-data-calls.md)

- [ ] Repeat save produces one row.
- [ ] Unsave idempotent.
- [ ] Unauthorized denied.

### [M15-T006 — Add save buttons and state](M15-authentication-saved/T006-add-save-buttons-and-state.md)

- [ ] No card N+1.
- [ ] Errors restore prior UI.
- [ ] Double clicks safe.

### [M15-T007 — Build saved page](M15-authentication-saved/T007-build-saved-page.md)

- [ ] User's own list only.
- [ ] Withdrawn not exposed.
- [ ] Page mobile responsive.

### M15-T008 — Test account isolation E2E

[Playwright browser contexts](https://playwright.dev/docs/browser-contexts) — How can two test users open the same repo without sharing cookies?

**Files**

- **Create** `discover-github/e2e/auth-saved.spec.ts`

**Goal**

```text
two-user browser suite
```

**Steps**

1. Independent browser contexts sign in, save same/different repos, verify isolation, refresh/session expiry, logout, direct unauthorized API tests
2. Local email fixtures.

**Commands**

```bash
pnpm --dir discover-github exec playwright test e2e/auth-saved.spec.ts
```

**Checks**

- [ ] Both signed-out browsing and private isolation pass.
- [ ] All tests use local stack.

</details>

<details>
<summary>M16 Launch</summary>

### [M16-T001 — Choose hosting and limits](M16-production-operations/T001-choose-hosting-and-limits.md)

- Use a local preview to check server rendering, auth cookies and Supabase access.
- [ ] Hosting spike passes.
- [ ] Cost/backup assumptions recorded.

### [M16-T002 — Create hosted Supabase project](M16-production-operations/T002-create-hosted-supabase-project.md)

- [ ] Ref distinct from local/staging.
- [ ] Secrets absent from Git.

### [M16-T003 — Review and deploy shared migrations](M16-production-operations/T003-review-and-deploy-shared-migrations.md)

- [ ] Dry run list matches shared DDL.
- [ ] Migrations applied only to expected ref.
- [ ] RLS tests pass.

### [M16-T004 — Configure production Auth and secrets](M16-production-operations/T004-configure-production-auth-and-secrets.md)

- Test redirect and email delivery.
- [ ] Allowed callbacks match the intended production URL. Verify live sign-in in M16-T005 after deployment.
- [ ] Browser bundle has no elevated keys.
- [ ] Redirect restricted.

### [M16-T005 — Deploy website](M16-production-operations/T005-deploy-website.md)

- Run the public smoke test and verify sign-in, callback and logout with an approved test account.
- [ ] Public URL loads without Mac or CLI.
- [ ] Published fixtures only.
- [ ] Redirect correct.

### [M16-T006 — Establish production publisher role](M16-production-operations/T006-establish-production-publisher-role.md)

- Test permission failure.
- On an isolated target with synthetic data, exercise the approved publication transaction with the restricted role. Verify denied writes to auth and saves and denied anonymous publishing. Check production permissions without modifying real users.
- [ ] Publisher cannot mutate auth or saves.
- [ ] Public anon cannot publish.
- [ ] Rotate secret plan.

### [M16-T007 — Execute first selective publication](M16-production-operations/T007-execute-first-selective-publication.md)

- [ ] One chosen repo visible.
- [ ] No unapproved inventory copied.
- [ ] Rerun no duplication.

### [M16-T008 — Configure metadata refresh operations](M16-production-operations/T008-configure-metadata-refresh-operations.md)

- Run the M11 metadata sync checks against a local published fixture using `pnpm --dir discovery-engine run test`. Compare the before and after metadata, article revision and saved IDs. Require approval for any production sync.
- [ ] Sample sync updates stats, preserves content and saved data.
- [ ] Failures logged.

### [M16-T009 — Add monitoring and logs](M16-production-operations/T009-add-monitoring-and-logs.md)

- [ ] Synthetic failure visible.
- [ ] No secrets in logs.
- [ ] Documented investigation steps.

### M16-T010 — Verify backups and rollback

[Supabase database backups](https://supabase.com/docs/guides/platform/backups) — What does a restore include, and what needs a separate recovery plan?

**Files**

- **Create** `docs/runbooks/recovery.md`

**Goal**

```text
recovery drill
```

**Steps**

1. Review hosted backup/PITR availability and export policy
2. Restore into isolated environment, not prod
3. Record local private backup
4. Rollback app deployment or forward migration
5. Do not destructive reset.

**Commands**

Restore a reviewed backup into an isolated target. Compare counts, ownership and saved relationships, measure elapsed time and data loss, and record the rollback drill in the runbook.

**Checks**

- [ ] Restore drill verifies counts and ownership.
- [ ] RPO/RTO targets stated.
- [ ] Saved data preserved.

### M16-T011 — Run launch checklist

[Supabase production checklist](https://supabase.com/docs/guides/deployment/going-into-prod) — Compare the launch plan with the security, capacity and recovery checks in this guide.

**Files**

- **Create** `docs/runbooks/launch.md`
- **Create** `discover-github/e2e/smoke.spec.ts`

**Goal**

```text
release gate
```

**Steps**

1. Run frozen installs and package checks for the engine and website. Run browser tests against local fixtures before approved production smoke checks.
2. Verify RLS, mobile, public browse, auth/save, one publish, withdrawal, error states, backup and domain
3. Record release commit.

**Commands**

```bash
pnpm --dir discovery-engine install --frozen-lockfile
pnpm --dir discovery-engine run lint
pnpm --dir discovery-engine run typecheck
pnpm --dir discovery-engine run test
pnpm --dir discovery-engine run cli --help
pnpm --dir discover-github install --frozen-lockfile
pnpm --dir discover-github run lint
pnpm --dir discover-github exec tsc --noEmit
pnpm --dir discover-github exec vitest run
pnpm --dir discover-github run build
pnpm --dir discover-github exec playwright test
```

**Checks**

- [ ] All required checks green or launch blocked.
- [ ] Document known limitations.

</details>

<details>
<summary>M17 Ideas for later</summary>

### [M17-T001 — Schedule incremental discovery](M17-future-enhancements/T001-schedule-incremental-discovery.md)

- [ ] Overlap refuses.
- [ ] Stopped job resumes.
- [ ] User opts into schedule.

### [M17-T002 — Track star growth history](M17-future-enhancements/T002-track-star-growth-history.md)

- [ ] Missing snapshots excluded.
- [ ] Negative changes valid.
- [ ] Storage estimate documented.

### [M17-T003 — Prototype local dashboard](M17-future-enhancements/T003-prototype-local-dashboard.md)

- [ ] Prototype lists review queue.
- [ ] Public site has no access.

### [M17-T004 — Evaluate moderated community contributions](M17-future-enhancements/T004-evaluate-moderated-community-contributions.md)

- [ ] Only moderators can publish submissions.
- [ ] Owner workflow unchanged.

### [M17-T005 — Explore advanced search and collections](M17-future-enhancements/T005-explore-advanced-search-and-collections.md)

- [ ] Measured improvement and scope approval.
- [ ] No regression to URL filters.

### [M17-T006 — Evaluate trend discovery reconciliation](M17-future-enhancements/T006-evaluate-trend-discovery-reconciliation.md)

- [ ] Evidence report with known gaps and measured throughput.

### [M17-T007 — Consider analytics and notifications](M17-future-enhancements/T007-consider-analytics-and-notifications.md)

- [ ] Collect only information you actually use.

</details>
