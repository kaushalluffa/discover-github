# Decision register

| ID | Decision | State | Recommendation / resolution point |
|---|---|---|---|
| D01 | Runtime: Node, not Python | Confirmed | Node for the Mac CLI and development tooling. Validate the website runtime separately. |
| D02 | Database | Confirmed | Local + hosted Supabase PostgreSQL; no SQLite |
| D03 | Research/publish split | Confirmed | Selective approved data, separate schema migrations |
| D04 | Global scope / stars | Confirmed | Include zero, unknown nullable, no minimum discovery threshold |
| D05 | AI selection | Confirmed | Explicit selection only |
| D06 | Articles | Confirmed | Optional |
| D07 | Public browse / saves | Confirmed | Anonymous reading; signed-in private saves |
| D08 | Visual and URL requirements | Confirmed | Dark only shadcn, responsive, URL filters/pagination |
| D09 | Publisher authority | Open | ADR-001: owner-only proposed; clarify public/community meaning |
| D10 | Language & package manager | Partly established | Web uses TypeScript and pnpm. Keep cli.ts and propose an independent pnpm package for the engine. Pin tool versions in ADR-002. |
| D11 | Framework | Existing scaffold | Retain TanStack Start, React, Vite, Tailwind and shadcn configuration. Record validation in ADR-003. |
| D12 | Discovery coverage/budgets | Open | Measure page payload and storage; ADR-004 |
| D13 | Auth methods, detail refresh | Open | Email/password or OAuth, refresh policy; ADR-005 |
| D14 | AI provider | Open | Choose in M09 after budget/privacy review; ADR-006 |
| D15 | Hosting/domain/backup plan | Open | Evaluate existing Cloudflare Workers configuration in M16. Confirm target name, limits, domain and recovery in ADR-007. |
| D16 | Schema boundaries | Proposed | Private local SQL, shared public migrations; prove recovery |
| D17 | Background jobs | Proposed | Manual bounded sequential first, scheduling M17 |
| D18 | Performance and UI defaults | Proposed | 24 cards/page and measurable targets; confirm M00 |
| D19 | Folder ownership | Established | Keep discover-github, discovery-engine and docs as siblings. Proposed additions are listed in the [folder map](03-ARCHITECTURE.md). |

Record each decision with date/status/context/options/chosen rationale/consequences. Changes to confirmed user requirements require explicit approval. Do not select a newer framework solely for novelty. Recheck current official docs and pin versions during implementation.
