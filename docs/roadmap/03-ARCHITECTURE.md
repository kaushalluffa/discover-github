# Architecture and implementation contracts

## System boundary

```mermaid
flowchart TD
  GH[GitHub public REST API] --> CLI[Mac: Node CLI]
  CLI --> L[Local Supabase PostgreSQL]
  L --> R[Private research schema]
  R --> A[Explicit approval + frozen manifest]
  A --> C[Restricted publisher transaction]
  C --> P[Hosted Supabase public catalogue]
  P --> W[Public React website]
  U[Visitor / signed-in user] --> W
  W --> S[Supabase Auth and private saves]
  AI[Optional selected AI provider] <--> CLI
```

Use one local Supabase stack; private discovery and editorial DDL lives in `supabase/local/` and is applied locally, not in shared migrations. Public catalogue migrations in `supabase/migrations/` apply to local and production separately. A reset destroys local data in **both** schemas; separation does not protect data from reset. Backups and restore test are required before crawl.

## Folder map

Existing files and directories as of 2026-12-25, abbreviated to the main entry points.

```text
git-trend/
  discover-github/
    package.json
    pnpm-lock.yaml
    pnpm-workspace.yaml
    components.json
    vite.config.ts
    wrangler.jsonc
    src/
      env.ts
      router.tsx
      routeTree.gen.ts
      routes/{__root,index}.tsx
      lib/utils.ts
      styles.css
  discovery-engine/
    cli.ts                     empty entry point
  docs/roadmap/
```

### Planned additions

| Location | Responsibility | First milestone |
|---|---|---|
| `docs/decisions/`, `docs/contracts/` | Decisions, public field definitions and example payloads | M00 |
| `discovery-engine/package.json`, `pnpm-lock.yaml`, `tsconfig.json` inside the engine | CLI dependencies and checks | M02 |
| `discovery-engine/src/`, `discovery-engine/test/` | Configuration, logging and shared engine types, then GitHub, database, commands, discovery, enrichment, export, research, editorial and publishing modules | M02 onward |
| `supabase/` | One root project with shared migrations, local SQL and policy tests | M03 |
| `scripts/`, `docs/runbooks/` | Local provisioning, backup and recovery | M03 |
| `docs/benchmarks/` | Pilot measurements and scaling limits | M06 |
| `discover-github/src/lib/` | Add generated public types, then web queries and session helpers | M04, M12 onward |
| `discover-github/src/components/`, `discover-github/test/`, `discover-github/e2e/` | UI and website checks | M12 |

Keep the existing web package and lockfile. The proposed engine package has its own lockfile. The web pnpm configuration belongs to that directory. No repository-wide package manager setup is required. Keep engine modules private, including `src/shared/`. Share public data through the schema and documented contracts. See [delivery order](07-IMPLEMENTATION-PLAN.md).

Extend file routes under `discover-github/src/routes/` and let the router generate `routeTree.gen.ts`. Keep privileged work out of loaders that can execute in the browser. Use authenticated server functions for private saves and enforce ownership in the database. Keep GitHub, AI and publisher credentials entirely outside the website.

## Database responsibilities
| Schema/table | What it owns |
|---|---|
| research.repositories | Stable bigint github_id, basic listing fields, nullable full metadata, source timestamps |
| research.discovery_jobs/checkpoints | Cursor, budget, counters, lease, run status |
| research.reviews/notes | Human decisions, exclusion, private notes |
| research.readmes/enrichment/ai_runs | Selective data, evidence, private draft AI output |
| research.articles/approvals/publication_attempts | Draft revisions, frozen payload hash, destination/receipt and audit |
| public.repositories | Only curated published data, github_id unique, ID-based slug, source freshness, visibility timestamps |
| public.repository_articles | Optional approved published revision; parent must be visible |
| public.saved_repositories | composite unique user/repo, private to owner |
| public.publish_receipts | idempotency key, restricted publisher receipt; no anonymous access |

Research schema must not be exposed through Data API. Use local direct pg connection in CLI for transactions and a restricted production publisher credential. Public web uses Supabase publishable key and user sessions with RLS. No private data derived from raw row serialization.

## Discovery protocol
GitHub listing /repositories?since=0 -> follow validated rel=next URL. Do not use page number. Listing payload is sparse; use actual fixture. Upsert stable ID, preserve enriched fields when listing lacks them, commit rows and checkpoint together in one PostgreSQL transaction. Use exclusive stream lock. Resume at next URL, maintain high-water ID at end, reconcile older visibility changes separately. No unconditional exhaustive ranking claim.
 
Typical PAT primary REST limit is 5,000 requests/hour; unauthenticated typically 60/hour. Search has separate rate limits and result ceiling; actual header budgets and secondary limits govern. At 100 rows/page (illustrative, verify actual size) 100 million records needs 1 million listing calls: 200 hours at ideal 5,000/hour, not including details/retries. One per-repo detail call for 100 million would be 20,000 ideal hours. Start small and extrapolate measured throughput/storage; never promise overnight global coverage. Targeted search seeds complement the inventory, not exhaustive enumeration.

## Publishing protocol
Local review approval -> ready validation -> frozen allowlist manifest -> preview and explicit target approval -> transaction on target upserts public record + optional article + receipt -> local receipt recorded. If acknowledgement fails, reconcile operation ID before retry. Separate metadata sync updates only GitHub-owned fields. Withdraw without deleting ID or user bookmarks. No automatic production publication.

## Public data flow
Browser URL query -> validated search schema -> server/database query using public or authenticated user role -> bounded projection and count -> responsive card grid. For SSR, request-local session clients, public caching only where safe; never cache private saved data across users. Stable ID tie-break prevents nondeterministic order, though changes between page requests can shift offset pagination. Show freshness and unknown stats.

## State model
Review: pending -> reviewing -> approved or excluded/rejected; excluded/rejected -> pending only by explicit reopen.
Research: not_requested -> queued -> running -> succeeded/failed -> reviewed (separate review flags); explicit retry.
Publication: draft -> ready (approved fixed version) -> published -> withdrawn; edited draft requires approval. Publishing failures are attempt records and do not replace confirmed publication state.
