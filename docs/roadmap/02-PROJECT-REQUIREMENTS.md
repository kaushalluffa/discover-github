# Gitrend requirements

## Project layout

Build the public site in `discover-github/` and the Mac CLI in `discovery-engine/`. Keep this roadmap in `docs/roadmap/`. See the [implementation plan](07-IMPLEMENTATION-PLAN.md) for a suggested order.

## Confirmed
- Node.js terminal CLI running on the user's Mac; Docker, Git/GitHub available; no Python implementation and no SQLite.
- Local Supabase PostgreSQL stores all discovery inventory, progress, research and editorial drafts. Production is a separate hosted Supabase project. Only explicitly approved repository snapshots and content are transferred.
- Global public GitHub repository discovery with no username restriction and no minimum stars (including zero); durable resume, deduplication, rates/limits, incremental discovery and exclusion/review.
- Rank by stars descending among measured star counts. Missing star counts are unknown, never zero. Global enumeration is not an immutable census; document coverage gaps.
- Metadata including useful card fields stored in production, refreshed independently from editorial content. Public browsing must work without GitHub calls on each page request or local Mac uptime.
- AI summaries only on explicitly selected repos; human checks and approval before publishing, not automatic mass enrichment.
- XLSX exports, filtered and selected; terminal research and publish workflow; optional articles (repository may appear without article).
- Public catalogue, repo details, sign-in and user's private saved repositories. Dark mode only, shadcn cards, mobile/tablet/desktop, search/filter/sort and URL pagination. No account required for reading.
- Schema migrations separate from data publishing. No full database copying or production user/saves overwrite.

## Keep the site independent

Visitors can browse while your Mac is off. Keep a repo’s ID and saved bookmarks when you withdraw it. A repeated publish should update the same entry. Keep backups before resets.

[Choices for later](04-TECHNICAL-DECISIONS.md)
