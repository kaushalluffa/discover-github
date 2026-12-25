# Roadmap structural audit

- 18 milestone folders M00–M17 present.
- 166 task files (159 MVP, 7 optional).
- Unique globally scoped task IDs and contiguous per-milestone numbers.
- Every dependency refers to an existing earlier task; no cycles (topological order verified).
- All relative Markdown links checked for existence.
- Each task records its objective, dependencies, planned paths, implementation steps and acceptance checks.
- Milestone READMEs list every task in order; master progress totals match.
- Confirmed requirements and open decisions separated. Production data promotion is selective; AI explicit; no SQLite; public browsing plus private saves.
- The [implementation plan](07-IMPLEMENTATION-PLAN.md) follows the two existing application folders.

**Audit scope:** documentation structure and consistency, not execution of future commands or tests. The 2026-12-25 review found an existing web starter and an empty CLI file. This audit does not certify runtime behavior or external resources. Framework-specific paths, API versions, and precise commands must be verified at implementation after the decisions and dependency versions are pinned.

- Critical path notes reviewed: nullable star fixture, checkpoint rollback, maximum workbook sheet size, publish receipt reconciliation, URL pagination arithmetic, two-user RLS tests and CLI remote-target guard.
