# Gitrend

Find public GitHub repos on your Mac, pick the ones worth sharing, and publish them on a searchable website.

The [website](../../discover-github/) still shows the starter page. The [command-line tool](../../discovery-engine/cli.ts) has a Commander starter. See [what to read first](05-REFERENCES.md).

Start with [the full roadmap](00-START-HERE.md) or jump to [the next task](01-PROGRESS.md). The [implementation plan](07-IMPLEMENTATION-PLAN.md) shows how the pieces fit together.

## What to build

- **[Find repos](M05-github-api-client/README.md).** Fetch two pages from GitHub and save them in local Supabase. Include repos with zero stars. Resume where you stopped. Pause when GitHub asks you to slow down.
- **[Review the list](M08-inventory-review-export/README.md).** Filter by language, topic or status. Sort by most stars and leave unknown counts blank. Skip unwanted repos and export a selection to Excel.
- **[Write an optional summary](M09-ai-research/README.md).** Read the README or ask AI to draft a summary for a repo you select. Check the facts before approving it.
- **[Publish your picks](M11-selective-publishing/README.md).** Preview exactly what will go live. Send only approved entries to the website’s separate Supabase database. Keep notes and drafts private. Refresh stats without overwriting articles.
- **[Build the catalogue](M12-website-foundation/README.md).** Show dark, mobile-friendly cards and a page for each repo. Let anyone browse, search, filter, sort and share a results page without signing in.
- **[Add private bookmarks](M15-authentication-saved/README.md).** Let people sign in to save and remove repos. Each person sees only their own list.
- **[Launch](M16-production-operations/README.md).** Keep the site running with your Mac off. Serve saved data without calling GitHub for every visitor.

[Final cleanup](08-FINAL-CLEANUP.md) · [Choices for later](04-TECHNICAL-DECISIONS.md)
