# Gitrend requirements

## Project layout

Build the public site in `discover-github/` and the Mac CLI in `discovery-engine/`. Keep this roadmap in `docs/roadmap/`. See the [implementation plan](07-IMPLEMENTATION-PLAN.md) for proposed additions and verification.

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

## Open / proposed
See [decision register](04-TECHNICAL-DECISIONS.md). In particular, previous “Who can publish = public” was a form value whose displayed option was owner-only. We must explicitly confirm publication authority in M00. Default proposal is owner-only writes, public reads, and optionally moderated contributions later. Never allow unchecked anonymous writes.

## User journeys and MVP acceptance
1. Operator starts bounded global discovery, stops/restarts it, sees no duplicate IDs or lost committed pages.
2. Operator queries by stars, language, topic or status, excludes a record, and confirms it does not return in the pending review queue. Exports a filtered workbook.
3. Operator selects a repo, enriches detail/README and optionally generates evidence-based AI research, then prepares a human-approved revision.
4. Operator previews and approves selected rows, publishes idempotently, verifies production receipt; metadata-only sync preserves article; withdrawal hides public data without destroying bookmarks.
5. Signed-out visitor browses public cards, searches, filters, sorts and paginates with shareable URL; detail works with and without article.
6. Signed-in visitor saves/unsaves items, and another user cannot read/change their list.
7. Production operates independently of Mac and has tested backups, RLS and recovery.

## Nonfunctional provisional targets (confirm in M00)
Bounded jobs by pages/requests/time; stable keyset or bounded offset queries; <100 results per web query (24 default); initial catalogue p95 query target under 500 ms on representative 10k synthetic rows, measured rather than promised; accessible keyboard controls and 320px width; local inventory backup before destructive reset; RPO/RTO set before production.
