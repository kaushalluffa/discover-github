# Gitrend engineering roadmap

**Draft for review — 2026-12-17.** No implementation has been performed.

Track progress in this folder. Start with M00 and work in numeric order.

- [Master progress tracker](01-PROGRESS.md)
- [Product requirements](02-PROJECT-REQUIREMENTS.md)
- [Architecture and contracts](03-ARCHITECTURE.md)
- [Decision register](04-TECHNICAL-DECISIONS.md)
- [References and command/version notes](05-REFERENCES.md)
- [Roadmap audit](06-AUDIT.md)

## Implementation rhythm

1. Read the milestone README and next task file. Finish every listed dependency (including prior milestone gate).
2. Work through the implementation steps in your own editor. The files and signatures are **plans**, not files that already exist. Use mocks and local fixtures before paid or remote calls.
3. Run verification; write actual evidence into task completion notes. Check the milestone task checkbox and tracker count; commit the change.
4. If a task changes a design decision, update the decision log and downstream files. Do not silently skip blocked tasks.
5. Mark a milestone complete only after its exit checklist. M17 is optional; do not count it against MVP.

**159 required tasks + 7 optional tasks = 166 tasks, across 18 milestones.**

## Ordered milestones

- [M00 — Planning](M00-planning/README.md) (9 tasks)
- [M01 — Environment Setup](M01-environment-setup/README.md) (8 tasks)
- [M02 — Monorepo Foundation](M02-monorepo-foundation/README.md) (10 tasks)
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
