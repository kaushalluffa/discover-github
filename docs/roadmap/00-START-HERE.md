# Gitrend engineering roadmap

**Updated 2026-12-25.** Start with the [implementation plan](07-IMPLEMENTATION-PLAN.md) for delivery order and the [folder map](03-ARCHITECTURE.md) for ownership.

The existing website lives in `discover-github/`. The CLI starts at `discovery-engine/cli.ts`. Keep both paths when adding features. The remaining folders in the plan are proposals until created.

Track progress in this folder. Start with M00 and work in numeric order.

- [Master progress tracker](01-PROGRESS.md)
- [Product requirements](02-PROJECT-REQUIREMENTS.md)
- [Architecture and contracts](03-ARCHITECTURE.md)
- [Decision register](04-TECHNICAL-DECISIONS.md)
- [References and command/version notes](05-REFERENCES.md)
- [Roadmap audit](06-AUDIT.md)

## Working through a task

1. Open the milestone and follow its task links in order. Check dependencies first. Paths and commands start at `git-trend/`. Treat signatures as suggestions and check the installed versions before running commands.
2. Test locally with fixtures first. Use Vitest for code and Playwright for browser flows. Keep database tests disposable. Get approval before spending money, publishing or changing production.
3. Run the task checks and record the result beside its checkbox in the milestone README. Update the [progress tracker](01-PROGRESS.md) and any decisions that changed.
4. Run the milestone commands before moving on. Review the diff for secrets, backups and unintended changes.

**159 required tasks + 7 optional tasks = 166 tasks, across 18 milestones.**

## Ordered milestones

- [M00 — Planning](M00-planning/README.md) (9 tasks)
- [M01 — Environment Setup](M01-environment-setup/README.md) (8 tasks)
- [M02 — Repository and CLI Foundation](M02-monorepo-foundation/README.md) (10 tasks)
- [M03 — Local Supabase](M03-local-supabase/README.md) (9 tasks)
- [M04 — Database Design](M04-database-design/README.md) (13 tasks)
- [M05 — Github Api Client](M05-github-api-client/README.md) (10 tasks)
- [M06 — Global Discovery Engine](M06-global-discovery-engine/README.md) (11 tasks)
- [M07 — Metadata Enrichment](M07-metadata-enrichment/README.md) (10 tasks)
- [M08 — Inventory Review Export](M08-inventory-review-export/README.md) (10 tasks)
- [M09 — Ai Research](M09-ai-research/README.md) (9 tasks)
- [M10 — Editorial Workflow](M10-editorial-workflow/README.md) (6 tasks)
- [M11 — Selective Publishing](M11-selective-publishing/README.md) (11 tasks)
- [M12 — Website Foundation](M12-website-foundation/README.md) (8 tasks)
- [M13 — Public Catalogue](M13-public-catalogue/README.md) (10 tasks)
- [M14 — Repository Details](M14-repository-details/README.md) (6 tasks)
- [M15 — Authentication Saved](M15-authentication-saved/README.md) (8 tasks)
- [M16 — Production Operations](M16-production-operations/README.md) (11 tasks)
- [M17 — Future Enhancements](M17-future-enhancements/README.md) (7 tasks)
