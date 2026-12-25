# Gitrend implementation plan

Updated 2026-12-25 · [Progress](01-PROGRESS.md) · [Architecture](03-ARCHITECTURE.md) · [Decisions](04-TECHNICAL-DECISIONS.md)

The repository already has two application folders. Keep both in place. The website shows the TanStack welcome page. The engine has an empty [cli.ts](../../discovery-engine/cli.ts). Neither establishes that a product workflow works.

## Delivery order

| Milestones | Work and location | Evidence before moving on |
|---|---|---|
| [M00](M00-planning/README.md) | Confirm the MVP, publisher authority, discovery budget, public fields and auth scope. Record how the existing web stack fits. | Approved decisions and an example card, detail record and publication payload. |
| [M01](M01-environment-setup/README.md)–[M02](M02-monorepo-foundation/README.md) | Check the existing Git history and web build. Set up the engine package and wire its CLI entry point. Keep package checks independent. | Clean web build, CLI help and invalid-command tests, reproducible installs and ignored local secrets. |
| [M03](M03-local-supabase/README.md)–[M04](M04-database-design/README.md) | Add the proposed root Supabase stack. Apply public migrations and private local SQL separately. Generate public types for both apps. | Restore a disposable backup, verify permissions and prove private data stays out of public results. |
| [M05](M05-github-api-client/README.md)–[M06](M06-global-discovery-engine/README.md) | Build the GitHub client and resumable listing jobs inside the engine. | Interrupt a two-page fixture after page one. Resume without duplicates or skipped rows. Measure a bounded pilot before scaling. |
| [M07](M07-metadata-enrichment/README.md)–[M08](M08-inventory-review-export/README.md) | Enrich selected records, review the inventory and export filtered results. | Distinguish unknown stars from zero, preserve exclusions on replay and read back an exported workbook. |
| [M09](M09-ai-research/README.md)–[M11](M11-selective-publishing/README.md) | Add opt-in research, article approval and the restricted publisher in the engine. | Publish a fixture with and without an article to a test target. Retry safely and verify metadata updates preserve approved text. |
| [M12](M12-website-foundation/README.md)–[M14](M14-repository-details/README.md) | Extend the existing router, styles and components in discover-github. Replace the welcome page with a route into the catalogue. | Open a filtered URL directly, navigate to details, reload and go back. Confirm the site works while the engine is offline. |
| [M15](M15-authentication-saved/README.md)–[M16](M16-production-operations/README.md) | Add sign-in and private saves. Validate the configured Workers target, hosted Supabase and recovery plan before release. | Prove account isolation, test rollback and obtain approval before production writes or deployment. |
| [M17](M17-future-enhancements/README.md) | Keep optional experiments separate from launch. | Promote an item only after deciding scope and dependencies. |

## How the apps stay aligned

1. Record approved public fields, nullability and examples in `docs/contracts/`. Keep private notes, tokens and drafts inside the engine and local database.
2. When the public schema changes, update the migration, regenerate both public type files per [M04-T012](M04-database-design/T012-apply-schemas-and-generate-types.md) and test both packages against the same synthetic data.
3. Verify one repository through discovery, approval, publication, browsing, saving and withdrawal. Check that withdrawal hides it without deleting the save. Keep this as a release regression test.

## Adding folders later

Record the folder's owner, purpose and first task in the architecture map. Update affected task paths, commands and checks together. New requirements can start as open decisions. If a new task enters the MVP, update the milestone checklist, dependency links, progress totals and audit together. Existing task IDs stay stable.
